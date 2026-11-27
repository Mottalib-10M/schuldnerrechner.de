import { mahnKosten, P } from '../engine';
import { T, EX, euros, jaNein, pfad, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Was kostet Sie der Mahnbescheid?', 'What does the payment order cost you?'),
  cta: T(l, 'Bis wann Widerspruch?', 'Deadline to object'),
  exemple: T(l, `Beispiel: Jana, Mahnbescheid über ${euros(EX.forderung, 'de')}, der Gläubiger hat einen Anwalt`, `Example: Jana, payment order for ${euros(EX.forderung, 'en')}, the creditor uses a lawyer`),
  sansEnsuite: 'étape suivante propre à chaque réponse (MiniOut.ensuite, dans run)',
  inputs: [
    { id: 'forderung', label: T(l, 'Betrag der Rechnung im Mahnbescheid, ohne Zinsen und Kosten (Hauptforderung)', 'Amount of the bill in the order, without interest and fees (principal)'), def: EX.forderung, unit: '€', max: 10000000 },
    { id: 'anwalt', label: T(l, 'Antrag von einem Anwalt oder Inkassobüro gestellt', 'Filed by a lawyer or a collection agency'), def: 1, options: jaNein(l), help: T(l, 'Ja, wenn auf dem Mahnbescheid neben dem Gläubiger ein Anwalt oder Inkassobüro als Vertreter steht. Ein Inkassobüro darf nicht mehr verlangen als ein Anwalt.', 'Yes if the order names a lawyer or collection agency acting for the creditor. A collector may not charge more than a lawyer.') },
    { id: 'vb', label: T(l, 'Vollstreckungsbescheid schon beantragt', 'Enforcement order already applied for'), def: 0, options: jaNein(l) },
    { id: 'ust', label: T(l, 'Gläubiger ist eine Privatperson (dann kommt Umsatzsteuer dazu)', 'Creditor is a private person (VAT is then added)'), def: 0, options: jaNein(l), avance: true, showIf: (v) => v.anwalt === 1 },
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
      note: T(l, `Hinzu kommen die Rechnung selbst, Zinsen und die Inkassokosten von vorher, die schon im Mahnbescheid stehen.${v.anwalt === 1 ? ' War vor Gericht schon eine Geschäftsgebühr entstanden, wird sie zur Hälfte, höchstens mit dem Satz 0,75, angerechnet: Der Betrag oben ist also die Obergrenze.' : ''} Bei Widerspruch zahlt am Ende, wer den Prozess verliert.`, `On top come the bill itself, interest and the earlier collection fees already listed in the order.${v.anwalt === 1 ? ' Where a pre-court fee already arose, half of it, at most a rate of 0.75, is credited: the figure above is the upper limit.' : ''} If you object, whoever loses the case pays in the end.`),
      ensuite: { texte: T(l, `Stimmt die Forderung, zahlen Sie vor dem Vollstreckungsbescheid: Das spart dessen Kosten. Stimmen nur die Inkassokosten nicht, widersprechen Sie diesem Teil, schriftlich an das Mahngericht, binnen ${P.frist.widerspruch_wochen} Wochen ab Zustellung.`, `If the claim is right, pay before the enforcement order: that saves its costs. If only the collection fees are wrong, object to that part, in writing to the court, within ${P.frist.widerspruch_wochen} weeks of service.`), lien: [T(l, 'Inkassokosten im Mahnbescheid prüfen', 'Check the collection fees in the order'), pfad(l, 'inkasso')] },
      sources: T(l, `GKG KV 1100 (Gebühr 0,5, mindestens ${euros(P.mahn.gericht_min, l)}), § 34 GKG mit Anlage 2; RVG VV 3305 (1,0), VV 3308 (0,5), VV 7002, VV 7008; § 79 Abs. 2 Nr. 4 ZPO (Inkasso im Mahnverfahren), § 91 ZPO (Erstattung). Inkassounternehmen: nach § 13e Abs. 1 RDG nur bis zur Höhe der Vergütung, die einem Rechtsanwalt zustünde; ein fester Höchstbetrag steht nicht mehr im Gesetz. War schon vor Gericht eine Geschäftsgebühr entstanden, wird sie zur Hälfte, höchstens mit 0,75, angerechnet (RVG VV Vorbemerkung 3 Abs. 4): Das ist hier nicht abgezogen.`, `GKG item 1100 (fee 0.5, at least ${euros(P.mahn.gericht_min, l)}), s. 34 GKG with Annex 2; RVG items 3305 (1.0), 3308 (0.5), 7002, 7008; s. 79(2) no. 4 ZPO (collectors in payment-order proceedings), s. 91 ZPO (recovery). Collectors: under s. 13e(1) RDG only up to what a lawyer would be paid; the statute no longer sets a fixed cap. Where a pre-court fee already arose, half of it, at most a rate of 0.75, is credited (RVG fee schedule, preliminary note 3(4)): that credit is not deducted here.`),
      go: [T(l, 'Bis wann Widerspruch?', 'Deadline to object'), pfad(l, 'mahnbescheid')],
    };
  },
});
