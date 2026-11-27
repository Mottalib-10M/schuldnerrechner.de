import { svLoeschung, P } from '../engine';
import { T, J, D, EX, datum, jaNein, pfad, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Wann wird Ihr Eintrag gelöscht?', 'When is your entry deleted?'),
  cta: T(l, 'Und die Schufa?', 'And Schufa?'),
  exemple: T(l, 'Beispiel: Jana, Eintragungsanordnung vom 10. April 2027', 'Example: Jana, entry order of 10 April 2027'),
  sansEnsuite: 'étape suivante propre à chaque réponse (MiniOut.ensuite, dans run)',
  inputs: [
    { id: 'anordnung', label: T(l, 'Datum der Eintragungsanordnung', 'Date of the entry order'), def: J(EX.sv_anordnung), date: true, help: T(l, 'Steht auf dem Schreiben des Gerichtsvollziehers, nicht das Datum der Eintragung.', 'On the bailiff’s letter, not the date of entry.') },
    { id: 'bezahlt', label: T(l, 'Schuld vollständig bezahlt', 'Debt paid in full'), def: 0, options: jaNein(l) },
  ],
  run: (v) => {
    const ende = svLoeschung(D(v.anordnung));
    const bez = v.bezahlt === 1;
    return {
      head: [bez ? T(l, 'Löschung auf Antrag', 'Deletion on request') : T(l, 'Automatisch gelöscht am', 'Automatically deleted on'), bez ? T(l, 'sofort möglich', 'possible now') : datum(ende, l)],
      rows: [[T(l, 'Spätestens automatisch', 'Automatically at the latest'), datum(ende, l)], [T(l, 'Vorzeitig', 'Earlier'), T(l, 'mit Nachweis der Zahlung beim Vollstreckungsgericht', 'with proof of payment to the enforcement court')]],
      ensuite: { texte: bez ? T(l, 'Bitten Sie den Gläubiger um eine Bestätigung, dass alles bezahlt ist, und schicken Sie sie mit dem Aktenzeichen an das zentrale Vollstreckungsgericht Ihres Landes. Ein Formular gibt es nicht.', 'Ask the creditor to confirm everything is paid and send it, with the case number, to your state’s central enforcement court. There is no form.') : T(l, 'Sobald Sie alles bezahlt haben, schicken Sie die Bestätigung des Gläubigers an das zentrale Vollstreckungsgericht Ihres Landes: Dann wird früher gelöscht.', 'Once you have paid in full, send the creditor’s confirmation to your state’s central enforcement court: the entry is then deleted earlier.') },
      note: bez ? undefined : T(l, `Gelöscht wird nach ${P.frist.schuldnerverzeichnis_jahre} Jahren ohne Antrag.`, `Deleted after ${P.frist.schuldnerverzeichnis_jahre} years without any application.`),
      alert: T(l, 'Die Schufa übernimmt den Eintrag und löscht ihn erst, wenn er im Verzeichnis gelöscht ist.', 'Schufa copies the entry and deletes it only when it is deleted from the register.'),
      sources: T(l, '§ 882e Abs. 1 ZPO (drei Jahre ab Eintragungsanordnung), § 882e Abs. 3 Nr. 1 ZPO (vorzeitige Löschung bei nachgewiesener Befriedigung des Gläubigers), Verhaltensregeln der Wirtschaftsauskunfteien vom 25.5.2024 (Löschung mit dem amtlichen Verzeichnis).', 's. 882e(1) ZPO (three years from the entry order), s. 882e(3) no. 1 ZPO (early deletion on proof the creditor has been paid), credit bureaus’ code of conduct of 25.5.2024 (deleted together with the official register).'),
      go: [T(l, 'Und die Schufa?', 'And Schufa?'), pfad(l, 'schufa-eintrag-loeschen')],
    };
  },
});
