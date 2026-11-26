import { widerspruchsfrist, P } from '../engine';
import { T, J, D, EX, datum, landFeld, landDe, pfad, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Bis wann können Sie Widerspruch einlegen?', 'By when can you object?'),
  cta: T(l, 'Was kostet der Mahnbescheid?', 'What does the payment order cost?'),
  exemple: T(l, 'Beispiel: Jana, Mahnbescheid zugestellt am Donnerstag, 26. November 2026, Mahngericht Hamburg', 'Example: Jana, payment order served on Thursday 26 November 2026, Hamburg court'),
  inputs: [
    { id: 'zugestellt', label: T(l, 'Zugestellt am (Datum auf dem gelben Umschlag)', 'Served on (date on the yellow envelope)'), def: J(EX.mahnbescheid_zugestellt), date: true },
    landFeld(l),
  ],
  run: (v) => {
    const f = widerspruchsfrist(D(v.zugestellt), landDe(v.land));
    return {
      head: [T(l, 'Widerspruch bis einschließlich', 'Object by (inclusive)'), datum(f.ende, l, true)],
      rows: [[T(l, 'Zustellung', 'Service'), datum(D(v.zugestellt), l, true)], [T(l, 'Frist', 'Period'), T(l, `${P.frist.widerspruch_wochen} Wochen`, `${P.frist.widerspruch_wochen} weeks`)]],
      alert: f.verschoben ? T(l, `Das Fristende fiel auf ${datum(f.roh, l, true)} (${f.grund === 'feiertag' ? 'Feiertag' : 'Wochenende'}) und verschiebt sich auf den nächsten Werktag.${f.grund === 'feiertag' ? ' Schicken Sie ihn so ab, dass er schon vor diesem Tag beim Gericht ist: Dann spielt es keine Rolle, ob der Feiertag am Gerichtsort gilt.' : ''}`, `The deadline fell on ${datum(f.roh, l, true)} (${f.grund === 'feiertag' ? 'public holiday' : 'weekend'}) and moves to the next working day.${f.grund === 'feiertag' ? ' Send it so that it reaches the court before that day: then it does not matter whether the holiday applies where the court sits.' : ''}`) : undefined,
      note: T(l, 'Kreuz auf dem beiliegenden Formular, unterschreiben, an das Mahngericht schicken. Eine Begründung ist nicht nötig. Auch danach wirkt ein Widerspruch, solange kein Vollstreckungsbescheid erlassen ist.', 'Tick the enclosed form, sign it and send it to the court. No reasons are needed. An objection still works later, as long as no enforcement order has been issued.'),
      sources: T(l, '§ 692 Abs. 1 Nr. 3 ZPO (zwei Wochen), § 694 Abs. 1 ZPO (Widerspruch bis zur Verfügung des Vollstreckungsbescheids), § 222 ZPO mit §§ 187, 188 BGB (Fristberechnung). Nur landesweite Feiertage gezählt; ein nur örtlicher Feiertag am Gerichtsort ist nicht berücksichtigt. Maßgeblich ist das Feiertagsgesetz des Landes, in dem das Gericht sitzt.', 's. 692(1) no. 3 ZPO (two weeks), s. 694(1) ZPO (objection allowed until the enforcement order is issued), s. 222 ZPO with ss. 187, 188 BGB (computing the period). Only state-wide holidays are counted; a purely local holiday where the court sits is not. The holiday act of the state where the court sits is what counts.'),
      go: [T(l, 'Was kostet der Mahnbescheid?', 'What does the payment order cost?'), pfad(l, 'mahnbescheid-kosten')],
    };
  },
});
