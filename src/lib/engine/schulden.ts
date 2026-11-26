/** Moteur du site : frais (RVG, GKG, GvKostG, InsVV), délais, prescription, intérêts, Pfändungstabelle, Schufa.
 *  Fonctions pures ; chaque valeur vient de params-2026.json. */
import { P } from './params';
import { addDays, addMonths, addYears, fristWochen, fristMonate, jahresende, jour, iso, type ISO, type Land } from './dates';

export const r2 = (x: number) => Math.round(x * 100 + 1e-9) / 100;

/* ---------------------------------------------------------------- Tables de frais (§ 13 RVG, § 34 GKG) */
type Tab = { basis: number; bis: number; stufen: number[][]; min: number };
function tabelle(t: Tab, wert: number): number {
  let fee = t.basis, prev = t.bis;
  for (const [grenze, schritt, plus] of t.stufen) {
    if (wert <= prev) break;
    fee += Math.ceil((Math.min(wert, grenze) - prev) / schritt - 1e-9) * plus;
    prev = grenze;
  }
  return Math.max(fee, t.min);
}
/** Gebühr 1,0 nach § 13 RVG (Anlage 2). */
export const rvg = (wert: number) => tabelle(P.rvg, wert);
/** Gebühr 1,0 nach § 34 GKG (Anlage 2). */
export const gkg = (wert: number) => tabelle(P.gkg, wert);
/** Auslagenpauschale VV 7002 : 20 % der Gebühren, höchstens 20 €. */
export const pauschale = (gebuehren: number) => r2(Math.min(gebuehren * P.inkasso.pauschale_anteil, P.inkasso.pauschale_max));

/* ---------------------------------------------------------------- Inkasso (RDG § 13e, RVG § 13, VV 2300) */
export type InkassoFall = 'einfach' | 'unbestritten' | 'bestritten';
export function inkassoMax(forderung: number, fall: InkassoFall, mitUst: boolean) {
  const klein = forderung <= P.rvg.inkasso_klein_bis && fall !== 'bestritten';
  const basis = klein ? P.rvg.inkasso_klein_basis : rvg(forderung);
  const satz = fall === 'einfach' ? P.inkasso.satz_einfach : fall === 'unbestritten' ? P.inkasso.satz_unbestritten : P.inkasso.satz_max;
  const gebuehr = r2(Math.max(basis * satz, P.rvg.min));
  const pausch = pauschale(gebuehr);
  const netto = r2(gebuehr + pausch);
  const ust = mitUst ? r2(netto * P.ust) : 0;
  return { basis, satz, klein, gebuehr, pauschale: pausch, ust, gesamt: r2(netto + ust) };
}
/** Was über dem Höchstbetrag liegt, müssen Sie nicht zahlen. */
export const inkassoUeber = (gefordert: number, max: number) => r2(Math.max(0, gefordert - max));

/* ---------------------------------------------------------------- Mahnverfahren (GKG KV 1100, RVG VV 3305, 3308) */
export function mahnKosten(forderung: number, anwalt: boolean, vb: boolean, mitUst: boolean) {
  const gericht = r2(Math.max(gkg(forderung) * P.mahn.gericht_satz, P.mahn.gericht_min));
  const g1 = anwalt ? r2(rvg(forderung) * P.mahn.anwalt_antrag) : 0;
  const g2 = anwalt && vb ? r2(rvg(forderung) * P.mahn.anwalt_vb) : 0;
  const pausch = anwalt ? pauschale(g1 + g2) : 0;
  const ust = anwalt && mitUst ? r2((g1 + g2 + pausch) * P.ust) : 0;
  const anwaltGesamt = r2(g1 + g2 + pausch + ust);
  return { gericht, antrag: g1, vb: g2, pauschale: pausch, ust, anwalt: anwaltGesamt, gesamt: r2(gericht + anwaltGesamt) };
}

/* ---------------------------------------------------------------- Délais du Mahnverfahren */
export const widerspruchsfrist = (zustellung: ISO, land: Land) => fristWochen(zustellung, P.frist.widerspruch_wochen, land);
export const einspruchsfrist = (zustellung: ISO, land: Land) => fristWochen(zustellung, P.frist.einspruch_wochen, land);

