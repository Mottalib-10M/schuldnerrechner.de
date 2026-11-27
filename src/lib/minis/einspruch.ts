import { einspruchsfrist, P } from '../engine';
import { T, J, D, EX, datum, landFeld, landDe, pfad, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Bis wann können Sie Einspruch einlegen?', 'By when can you appeal?'),
  cta: T(l, 'Was kostet der Gerichtsvollzieher?', 'What does the bailiff cost?'),
  exemple: T(l, 'Beispiel: Jana, Vollstreckungsbescheid zugestellt am 17. Dezember 2026 in Hamburg', 'Example: Jana, enforcement order served on 17 December 2026 in Hamburg'),
  sansEnsuite: 'étape suivante propre à chaque réponse (MiniOut.ensuite, dans run)',
  inputs: [
    { id: 'zugestellt', label: T(l, 'Zugestellt am (Datum auf dem Umschlag)', 'Served on (date on the envelope)'), def: J(EX.vb_zugestellt), date: true },
    landFeld(l),
  ],
  run: (v) => {
    const f = einspruchsfrist(D(v.zugestellt), landDe(v.land));
    return {
      head: [T(l, 'Einspruch bis einschließlich', 'Appeal by (inclusive)'), datum(f.ende, l, true)],
      rows: [[T(l, 'Zustellung', 'Service'), datum(D(v.zugestellt), l, true)], [T(l, 'Frist', 'Period'), T(l, `${P.frist.einspruch_wochen} Wochen, nicht verlängerbar`, `${P.frist.einspruch_wochen} weeks, cannot be extended`)], [T(l, 'Pfändung möglich', 'Seizure possible'), T(l, 'schon jetzt', 'already now')]],
      alert: f.verschoben ? T(l, `Das Fristende fiel auf ${datum(f.roh, l, true)} und verschiebt sich auf den nächsten Werktag.${f.grund === 'feiertag' ? ' Schicken Sie ihn so ab, dass er schon vor diesem Tag beim Gericht ist: Dann spielt es keine Rolle, ob der Feiertag am Gerichtsort gilt.' : ''}`, `The deadline fell on ${datum(f.roh, l, true)} and moves to the next working day.${f.grund === 'feiertag' ? ' Send it so that it reaches the court before that day: then it does not matter whether the holiday applies where the court sits.' : ''}`) : undefined,
      ensuite: { texte: T(l, `Legen Sie schriftlich Einspruch beim Gericht ein, sodass er bis ${datum(f.ende, l, true)} dort ist. Der Einspruch hält die Pfändung nicht auf: Dafür stellen Sie zusätzlich einen Antrag auf Einstellung der Zwangsvollstreckung.`, `File a written appeal with the court so that it arrives by ${datum(f.ende, l, true)}. The appeal does not stop seizure: for that, also apply to suspend enforcement.`) },
      sources: T(l, '§ 700 Abs. 1 ZPO (Vollstreckungsbescheid steht einem Versäumnisurteil gleich), § 339 Abs. 1 ZPO (Notfrist zwei Wochen), § 222 ZPO, §§ 187, 188 BGB. Zustellung im Ausland: ein Monat (§ 339 Abs. 2 ZPO). Nur landesweite Feiertage gezählt.', 's. 700(1) ZPO (an enforcement order equals a default judgment), s. 339(1) ZPO (two-week statutory period), s. 222 ZPO, ss. 187, 188 BGB. Service abroad: one month (s. 339(2) ZPO). Only state-wide holidays counted.'),
      go: [T(l, 'Was kostet der Gerichtsvollzieher?', 'What does the bailiff cost?'), pfad(l, 'gerichtsvollzieher')],
    };
  },
});
