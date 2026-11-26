/** Cas de référence tirés des sources officielles (tableaux de la Bekanntmachung 2026, Anlage 2 RVG et GKG, calendrier). */
import { describe, it, expect } from 'vitest';
import { pfaendbar, freibetrag, rvg, gkg, inkassoMax, mahnKosten, widerspruchsfrist, einspruchsfrist, verjaehrung, titelVerjaehrung, verzugszinsen, basiszinsAm, gvKosten, vermoegensauskunft, svLoeschung, schufaLoeschung, insolvenzEnde, insolvenzKosten, insolvenzZahlung, verwalterMin, haushalt, vergleich, istFeiertag } from './index';

describe('Pfändungstabelle 2026 (BGBl. 2026 I Nr. 80, Anhang)', () => {
  it('lignes du tableau', () => {
    expect(pfaendbar(1589.99, 0)).toBe(0);
    expect(pfaendbar(1595, 0)).toBe(1.82);
    expect(pfaendbar(1905, 0)).toBe(218.82);
    expect(pfaendbar(2505, 1)).toBe(157.59);
    expect(pfaendbar(4865, 0)).toBe(2290.82);
    expect(pfaendbar(4865, 1)).toBe(1337.59);
    expect(pfaendbar(4865, 5)).toBe(134.39);
    expect(pfaendbar(4766, 3)).toBe(572.86);
  });
  it('au-delà du plafond, tout est saisissable', () => { expect(pfaendbar(5000, 0)).toBe(2290.82 + 133.7); });
  it('Freibetrag', () => { expect(freibetrag(0)).toBe(1587.4); expect(freibetrag(2)).toBe(2517.65); expect(freibetrag(1, '2025')).toBe(2140.23); });
});

describe('Tables RVG et GKG (Anlage 2, BGBl. 2025 I Nr. 109)', () => {
  it('RVG', () => { expect(rvg(500)).toBe(51.5); expect(rvg(1000)).toBe(93); expect(rvg(5000)).toBe(354.5); expect(rvg(10000)).toBe(652); expect(rvg(13000)).toBe(707); expect(rvg(50000)).toBe(1357); expect(rvg(500000)).toBe(3752); });
  it('GKG', () => { expect(gkg(500)).toBe(40); expect(gkg(10000)).toBe(283); expect(gkg(13000)).toBe(313.5); });
});

describe('Inkasso et Mahnverfahren', () => {
  it('480 € non contestée : 0,9 × 51,50 + forfait', () => {
    const x = inkassoMax(480, 'unbestritten', false);
    expect(x.gebuehr).toBe(46.35); expect(x.pauschale).toBe(9.27); expect(x.gesamt).toBe(55.62);
  });
  it('petite créance ≤ 50 € : base 31,50 €', () => { expect(inkassoMax(40, 'einfach', false).gebuehr).toBe(15.75); });
  it('contestée : 1,3 avec TVA', () => { expect(inkassoMax(480, 'bestritten', true).gesamt).toBe(r(66.95 + 13.39, 1.19)); });
  it('Mahnbescheid 480 € : minimum 38 €', () => { expect(mahnKosten(480, false, false, false).gericht).toBe(38); });
  it('Mahnbescheid 13 000 € : 0,5 × 313,50', () => { expect(mahnKosten(13000, false, false, false).gericht).toBe(156.75); });
  it('avocat 1,0 + 0,5 + forfait plafonné', () => { const m = mahnKosten(480, true, true, false); expect(m.antrag).toBe(51.5); expect(m.vb).toBe(25.75); expect(m.pauschale).toBe(15.45); });
});
function r(x: number, f: number) { return Math.round(x * f * 100) / 100; }

