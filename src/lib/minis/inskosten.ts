import { insolvenzKosten, pfaendbar, P } from '../engine';
import { T, EX, euros, jaNein, pfad, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Was kostet das Insolvenzverfahren?', 'What does the insolvency procedure cost?'),
  cta: T(l, 'Wann bin ich schuldenfrei?', 'When will I be debt-free?'),
  exemple: T(l, `Beispiel: Jana, ${EX.glaeubiger} Gläubiger, ${euros(EX.netto, 'de')} netto, ein Kind, Antrag über eine Schuldnerberatung`, `Example: Jana, ${EX.glaeubiger} creditors, ${euros(EX.netto, 'en')} net, one child, application through a debt-advice agency`),
  sansEnsuite: 'étape suivante propre à chaque réponse (MiniOut.ensuite, dans run)',
  inputs: [
    { id: 'glaeubiger', label: T(l, 'Zahl der Gläubiger', 'Number of creditors'), def: EX.glaeubiger, max: 500 },
    { id: 'netto', label: T(l, 'Nettoeinkommen im Monat', 'Net income per month'), def: EX.netto, unit: '€', max: 100000, remember: 'sr-netto' },
    { id: 'unterhalt', label: T(l, 'Personen, denen Sie Unterhalt zahlen', 'People you support'), def: EX.unterhalt, options: ['0', '1', '2', '3', '4', '5'].map((x) => ({ value: x, label: x === '5' ? '5+' : x })) },
    { id: 'stelle', label: T(l, 'Unterlagen von Schuldnerberatung oder Anwalt vorbereitet', 'Papers prepared by a debt-advice agency or lawyer'), def: 1, options: jaNein(l), avance: true },
    { id: 'vermoegen', label: T(l, 'Verwertbares Vermögen (Erspartes, Auto über dem Bedarf)', 'Assets that can be sold (savings, car beyond need)'), def: 0, unit: '€', max: 10000000, avance: true },
  ],
  run: (v) => {
    const monate = P.insolvenz.abtretung_jahre * 12;
    const masse = v.vermoegen + pfaendbar(v.netto, v.unterhalt) * monate;
    const k = insolvenzKosten(masse, v.glaeubiger, v.stelle === 1, P.insolvenz.abtretung_jahre);
    const stundung = masse < k.gesamt;
    return {
      head: [T(l, 'Verfahrenskosten insgesamt', 'Total procedure costs'), euros(k.gesamt, l)],
      rows: [
        [T(l, 'Gericht', 'Court'), euros(k.gericht, l)],
        [T(l, 'Insolvenzverwalter, geschätzt (mit Umsatzsteuer)', 'Insolvency administrator, estimate (with VAT)'), euros(k.verwalter, l)],
        [T(l, `Treuhänder, mindestens, ${P.insolvenz.abtretung_jahre} Jahre (mit Umsatzsteuer)`, `Trustee, minimum, ${P.insolvenz.abtretung_jahre} years (with VAT)`), euros(k.treuhaender, l)],
        [T(l, 'Stundung nötig', 'Deferral needed'), stundung ? T(l, 'ja, Sie zahlen vorerst nichts', 'yes, you pay nothing for now') : T(l, 'nein, aus der Masse gedeckt', 'no, covered by the estate')],
      ],
      ensuite: { texte: T(l, 'Den Antrag stellen Sie beim Insolvenzgericht am Amtsgericht Ihres Wohnorts, mit dem amtlichen Formular und der Bescheinigung über den gescheiterten Einigungsversuch. Die Stundung beantragen Sie gleich mit.', 'You file with the insolvency court at the local court where you live, using the official form and the certificate of the failed settlement attempt. Apply for deferral at the same time.') },
      note: stundung ? T(l, 'Mit dem Antrag auf Restschuldbefreiung beantragen Sie die Stundung. Nach der Befreiung kann das Gericht Raten verlangen, wenn Ihr Einkommen dafür reicht.', 'Apply for deferral together with debt discharge. After discharge the court can ask for instalments if your income allows.') : T(l, 'Die Kosten werden aus dem gepfändeten Einkommen bezahlt, bevor die Gläubiger etwas bekommen.', 'The costs are paid out of the seized income before the creditors receive anything.'),
      details: T(l, `Eine Schätzung: Das Gericht setzt die Vergütung fest. Verwalter: Staffel nach der Masse (${Math.round(P.insolvenz.verwalter_quote * 100)} % der ersten ${euros(P.insolvenz.verwalter_quote_bis, l)}, darüber weniger), mindestens ${euros(P.insolvenz.verwalter_min, l)}, mit vorbereitetem Antrag ${euros(P.insolvenz.verwalter_min_stelle, l)}, ab 11 Gläubigern mehr. Treuhänder: Mindestbetrag von ${euros(P.insolvenz.treuhaender_min_jahr, l)} je Jahr, für volle ${P.insolvenz.abtretung_jahre} Jahre gerechnet; er wird erst nach Aufhebung des Verfahrens tätig. Geht Geld bei ihm ein, erhält er ${Math.round(P.insolvenz.treuhaender_quote * 100)} % der ersten ${euros(P.insolvenz.treuhaender_quote_bis, l)}, wenn das mehr ist; verteilt er an mehr als 5 Gläubiger, steigt der Mindestbetrag je 5 Gläubiger um ${euros(P.insolvenz.treuhaender_plus_5, l)}. Ohne Auslagen und öffentliche Bekanntmachungen.`, `An estimate: the court sets the fees. Administrator: sliding scale on the estate (${Math.round(P.insolvenz.verwalter_quote * 100)}% of the first ${euros(P.insolvenz.verwalter_quote_bis, l)}, less above), at least ${euros(P.insolvenz.verwalter_min, l)}, or ${euros(P.insolvenz.verwalter_min_stelle, l)} with a prepared application, more from 11 creditors. Trustee: minimum of ${euros(P.insolvenz.treuhaender_min_jahr, l)} per year, counted for a full ${P.insolvenz.abtretung_jahre} years; the trustee only starts once the proceedings are closed. If money comes in, the trustee gets ${Math.round(P.insolvenz.treuhaender_quote * 100)}% of the first ${euros(P.insolvenz.treuhaender_quote_bis, l)} when that is more; if it is shared among more than 5 creditors, the minimum rises by ${euros(P.insolvenz.treuhaender_plus_5, l)} per 5 creditors. Expenses and public notices not included.`),
      sources: T(l, '§ 4a InsO (Stundung), § 58 GKG (Wert = Masse), GKG KV 2310 (0,5) und 2320 (2,5), § 2 Abs. 1 und 2, § 13 InsVV (Verwalter), § 14 InsVV (Treuhänder), § 7 InsVV (Umsatzsteuer), § 850c ZPO mit der Bekanntmachung 2026.', 's. 4a InsO (deferral), s. 58 GKG (value = estate), GKG items 2310 (0.5) and 2320 (2.5), s. 2(1), (2) and s. 13 InsVV (administrator), s. 14 InsVV (trustee), s. 7 InsVV (VAT), s. 850c ZPO with the 2026 notice.'),
      go: [T(l, 'Wann bin ich schuldenfrei?', 'When will I be debt-free?'), pfad(l, 'privatinsolvenz-dauer')],
    };
  },
});
