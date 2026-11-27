import { titelVerjaehrung, P } from '../engine';
import { T, J, D, EX, datum, jaNein, pfad, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
import { BUILD_TODAY } from '../today';
export default (l: L): MiniSpec => ({
  title: T(l, 'Wie lange darf aus dem Titel vollstreckt werden?', 'How long can the judgment be enforced?'),
  cta: T(l, 'Kosten des Gerichtsvollziehers', 'Bailiff costs'),
  exemple: T(l, `Beispiel: Jana, Vollstreckungsbescheid rechtskräftig seit ${datum(EX.rechtskraft, 'de')}, noch nicht vollstreckt`, `Example: Jana, enforcement order final since ${datum(EX.rechtskraft, 'en')}, not yet enforced`),
  sansEnsuite: 'étape suivante propre à chaque réponse (MiniOut.ensuite, dans run)',
  inputs: [
    { id: 'rk', label: T(l, 'Titel rechtskräftig seit', 'Judgment final since'), def: J(EX.rechtskraft), date: true, help: T(l, 'Vollstreckungsbescheid: der Tag nach Ablauf der Einspruchsfrist, wenn kein Einspruch kam.', 'Enforcement order: the day after the appeal period ended, if no appeal was made.') },
    { id: 'hatv', label: T(l, 'Schon eine Vollstreckungshandlung (Pfändung, Antrag beim Gerichtsvollzieher)', 'Any enforcement step yet (seizure, bailiff instructed)'), def: 0, options: jaNein(l) },
    { id: 'letzte', label: T(l, 'Datum der letzten Vollstreckungshandlung', 'Date of the last enforcement step'), def: J(EX.rechtskraft), date: true, showIf: (v) => v.hatv === 1 },
  ],
  run: (v) => {
    const t = titelVerjaehrung(D(v.rk), v.hatv === 1 ? D(v.letzte) : null, BUILD_TODAY);
    return {
      head: [T(l, 'Vollstreckbar bis', 'Enforceable until'), datum(t.ende, l)],
      rows: [
        [T(l, 'Hauptforderung und festgesetzte Kosten', 'Principal and assessed costs'), T(l, `${P.verjaehrung.titel_jahre} Jahre`, `${P.verjaehrung.titel_jahre} years`)],
        [T(l, 'Laufende Zinsen nach dem Titel', 'Ongoing interest after the judgment'), T(l, `${P.verjaehrung.regel_jahre} Jahre, je zum Jahresende`, `${P.verjaehrung.regel_jahre} years, each to year end`)],
        [T(l, 'Heute verjährte Zinsjahre', 'Interest years time-barred today'), t.zinsenVerjaehrtBis >= +D(v.rk).slice(0, 4) ? T(l, `bis einschließlich ${t.zinsenVerjaehrtBis}`, `up to and including ${t.zinsenVerjaehrtBis}`) : T(l, 'keine', 'none')],
      ],
      note: T(l, 'Jede neue Vollstreckungshandlung lässt die Frist neu beginnen.', 'Every new enforcement step restarts the period.'),
      ensuite: { texte: T(l, 'Verlangt der Gläubiger Zinsen für verjährte Jahre, schreiben Sie ihm, dass Sie für diese Jahre die Einrede der Verjährung erheben. Das Gericht prüft die Verjährung nicht von selbst.', 'If the creditor claims interest for time-barred years, write that you plead limitation for those years. The court does not check limitation by itself.') },
      sources: T(l, '§ 197 Abs. 1 Nr. 3 und 4, Abs. 2 BGB (30 Jahre für rechtskräftig festgestellte Ansprüche, vollstreckbare Vergleiche und Urkunden; künftig fällige Zinsen nach § 195), § 199 Abs. 1 BGB (Jahresende), § 212 Abs. 1 Nr. 2 BGB (Neubeginn durch Vollstreckungshandlung), § 214 BGB (Einrede).', 's. 197(1) nos. 3 and 4, (2) BGB (30 years; interest falling due later under s. 195), s. 199(1) BGB (year end), s. 212(1) no. 2 BGB (restart by enforcement step), s. 214 BGB (defence must be raised).'),
      go: [T(l, 'Kosten des Gerichtsvollziehers', 'Bailiff costs'), pfad(l, 'gerichtsvollzieher')],
    };
  },
});