describe('Délais et jours fériés', () => {
  it('Zustellung jeudi 26.11.2026 → jeudi 10.12.2026', () => { expect(widerspruchsfrist('2026-11-26', 'HH').ende).toBe('2026-12-10'); });
  it('fin un samedi → lundi', () => { const f = widerspruchsfrist('2026-11-28', 'HH'); expect(f.roh).toBe('2026-12-12'); expect(f.ende).toBe('2026-12-14'); expect(f.grund).toBe('wochenende'); });
  it('Reformationstag en HH, pas en NW', () => {
    expect(istFeiertag('2026-10-31', 'HH')).toBe(true);
    expect(istFeiertag('2026-10-31', 'NW')).toBe(false);
  });
  it('Fronleichnam 2027 (27.5.) en NW, pas en HH', () => {
    const f = einspruchsfrist('2027-05-13', 'NW'); expect(f.roh).toBe('2027-05-27'); expect(f.ende).toBe('2027-05-28');
    expect(einspruchsfrist('2027-05-13', 'HH').ende).toBe('2027-05-27');
  });
  it('Allerheiligen 2027 (lundi) en BW', () => { expect(einspruchsfrist('2027-10-18', 'BW').ende).toBe('2027-11-02'); });
});

describe('Prescription', () => {
  it('facture échue en mars 2025 → 31.12.2028', () => { expect(verjaehrung({ entstanden: '2025-03-15' }).ende).toBe('2028-12-31'); });
  it('acompte le 10.6.2028 → nouveau délai jusqu’au 10.6.2031', () => { const v = verjaehrung({ entstanden: '2025-03-15', anerkenntnis: '2028-06-10' }); expect(v.ende).toBe('2031-06-10'); expect(v.neubeginn).toBe(true); });
  it('Mahnbescheid avant l’échéance : gehemmt', () => { expect(verjaehrung({ entstanden: '2025-03-15', mahnbescheid: '2026-11-26' }).gehemmt).toBe(true); });
  it('titre : 30 ans ; intérêts antérieurs à N−3 prescrits', () => { const t = titelVerjaehrung('2027-01-08', null, '2031-02-01'); expect(t.ende).toBe('2057-01-08'); expect(t.zinsenVerjaehrtBis).toBe(2027); });
});

describe('Intérêts de retard', () => {
  it('Basiszinssatz', () => { expect(basiszinsAm('2026-11-26')).toBe(0.0152); expect(basiszinsAm('2026-03-01')).toBe(0.0127); expect(basiszinsAm('2025-03-01')).toBe(0.0227); });
  it('480 € du 1.1 au 30.6.2026 (consommateur, 6,27 %)', () => { const z = verzugszinsen(480, '2026-01-01', '2026-06-30', true); expect(z.tage).toBe(181); expect(z.zinsen).toBe(Math.round(480 * 0.0627 * 181 / 365 * 100) / 100); });
  it('changement de taux au 1.7.2026', () => { const z = verzugszinsen(1000, '2026-06-01', '2026-07-31', true); expect(z.abschnitte).toHaveLength(2); expect(z.abschnitte[1].satz).toBeCloseTo(0.0652, 6); });
  it('après le 1.1.2027 : estimé', () => { expect(verzugszinsen(100, '2026-12-01', '2027-02-01', true).geschaetzt).toBe(true); });
});

describe('Gerichtsvollzieher, Vermögensauskunft, Schuldnerverzeichnis', () => {
  it('Zustellung + gütliche Erledigung avec VA + VA + 15 km', () => {
    const g = gvKosten({ zustellungen: 1, guetlich: true, pfaendung: false, va: true, nichtErledigt: 0, km: 15 });
    expect(g.gebuehren).toBe(12 + 9.6 + 39.5); expect(g.wegegeld).toBe(6.5); expect(g.auslagen).toBe(10);
  });
  it('VA le 14.10.2026 : payer jusqu’au 14.11.2026, Sperrfrist jusqu’au 14.10.2028', () => { const v = vermoegensauskunft('2026-10-14', 'HH'); expect(v.zahlenBis).toBe('2026-11-14'); expect(v.sperreBis).toBe('2028-10-14'); });
  it('Löschung 3 ans après l’Eintragungsanordnung', () => { expect(svLoeschung('2026-11-20')).toBe('2029-11-20'); });
});

