import { insolvenzZahlung, freibetrag, P } from '../engine';
import { T, EX, euros, pct, pfad, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Was bleibt Ihnen in der Privatinsolvenz?', 'What do you keep in personal insolvency?'),
  cta: T(l, 'Was kostet das Verfahren?', 'What does the procedure cost?'),
  exemple: T(l, `Beispiel: Jana, ${euros(EX.netto, 'de')} netto, ein Kind, ${euros(EX.gesamtschulden, 'de')} Schulden bei ${EX.glaeubiger} Gläubigern`, `Example: Jana, ${euros(EX.netto, 'en')} net, one child, ${euros(EX.gesamtschulden, 'en')} owed to ${EX.glaeubiger} creditors`),
  inputs: [
    { id: 'netto', label: T(l, 'Nettoeinkommen im Monat', 'Net income per month'), def: EX.netto, unit: '€', max: 100000, remember: 'sr-netto', help: T(l, 'Wie auf der Lohnabrechnung ausgezahlt, ohne Kindergeld.', 'As paid out on your payslip, without child benefit.') },
    { id: 'unterhalt', remember: 'sr-unterhalt', label: T(l, 'Personen, denen Sie Unterhalt zahlen', 'People you support'), def: EX.unterhalt, options: ['0', '1', '2', '3', '4', '5'].map((x) => ({ value: x, label: x === '5' ? '5+' : x })) },
    { id: 'schulden', remember: 'sr-schulden', label: T(l, 'Schulden insgesamt', 'Total debts'), def: EX.gesamtschulden, unit: '€', max: 100000000 },
    { id: 'glaeubiger', remember: 'sr-glaeubiger', label: T(l, 'Zahl der Gläubiger', 'Number of creditors'), def: EX.glaeubiger, max: 500, avance: true },
  ],
  run: (v) => {
    const z = insolvenzZahlung(v.netto, v.unterhalt, v.glaeubiger, v.schulden);
    return {
      head: [T(l, 'Bleibt Ihnen im Monat', 'You keep each month'), euros(z.bleibt, l)],
      rows: [
        [T(l, 'Geht monatlich an den Treuhänder', 'Paid monthly to the trustee'), euros(z.monat, l)],
        [T(l, `In ${z.monate} Monaten zusammen`, `Over ${z.monate} months`), euros(z.masse, l)],
        // Nichts pfändbar: keine Zeile « davon 0 € », der Hinweis zur Stundung sagt es.
        ...(z.masse > 0 ? [[T(l, 'Davon Verfahrenskosten', 'Of which procedure costs'), euros(Math.min(z.kosten, z.masse), l)] as [string, string]] : []),
        [T(l, 'Bei den Gläubigern kommt an', 'Reaches the creditors'), `${euros(z.anGlaeubiger, l)} (${pct(z.quote, l, 1)})`],
        [T(l, 'Frei von den restlichen Schulden', 'Free of the remaining debts'), T(l, `nach ${P.insolvenz.abtretung_jahre} Jahren ab Eröffnung des Verfahrens`, `${P.insolvenz.abtretung_jahre} years after proceedings open`)],
      ],
      alert: z.masse < z.kosten ? T(l, `Die Verfahrenskosten von etwa ${euros(z.kosten, l)} müssen Sie vorerst nicht zahlen: Sie beantragen die Stundung. Die Befreiung von den Schulden bleibt möglich.`, `You need not pay the roughly ${euros(z.kosten, l)} of procedure costs for now: you apply for deferral. Release from the debts remains possible.`) : undefined,
      ensuite: { texte: T(l, 'Gehen Sie zu einer anerkannten Schuldnerberatung: Sie versucht die Einigung mit allen Gläubigern und bescheinigt, wenn sie scheitert. Ohne diese Bescheinigung gibt es keine Privatinsolvenz.', 'Go to an approved debt-advice service: it attempts a settlement with every creditor and certifies it if it fails. Without that certificate there is no personal insolvency.'), lien: [T(l, 'Datum der Befreiung rechnen', 'Work out your discharge date'), pfad(l, 'privatinsolvenz-dauer')] },
      note: T(l, `Pfändungsfrei ab 1. Juli 2026: ${euros(freibetrag(v.unterhalt), l)} bei Ihrer Zahl an Unterhaltsberechtigten. Ändert sich jedes Jahr am 1. Juli.`, `Exempt from 1 July 2026: ${euros(freibetrag(v.unterhalt), l)} for your number of dependants. Changes every 1 July.`),
      details: T(l, 'Gerechnet mit der Pfändungstabelle ab 1. Juli 2026 über die ganze Abtretungsfrist, ohne Lohnerhöhung, ohne Erbschaft, ohne Steuererstattung. Kosten geschätzt: Gericht, Insolvenzverwalter und Treuhänder mit den Mindestbeträgen, Unterlagen von einer Schuldnerberatungsstelle vorbereitet.', 'Computed with the garnishment table from 1 July 2026 across the whole assignment period, with no pay rise, inheritance or tax refund. Costs are an estimate: court, administrator and trustee at their minimums, papers prepared by a debt-advice agency.'),
      sources: T(l, `§ 850c ZPO mit Pfändungsfreigrenzenbekanntmachung 2026 (BGBl. 2026 I Nr. 80); § 287 Abs. 2 InsO (${P.insolvenz.abtretung_jahre} Jahre); GKG KV 2310, 2320; §§ 2, 7, 13 InsVV.`, `s. 850c ZPO with the 2026 garnishment notice (Federal Law Gazette 2026 I No. 80); s. 287(2) InsO (${P.insolvenz.abtretung_jahre} years); GKG items 2310, 2320; ss. 2, 7, 13 InsVV.`),
      go: [T(l, 'Was kostet das Verfahren?', 'What does the procedure cost?'), pfad(l, 'privatinsolvenz-beantragen')],
    };
  },
});
