import { mahnKosten, P } from '../engine';
import { T, EX, euros, jaNein, pfad, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Was kostet Sie der Mahnbescheid?', 'What does the payment order cost you?'),
  cta: T(l, 'Bis wann Widerspruch?', 'Deadline to object'),
  exemple: T(l, `Beispiel: Jana, Mahnbescheid über ${euros(EX.forderung, 'de')}, der Gläubiger hat einen Anwalt`, `Example: Jana, payment order for ${euros(EX.forderung, 'en')}, the creditor uses a lawyer`),
  inputs: [
    { id: 'forderung', label: T(l, 'Hauptforderung im Mahnbescheid', 'Principal in the payment order'), def: EX.forderung, unit: '€', max: 10000000 },
    { id: 'anwalt', label: T(l, 'Antrag durch Anwalt oder Inkasso', 'Filed by a lawyer or collector'), def: 1, options: jaNein(l), help: T(l, 'Bei einem Inkassounternehmen ist das der Höchstwert: mehr als ein Anwalt bekäme, ist nicht erstattungsfähig.', 'For a collector this is the ceiling: more than a lawyer would get is not recoverable.') },
    { id: 'vb', label: T(l, 'Auch Vollstreckungsbescheid', 'Enforcement order too'), def: 0, options: jaNein(l) },
    { id: 'ust', label: T(l, 'Gläubiger ist Privatperson (Umsatzsteuer)', 'Creditor is a private person (VAT)'), def: 0, options: jaNein(l), avance: true, showIf: (v) => v.anwalt === 1 },
  ],
  run: (v) => {
    const m = mahnKosten(v.forderung, v.anwalt === 1, v.vb === 1, v.ust === 1);
    return {
      head: [T(l, 'Kosten, die Sie tragen', 'Costs you bear'), euros(m.gesamt, l)],
      rows: [
        [T(l, 'Gerichtsgebühr', 'Court fee'), euros(m.gericht, l)],
        ...(v.anwalt === 1 ? [[T(l, 'Anwalt oder Inkasso: Antrag', 'Lawyer or collector: application'), euros(m.antrag, l)] as [string, string]] : []),
        ...(v.anwalt === 1 && v.vb === 1 ? [[T(l, 'Anwalt oder Inkasso: Vollstreckungsbescheid', 'Lawyer or collector: enforcement order'), euros(m.vb, l)] as [string, string]] : []),
        ...(v.anwalt === 1 ? [[T(l, 'Auslagen und Umsatzsteuer', 'Expenses and VAT'), euros(m.pauschale + m.ust, l)] as [string, string]] : []),
      ],
      note: T(l, 'Hinzu kommen Hauptforderung, Zinsen und die vorgerichtlichen Inkassokosten, die schon im Mahnbescheid stehen. Bei Widerspruch zahlt am Ende, wer den Prozess verliert.', 'On top come the principal, interest and the pre-court collection fees already listed in the order. If you object, whoever loses the case pays in the end.'),
      sources: T(l, `GKG KV 1100 (Gebühr 0,5, mindestens ${euros(P.mahn.gericht_min, l)}), § 34 GKG mit Anlage 2; RVG VV 3305 (1,0), VV 3308 (0,5), VV 7002, VV 7008; § 79 Abs. 2 Nr. 4 ZPO (Inkasso im Mahnverfahren), § 91 ZPO (Erstattung). Für Inkassounternehmen im Mahnverfahren ist die Höhe der erstattungsfähigen Vergütung im Gesetz nicht beziffert; hier als Obergrenze die Anwaltsgebühren.`, `GKG item 1100 (fee 0.5, at least ${euros(P.mahn.gericht_min, l)}), s. 34 GKG with Annex 2; RVG items 3305 (1.0), 3308 (0.5), 7002, 7008; s. 79(2) no. 4 ZPO (collectors in payment-order proceedings), s. 91 ZPO (recovery). The statute sets no figure for a collector’s recoverable fee in these proceedings; lawyer fees are used here as the ceiling.`),
      go: [T(l, 'Bis wann Widerspruch?', 'Deadline to object'), pfad(l, 'mahnbescheid')],
    };
  },
});