/* ---------------------------------------------------------------- Gerichtsvollzieher (GvKostG KV) */
export interface GvAuftrag { zustellungen: number; guetlich: boolean; pfaendung: boolean; va: boolean; nichtErledigt: number; km: number }
export function gvKosten(a: GvAuftrag) {
  const g = P.gv;
  const guetlich = a.guetlich ? (a.pfaendung || a.va ? g.guetlich_mit : g.guetlich) : 0;
  const posten: Array<[string, number]> = [
    ['zustellung', r2(a.zustellungen * g.zustellung)],
    ['guetlich', guetlich],
    ['pfaendung', a.pfaendung ? g.pfaendung : 0],
    ['va', a.va ? g.va : 0],
    ['nicht', r2(a.nichtErledigt * g.nicht_erledigt)],
  ];
  const gebuehren = r2(posten.reduce((s, [, x]) => s + x, 0));
  const wegegeld = a.km > 0 ? (g.wegegeld.find(([bis]) => a.km <= bis) ?? g.wegegeld[g.wegegeld.length - 1])[1] : 0;
  const auslagen = gebuehren > 0 ? r2(Math.min(Math.max(gebuehren * g.auslagen_anteil, g.auslagen_min), g.auslagen_max)) : 0;
  return { posten, gebuehren, wegegeld, auslagen, gesamt: r2(gebuehren + wegegeld + auslagen) };
}

/* ---------------------------------------------------------------- Vermögensauskunft, Schuldnerverzeichnis */
export function vermoegensauskunft(abgabe: ISO, land: Land) {
  const zahlen = fristMonate(abgabe, P.frist.va_zahlung_monate, land);
  return { zahlenBis: zahlen.roh, sperreBis: addYears(abgabe, P.frist.va_sperre_jahre), kosten: P.gv.va };
}
export const svLoeschung = (anordnung: ISO) => addYears(anordnung, P.frist.schuldnerverzeichnis_jahre);

/* ---------------------------------------------------------------- Prescription (BGB §§ 195, 197, 199, 212) */
export interface VerjInput { entstanden: ISO; anerkenntnis?: ISO | null; mahnbescheid?: ISO | null }
export function verjaehrung(x: VerjInput) {
  const y = +x.entstanden.slice(0, 4);
  let ende = jahresende(y + P.verjaehrung.regel_jahre);
  let neubeginn = false;
  // § 212 : un Anerkenntnis avant l'échéance fait recommencer le délai de 3 ans à compter de ce jour, sans attendre la fin d'année.
  if (x.anerkenntnis && x.anerkenntnis <= ende && x.anerkenntnis >= x.entstanden) {
    const neu = addDays(addYears(x.anerkenntnis, P.verjaehrung.regel_jahre), 0);
    if (neu > ende) { ende = neu; neubeginn = true; }
  }
  const gehemmt = !!(x.mahnbescheid && x.mahnbescheid <= ende && x.mahnbescheid >= x.entstanden);
  return { beginn: `${y + 1}-01-01`, ende, neubeginn, gehemmt };
}
export const istVerjaehrt = (ende: ISO, heute: ISO) => heute > ende;
/** Titre exécutoire : 30 ans à compter de la force de chose jugée ; intérêts futurs : 3 ans fin d'année (§ 197 Abs. 2). */
export function titelVerjaehrung(rechtskraft: ISO, letzteVollstreckung: ISO | null, heute: ISO) {
  let ende = addYears(rechtskraft, P.verjaehrung.titel_jahre);
  if (letzteVollstreckung && letzteVollstreckung >= rechtskraft && letzteVollstreckung <= ende) ende = addYears(letzteVollstreckung, P.verjaehrung.titel_jahre);
  const jahr = +heute.slice(0, 4);
  // Intérêts échus d'une année N : prescrits le 31.12. de N + 3 ; au jour donné, les années ≤ (année − 4) sont prescrites.
  const zinsenVerjaehrtBis = jahr - P.verjaehrung.regel_jahre - 1;
  return { ende, zinsenVerjaehrtBis };
}

/* ---------------------------------------------------------------- Intérêts de retard (BGB §§ 247, 288) */
export function basiszinsAm(d: ISO): number {
  let s = P.basiszins[0].satz;
  for (const b of P.basiszins) if (b.ab <= d) s = b.satz;
  return s;
}
/** Intérêts du jour `von` au jour `bis` inclus, tranche par tranche du Basiszinssatz. Après la dernière valeur publiée,
 *  la dernière valeur connue est prolongée (le résultat le dit : `geschaetzt`). */