describe('Schufa (CoC DW 25.5.2024)', () => {
  it('payé dans les 100 jours, sans autre entrée : 18 mois', () => { const s = schufaLoeschung({ art: 'erledigt', datum: '2026-03-01', einmeldung: '2026-01-15' }); expect(s.kurz).toBe(true); expect(s.ende).toBe('2027-09-01'); });
  it('payé après 100 jours : 3 ans', () => { expect(schufaLoeschung({ art: 'erledigt', datum: '2026-06-01', einmeldung: '2026-01-15' }).ende).toBe('2029-06-01'); });
  it('payé avant l’entrée en vigueur du CoC (25.5.2024) : 3 ans', () => { expect(schufaLoeschung({ art: 'erledigt', datum: '2024-03-20', einmeldung: '2024-01-01' }).kurz).toBe(false); });
  it('Restschuldbefreiung : 6 mois', () => { expect(schufaLoeschung({ art: 'rsb', datum: '2029-09-01' }).ende).toBe('2030-03-01'); });
});

describe('Privatinsolvenz', () => {
  it('ouverture 1.9.2026 → fin 1.9.2029 ; 2e procédure 5 ans', () => { expect(insolvenzEnde('2026-09-01', false).ende).toBe('2029-09-01'); expect(insolvenzEnde('2026-09-01', true).ende).toBe('2031-09-01'); });
  it('Verwalter minimum', () => { expect(verwalterMin(6, false)).toBe(1400); expect(verwalterMin(12, false)).toBe(1610); expect(verwalterMin(31, false)).toBe(1400 + 4 * 210 + 140); expect(verwalterMin(6, true)).toBe(1120); expect(verwalterMin(12, true)).toBe(1330); expect(verwalterMin(40, false)).toBe(2520); });
  it('Verwalter : barème § 2 Abs. 1 InsVV au-delà de 35 000 € ; Treuhänder au minimum de 140 € par an', () => { const k = insolvenzKosten(48000, 6, false, 3); expect(k.verwalter).toBe(r(14000 + 13000 * 0.26, 1.19)); expect(k.treuhaender).toBe(r(420, 1.19)); });
  it('masse nulle : frais de justice 0,5 + 2,5 sur la première tranche', () => { expect(insolvenzKosten(0, 6, true, 0).gericht).toBe(120); });
  it('Jana : 2 100 € net, 1 enfant → rien de saisissable', () => { expect(insolvenzZahlung(2100, 1, 6, 18000).monat).toBe(0); });
});

describe('Budget et accord', () => {
  it('haushalt', () => { const h = haushalt(2100, 1450, 520, 18000); expect(h.frei).toBe(650); expect(h.stufe).toBe('gruen'); expect(h.monate).toBe(28); });
  it('vergleich pro rata', () => { const v = vergleich(3000, [6000, 12000]); expect(v.angebote).toEqual([1000, 2000]); });
});
import { rsbSperre } from './index';
describe('§ 287a Sperrfristen', () => {
  it('RSB erteilt 1.9.2029 → neuer Antrag ab 2.9.2040, dann 5 Jahre', () => { const s = rsbSperre('erteilt', '2029-09-01'); expect(s.ab).toBe('2040-09-02'); expect(s.abtretungJahre).toBe(5); });
  it('RSB erteilt vor dem 1.10.2020 : altes Recht, neue Abtretungsfrist 3 Jahre', () => { const s = rsbSperre('erteilt', '2016-05-01'); expect(s.altesRecht).toBe(true); expect(s.abtretungJahre).toBe(3); });
  it('versagt nach § 290 → 3 Jahre', () => { expect(rsbSperre('versagt290', '2026-01-10').ab).toBe('2029-01-11'); });
  it('keine → sofort', () => { expect(rsbSperre('keine', '2026-01-10').ab).toBeNull(); });
});
