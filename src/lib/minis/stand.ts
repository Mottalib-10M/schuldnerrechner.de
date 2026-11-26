import { widerspruchsfrist, einspruchsfrist, P } from '../engine';
import { T, J, D, EX, datum, landFeld, landDe, pfad, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
// Hub : le dernier courrier reçu → ce qui vient ensuite, et le délai s'il y en a un.
export default (l: L): MiniSpec => ({
  title: T(l, 'Welcher Brief liegt vor Ihnen?', 'Which letter have you received?'),
  cta: T(l, 'Zum passenden Rechner', 'Go to the right calculator'),
  exemple: T(l, 'Beispiel: Jana, Mahnbescheid zugestellt am 26. November 2026 in Hamburg', 'Example: Jana, payment order served on 26 November 2026 in Hamburg'),
  inputs: [
    { id: 'brief', label: T(l, 'Der letzte Brief', 'The latest letter'), def: 2, options: [
      { value: '0', label: T(l, 'Mahnung', 'Reminder') }, { value: '1', label: T(l, 'Inkasso', 'Collector') }, { value: '2', label: T(l, 'Mahnbescheid', 'Payment order') }, { value: '3', label: T(l, 'Vollstreckungsbescheid', 'Enforcement order') }, { value: '4', label: T(l, 'Gerichtsvollzieher', 'Bailiff') } ] },
    { id: 'zugestellt', label: T(l, 'Zugestellt am (Datum auf dem gelben Umschlag)', 'Served on (date on the yellow envelope)'), def: J(EX.mahnbescheid_zugestellt), date: true, showIf: (v) => v.brief === 2 || v.brief === 3 },
    { ...landFeld(l), showIf: (v) => v.brief === 2 || v.brief === 3 },
  ],
  run: (v) => {
    const b = v.brief;
    if (b === 2 || b === 3) {
      const f = (b === 2 ? widerspruchsfrist : einspruchsfrist)(D(v.zugestellt), landDe(v.land));
      const tage = Math.round((Date.parse(f.ende) - Date.parse(D(v.zugestellt))) / 86_400_000);
      return {
        head: [b === 2 ? T(l, 'Widerspruch bis einschließlich', 'Object by (inclusive)') : T(l, 'Einspruch bis einschließlich', 'Appeal by (inclusive)'), datum(f.ende, l, true)],
        rows: [[T(l, 'Tage ab Zustellung', 'Days from service'), String(tage)], [T(l, 'Danach', 'After that'), b === 2 ? T(l, 'Vollstreckungsbescheid möglich', 'Enforcement order possible') : T(l, 'Pfändung ohne weiteres Urteil', 'Seizure with no further judgment')]],
        alert: f.verschoben ? T(l, `Fristende fiel auf ${datum(f.roh, l, true)} und verschiebt sich auf den nächsten Werktag.${f.grund === 'feiertag' ? ' Schicken Sie ihn so ab, dass er schon vor diesem Tag beim Gericht ist: Dann spielt es keine Rolle, ob der Feiertag am Gerichtsort gilt.' : ''}`, `The deadline fell on ${datum(f.roh, l, true)} and moves to the next working day.${f.grund === 'feiertag' ? ' Send it so that it reaches the court before that day: then it does not matter whether the holiday applies where the court sits.' : ''}`) : undefined,
        note: T(l, 'Maßgeblich ist der Eingang beim Gericht, nicht der Poststempel.', 'What counts is receipt by the court, not the postmark.'),
        go: b === 2 ? [T(l, 'Widerspruch: alles zum Mahnbescheid', 'Objection: all about the payment order'), pfad(l, 'mahnbescheid')] : [T(l, 'Einspruch: alles zum Vollstreckungsbescheid', 'Appeal: all about the enforcement order'), pfad(l, 'vollstreckungsbescheid')],
        sources: T(l, `Widerspruch: § 692 Abs. 1 Nr. 3 ZPO, zwei Wochen. Einspruch: §§ 700, 339 ZPO, zwei Wochen (Notfrist). Fristende Samstag, Sonntag oder Feiertag: § 222 Abs. 2 ZPO. Feiertage des Landes laut Landesgesetz. Stand ${datum(P.retrieved_at, l)}.`, `Objection: s. 692(1) no. 3 ZPO, two weeks. Appeal: ss. 700, 339 ZPO, two weeks (statutory, cannot be extended). End on a Saturday, Sunday or holiday: s. 222(2) ZPO. State holidays per state law. As of ${datum(P.retrieved_at, l)}.`),
      };
    }
    const next: Array<[string, string, string, string]> = [
      [T(l, 'Noch keine gerichtliche Frist', 'No court deadline yet'), T(l, 'Prüfen, ob die Forderung verjährt ist', 'Check whether the claim is time-barred'), T(l, 'Verjährung prüfen', 'Check the limitation period'), 'verjaehrung-rechnung'],
      [T(l, 'Noch keine gerichtliche Frist', 'No court deadline yet'), T(l, 'Gebühren gegen den gesetzlichen Höchstbetrag prüfen', 'Check the fees against the legal maximum'), T(l, 'Inkassokosten prüfen', 'Check collection fees'), 'inkasso'],
      ['', '', '', ''], ['', '', '', ''],
      [T(l, 'Vollstreckung läuft', 'Enforcement under way'), T(l, 'Kosten jedes Besuchs und die Vermögensauskunft', 'Cost of each visit and the statement of assets'), T(l, 'Kosten des Gerichtsvollziehers', 'Bailiff costs'), 'gerichtsvollzieher'],
    ];
    const [h, r, g, id] = next[b];
    return { head: [T(l, 'Stand', 'Where you are'), h], rows: [[T(l, 'Jetzt sinnvoll', 'Worth doing now'), r], [T(l, 'Nächster Schritt des Gläubigers', 'The creditor’s next step'), b === 4 ? T(l, 'Pfändung oder Vermögensauskunft', 'Seizure or statement of assets') : T(l, 'Mahnbescheid beim Gericht', 'Court payment order')]], go: [g, pfad(l, id)], note: T(l, `Ein Mahnbescheid kommt immer im gelben Umschlag vom Gericht. Ab Zustellung haben Sie ${P.frist.widerspruch_wochen} Wochen.`, `A payment order always comes from the court in a yellow envelope. From service you have ${P.frist.widerspruch_wochen} weeks.`), sources: T(l, '§ 688 ff. ZPO (Mahnverfahren), § 286 BGB (Verzug).', 's. 688 ff. ZPO (payment-order procedure), s. 286 BGB (default).') };
  },
});