export function verzugszinsen(betrag: number, von: ISO, bis: ISO, verbraucher: boolean) {
  const auf = verbraucher ? P.verzug.aufschlag_verbraucher : P.verzug.aufschlag_unternehmen;
  const letzte = P.basiszins[P.basiszins.length - 1].ab;
  const naechste = P.basiszins_naechster.ab;
  const abschnitte: Array<{ von: ISO; bis: ISO; tage: number; satz: number; zinsen: number }> = [];
  let a = jour(von); const b = jour(bis);
  let zinsen = 0;
  while (a <= b) {
    const d = iso(a), s = basiszinsAm(d) + auf;
    // fin de la tranche : veille du prochain changement semestriel, ou `bis`
    const y = +d.slice(0, 4), wechsel = d < `${y}-07-01` ? `${y}-07-01` : `${y + 1}-01-01`;
    const e = Math.min(b, jour(wechsel) - 1);
    const tage = e - a + 1;
    const z = (betrag * Math.max(s, 0) * tage) / P.verzug.tage_jahr;
    abschnitte.push({ von: d, bis: iso(e), tage, satz: s, zinsen: r2(z) });
    zinsen += z; a = e + 1;
  }
  return { zinsen: r2(zinsen), tage: jour(bis) - jour(von) + 1, abschnitte, geschaetzt: bis >= naechste && naechste > letzte, pauschale: verbraucher ? 0 : P.verzug.pauschale_unternehmen };
}

/* ---------------------------------------------------------------- Pfändungstabelle (§ 850c ZPO, Bekanntmachung) */
export type PfStand = '2025' | '2026';
export const pfStandAm = (d: ISO): PfStand => (d >= P.pfaendung['2026'].gilt_ab ? '2026' : '2025');
export function freibetrag(personen: number, stand: PfStand = '2026') {
  const t = P.pfaendung[stand]; const k = Math.min(Math.max(personen, 0), P.pfaendung.max_personen);
  return r2(t.grund + (k > 0 ? t.erste : 0) + Math.max(k - 1, 0) * t.weitere);
}
/** Part saisissable par mois d'un revenu net (Abs. 3 et 5) ; vérifiée sur le tableau de la Bekanntmachung 2026. */
export function pfaendbar(netto: number, personen: number, stand: PfStand = '2026') {
  const t = P.pfaendung[stand]; const k = Math.min(Math.max(personen, 0), P.pfaendung.max_personen);
  const frei = freibetrag(k, stand);
  if (netto < frei) return 0;
  const ueberMax = Math.max(0, netto - t.max);
  const gerundet = Math.floor(Math.min(netto, t.max) / P.pfaendung.rundung) * P.pfaendung.rundung;
  const teil = Math.max(0, gerundet - frei) * P.pfaendung.anteil[k];
  return r2(teil + ueberMax);
}

/* ---------------------------------------------------------------- Privatinsolvenz (InsO, GKG KV 2310/2320, InsVV) */
export function verwalterMin(glaeubiger: number, stelle: boolean) {
  const i = P.insolvenz;
  // § 13 InsVV ne réduit que le montant de § 2 Abs. 2 Satz 1 ; les majorations par créanciers (Satz 2, 3) restent dues.
  let v = stelle ? i.verwalter_min_stelle : i.verwalter_min;
  if (glaeubiger > i.verwalter_min_glaeubiger) {
    const bis30 = Math.min(glaeubiger, 30) - i.verwalter_min_glaeubiger;
    v += Math.ceil(bis30 / 5) * i.verwalter_plus_11_30;
    if (glaeubiger > 30) v += Math.ceil((glaeubiger - 30) / 5) * i.verwalter_plus_ab_31;
  }
  return v;
}
export function insolvenzKosten(masse: number, glaeubiger: number, stelle: boolean, treuhaenderJahre: number) {
  const i = P.insolvenz;
  const gericht = r2(Math.max(gkg(masse) * i.gericht_antrag, P.gkg.min) + Math.max(gkg(masse) * i.gericht_durchfuehrung, P.gkg.min));
  // § 2 Abs. 1 InsVV : barème dégressif par tranches de la masse.
  let regel = 0, prev = 0;
  for (const [bis, satz] of i.verwalter_staffel) { if (masse <= prev) break; regel += (Math.min(masse, bis) - prev) * satz; prev = bis; }
  const verwalter = r2(Math.max(regel, verwalterMin(glaeubiger, stelle)) * (1 + P.ust));
  // § 14 Abs. 3 InsVV : minimum par année. La majoration de 70 € « je 5 Gläubiger » ne vaut que si le Treuhänder a
  // réparti de l'argent entre plus de 5 créanciers : elle n'est pas comptée ici (dite en toutes lettres à l'écran).
  const treuhaender = r2(Math.max(i.treuhaender_min_jahr * treuhaenderJahre, 0) * (1 + P.ust));
  return { gericht, verwalter, treuhaender, gesamt: r2(gericht + verwalter + treuhaender) };
}
export function insolvenzZahlung(netto: number, personen: number, glaeubiger: number, schulden: number, stelle = true) {
  const monat = pfaendbar(netto, personen, '2026');
  const monate = P.insolvenz.abtretung_jahre * 12;
  const masse = r2(monat * monate);
  const kosten = insolvenzKosten(masse, glaeubiger, stelle, P.insolvenz.abtretung_jahre);
  const anGlaeubiger = r2(Math.max(0, masse - kosten.gesamt));
  return { monat, monate, masse, kosten: kosten.gesamt, anGlaeubiger, quote: schulden > 0 ? anGlaeubiger / schulden : 0, bleibt: r2(netto - monat) };
}
export function insolvenzEnde(eroeffnung: ISO, zweite: boolean) {
  const jahre = zweite ? P.insolvenz.abtretung_jahre_zweite : P.insolvenz.abtretung_jahre;
  const ende = addYears(eroeffnung, jahre);
  return { jahre, ende, schufaBis: addMonths(ende, P.insolvenz.rsb_schufa_monate), neuerAntragAb: addDays(addYears(ende, P.insolvenz.sperre_rsb_jahre), 1) };
}

