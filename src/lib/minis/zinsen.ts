import { verzugszinsen, basiszinsAm, P } from '../engine';
import { T, J, D, EX, datum, euros, pct, jaNein, pfad, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Wie viel Verzugszinsen darf man verlangen?', 'How much late-payment interest can be charged?'),
  cta: T(l, 'Inkassokosten prüfen', 'Check collection fees'),
  exemple: T(l, `Beispiel: Jana, ${euros(EX.forderung, 'de')} im Verzug seit 15. April 2025, bezahlt am 26. November 2026`, `Example: Jana, ${euros(EX.forderung, 'en')} overdue since 15 April 2025, paid on 26 November 2026`),
  sansEnsuite: 'étape suivante propre à chaque réponse (MiniOut.ensuite, dans run)',
  inputs: [
    { id: 'betrag', label: T(l, 'Offener Betrag (ohne Kosten und Zinsen)', 'Amount owed (without fees and interest)'), def: EX.forderung, unit: '€', max: 100000000, decimals: 2 },
    { id: 'von', label: T(l, 'Im Verzug seit', 'In default since'), def: J(EX.faellig) + P.verzug.zahlungsfrist_tage + 1, date: true, help: T(l, 'Spätestens 30 Tage nach Fälligkeit und Rechnung, wenn die Rechnung darauf hinweist; sonst ab der ersten Mahnung.', 'At the latest 30 days after the due date and invoice, if the invoice says so; otherwise from the first reminder.') },
    { id: 'bis', label: T(l, 'Bezahlt am (oder heute)', 'Paid on (or today)'), def: J(EX.mahnbescheid_zugestellt), date: true },
    { id: 'verbraucher', label: T(l, 'Sie sind Verbraucher (nicht Unternehmen)', 'You are a consumer (not a business)'), def: 1, options: jaNein(l) },
  ],
  run: (v) => {
    if (v.bis < v.von) return { head: [T(l, 'Verzugszinsen', 'Default interest'), '–'], rows: [], vide: true, note: T(l, 'Das Zahlungsdatum liegt vor dem Verzugsbeginn.', 'The payment date is before default began.') };
    const z = verzugszinsen(v.betrag, D(v.von), D(v.bis), v.verbraucher === 1);
    const auf = v.verbraucher === 1 ? P.verzug.aufschlag_verbraucher : P.verzug.aufschlag_unternehmen;
    return {
      head: [T(l, 'Verzugszinsen höchstens', 'Default interest at most'), euros(z.zinsen, l)],
      rows: [
        [T(l, 'Tage', 'Days'), String(z.tage)],
        [T(l, 'Zinssatz heute', 'Rate today'), pct(basiszinsAm(D(v.bis)) + auf, l, 2)],
        ...(z.pauschale ? [[T(l, 'Pauschale (nur gegen Unternehmen)', 'Flat fee (businesses only)'), euros(z.pauschale, l)] as [string, string]] : []),
      ],
      alert: z.geschaetzt ? T(l, 'Der Basiszinssatz ab 1. Januar 2027 ist noch nicht veröffentlicht: für die Zeit danach ist der letzte bekannte Satz eingesetzt.', 'The base rate from 1 January 2027 is not yet published: the last known rate is used for the period after.') : undefined,
      ensuite: { texte: T(l, 'Vergleichen Sie mit den verlangten Zinsen. Verlangt der Gläubiger mehr, muss er einen anderen Rechtsgrund nennen, etwa einen vereinbarten Zins.', 'Compare with the interest asked for. If the creditor wants more, they must have another legal ground, such as an agreed rate.') },
      note: T(l, 'Zinsen auf Zinsen sind verboten. Zahlungen gehen erst auf Kosten, dann Zinsen, dann die Hauptforderung.', 'Interest on interest is not allowed. Payments go first to costs, then interest, then the principal.'),
      details: z.abschnitte.map((a) => [`${datum(a.von, l)} – ${datum(a.bis, l)}`, `${pct(a.satz, l, 2)} · ${a.tage} ${T(l, 'Tage', 'days')} · ${euros(a.zinsen, l)}`] as [string, string]),
      sources: T(l, `§ 288 Abs. 1 BGB (${Math.round(P.verzug.aufschlag_verbraucher * 100)} Prozentpunkte über dem Basiszinssatz), § 288 Abs. 2 und 5 BGB (${Math.round(P.verzug.aufschlag_unternehmen * 100)} Punkte und ${euros(P.verzug.pauschale_unternehmen, l)} unter Unternehmen), § 247 BGB und Deutsche Bundesbank (Basiszinssatz je Halbjahr), § 286 Abs. 3 BGB (30 Tage), § 289 BGB, § 367 BGB. Tageszählung: tatsächliche Tage durch ${P.verzug.tage_jahr}, erster und letzter Tag mitgezählt (Obergrenze).`, `s. 288(1) BGB (${Math.round(P.verzug.aufschlag_verbraucher * 100)} points above the base rate), s. 288(2) and (5) BGB (${Math.round(P.verzug.aufschlag_unternehmen * 100)} points and ${euros(P.verzug.pauschale_unternehmen, l)} between businesses), s. 247 BGB and Deutsche Bundesbank (base rate per half-year), s. 286(3) BGB (30 days), s. 289 BGB, s. 367 BGB. Day count: actual days over ${P.verzug.tage_jahr}, first and last day included (upper bound).`),
      go: [T(l, 'Inkassokosten prüfen', 'Check collection fees'), pfad(l, 'inkasso')],
    };
  },
});
