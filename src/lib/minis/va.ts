import { vermoegensauskunft, svLoeschung, P } from '../engine';
import { T, J, D, EX, datum, euros, landFeld, landDe, pfad, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Bis wann zahlen, um den Eintrag zu vermeiden?', 'Pay by when to avoid the register?'),
  cta: T(l, 'Wann wird der Eintrag gelöscht?', 'When is the entry deleted?'),
  exemple: T(l, 'Beispiel: Jana, Vermögensauskunft abgegeben am 10. März 2027 in Hamburg', 'Example: Jana, statement of assets given on 10 March 2027 in Hamburg'),
  sansEnsuite: 'étape suivante propre à chaque réponse (MiniOut.ensuite, dans run)',
  inputs: [
    { id: 'abgabe', label: T(l, 'Vermögensauskunft abgegeben am', 'Statement of assets given on'), def: J(EX.va_abgabe), date: true },
    landFeld(l),
  ],
  run: (v) => {
    const a = D(v.abgabe);
    const x = vermoegensauskunft(a, landDe(v.land));
    return {
      head: [T(l, 'Zahlung nachweisen bis', 'Prove payment by'), datum(x.zahlenBis, l, true)],
      rows: [
        [T(l, 'Sonst: Eintrag im Schuldnerverzeichnis', 'Otherwise: entry in the debtor register'), T(l, 'gelöscht frühestens', 'deleted no earlier than') + ' ' + datum(svLoeschung(x.zahlenBis), l)],
        [T(l, 'Keine neue Auskunft verlangt bis', 'No new statement can be demanded until'), datum(x.sperreBis, l)],
        [T(l, 'Gebühr des Gerichtsvollziehers', 'Bailiff’s fee'), euros(x.kosten, l)],
      ],
      alert: T(l, 'Zeigt Ihre Auskunft, dass eine Pfändung den Gläubiger offensichtlich nicht voll befriedigen kann, darf der Gerichtsvollzieher die Eintragung sofort anordnen, ohne die Monatsfrist.', 'If your statement shows that seizure obviously cannot pay the creditor in full, the bailiff may order the entry at once, without the one-month period.'),
      ensuite: { texte: T(l, `Schicken Sie dem Gerichtsvollzieher bis ${datum(x.zahlenBis, l, true)} den Nachweis, dass alles bezahlt ist. Ein festgesetzter Ratenplan, den Sie einhalten, verhindert den Eintrag ebenfalls.`, `Send the bailiff proof of full payment by ${datum(x.zahlenBis, l, true)}. A payment plan that has been set and that you keep to also prevents the entry.`) },
      details: T(l, `Die Monatsfrist ist hier nicht auf einen Werktag verschoben: sie gilt für die vollständige Befriedigung des Gläubigers, nicht für eine Erklärung an das Gericht. Zahlen Sie früh. Gelöscht wird nach ${P.frist.schuldnerverzeichnis_jahre} Jahren ab der Eintragungsanordnung, die frühestens nach Ablauf der Monatsfrist ergeht; der Tag der Löschung kann deshalb später liegen.`, `The one-month period is not moved to a working day here: it is about paying the creditor in full, not a statement to the court. Pay early. Deletion comes ${P.frist.schuldnerverzeichnis_jahre} years after the entry order, which is issued at the earliest when the month has run out; the deletion day can therefore be later.`),
      sources: T(l, '§ 802c ZPO (Vermögensauskunft), § 802d Abs. 1 ZPO (zwei Jahre Sperre), § 882c Abs. 1 Satz 1 Nr. 2 und 3, Satz 2 ZPO (sofortige Anordnung; ein Monat; Zahlungsplan), § 882e Abs. 1 ZPO (Löschung nach drei Jahren), GvKostG KV 260.', 's. 802c ZPO (statement of assets), s. 802d(1) ZPO (two-year bar), s. 882c(1) sentence 1 nos. 2 and 3, sentence 2 ZPO (immediate order; one month; payment plan), s. 882e(1) ZPO (deletion after three years), GvKostG item 260.'),
      go: [T(l, 'Wann wird der Eintrag gelöscht?', 'When is the entry deleted?'), pfad(l, 'schuldnerverzeichnis')],
    };
  },
});