/* ---------------------------------------------------------------- Schufa (Verhaltensregeln DW 25.5.2024) */
export type SchufaArt = 'offen' | 'erledigt' | 'sv' | 'rsb' | 'anfrage';
export interface SchufaInput { art: SchufaArt; datum: ISO; einmeldung?: ISO; weitereNegativ?: boolean }
export function schufaLoeschung(x: SchufaInput) {
  const s = P.schufa;
  switch (x.art) {
    case 'offen': return { ende: addYears(x.datum, s.offen_jahre), kurz: false };
    case 'erledigt': {
      const e = x.einmeldung ?? x.datum;
      const kurz = x.datum >= s.kurz_ab && !x.weitereNegativ && jour(x.datum) - jour(e) <= s.kurz_tage && x.datum >= e;
      return { ende: kurz ? addMonths(x.datum, s.erledigt_kurz_monate) : addYears(x.datum, s.erledigt_jahre), kurz };
    }
    case 'sv': return { ende: addYears(x.datum, s.sv_jahre), kurz: false };
    case 'rsb': return { ende: addMonths(x.datum, s.rsb_monate), kurz: false };
    case 'anfrage': return { ende: addYears(x.datum, s.anfrage_min_jahre), kurz: false };
  }
}

/* ---------------------------------------------------------------- Budget et accord amiable */
export function haushalt(einnahmen: number, fixkosten: number, raten: number, schulden: number) {
  const frei = r2(einnahmen - fixkosten);
  const luecke = r2(raten - frei);
  const monate = frei > 0 ? Math.ceil(schulden / frei) : Infinity;
  const stufe = frei <= 0 ? 'rot' : luecke > 0 ? 'orange' : 'gruen';
  return { frei, luecke, monate, stufe } as const;
}
export function vergleich(verfuegbar: number, forderungen: number[]) {
  const summe = forderungen.reduce((a, b) => a + b, 0);
  const quote = summe > 0 ? Math.min(verfuegbar / summe, 1) : 0;
  return { summe, quote, angebote: forderungen.map((f) => r2(f * quote)) };
}

/* ---------------------------------------------------------------- Sperrfristen für eine neue Restschuldbefreiung (§ 287a Abs. 2 InsO) */
export type Vorher = 'keine' | 'erteilt' | 'versagt297' | 'versagt290';
export function rsbSperre(vorher: Vorher, datum: ISO) {
  const i = P.insolvenz;
  // § 287 Abs. 2 Satz 2 InsO : 5 ans seulement si la 1re libération repose sur une demande déposée après le 30.9.2020 ;
  // une décision rendue avant cette date relève donc à coup sûr de l'ancien droit (Art. 103k Abs. 3 EGInsO).
  const altesRecht = vorher === 'erteilt' && datum <= i.abtretung_zweite_antrag_nach;
  const jahre = vorher === 'erteilt' ? i.sperre_rsb_jahre : vorher === 'versagt297' ? i.sperre_297_jahre : vorher === 'versagt290' ? i.sperre_290_jahre : 0;
  return { jahre, ab: jahre ? addDays(addYears(datum, jahre), 1) : null, abtretungJahre: vorher === 'erteilt' && !altesRecht ? i.abtretung_jahre_zweite : i.abtretung_jahre, altesRecht };
}
