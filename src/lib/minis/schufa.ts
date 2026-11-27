import { schufaLoeschung, P } from '../engine';
import { T, J, D, EX, datum, jaNein, pfad, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
const ART = ['offen', 'erledigt', 'sv', 'rsb', 'anfrage'] as const;
export default (l: L): MiniSpec => ({
  title: T(l, 'Wann wird Ihr Schufa-Eintrag gelöscht?', 'When is your Schufa entry deleted?'),
  cta: T(l, 'Eintrag im Schuldnerverzeichnis', 'Debtor register entry'),
  exemple: T(l, 'Beispiel: Jana, Handyrechnung am 1. September 2025 gemeldet, noch offen', 'Example: Jana, phone bill reported on 1 September 2025, still unpaid'),
  sansEnsuite: 'étape suivante propre à chaque réponse (MiniOut.ensuite, dans run)',
  inputs: [
    { id: 'art', label: T(l, 'Art des Eintrags', 'Type of entry'), def: 0, options: [
      { value: '0', label: T(l, 'Forderung offen', 'Debt unpaid') }, { value: '1', label: T(l, 'Forderung bezahlt', 'Debt paid') }, { value: '2', label: T(l, 'Schuldnerverzeichnis', 'Debtor register') }, { value: '3', label: T(l, 'Restschuldbefreiung', 'Debt discharge') }, { value: '4', label: T(l, 'Kreditanfrage', 'Credit enquiry') } ] },
    { id: 'meldung', label: T(l, 'Gemeldet am (letzte Meldung des Gläubigers)', 'Reported on (creditor’s latest report)'), def: J(EX.einmeldung), date: true, showIf: (v) => v.art === 0 || v.art === 1, help: T(l, 'Steht in Ihrer kostenlosen Datenkopie nach Art. 15 DSGVO.', 'Shown in your free data copy under Art. 15 GDPR.') },
    { id: 'bezahlt', label: T(l, 'Vollständig bezahlt am', 'Paid in full on'), def: J('2025-11-20'), date: true, showIf: (v) => v.art === 1 },
    { id: 'weitere', label: T(l, 'Weitere Negativeinträge, Schuldnerverzeichnis oder Insolvenz', 'Other negative entries, debtor register or insolvency'), def: 0, options: jaNein(l), showIf: (v) => v.art === 1 },
    { id: 'datum', label: T(l, 'Datum (Eintragungsanordnung, Beschluss oder Anfrage)', 'Date (entry order, court decision or enquiry)'), def: J(EX.sv_anordnung), date: true, showIf: (v) => v.art >= 2 },
  ],
  run: (v) => {
    const art = ART[v.art] ?? 'offen';
    const d = art === 'offen' ? D(v.meldung) : art === 'erledigt' ? D(v.bezahlt) : D(v.datum);
    const s = schufaLoeschung({ art, datum: d, einmeldung: D(v.meldung), weitereNegativ: v.weitere === 1 });
    const rows: Array<[string, string]> = [];
    const tage = v.bezahlt - v.meldung;
    if (art === 'erledigt') rows.push([T(l, 'Kurze Frist (18 Monate)', 'Short period (18 months)'), s.kurz ? T(l, `ja: bezahlt nach ${tage} Tagen (höchstens ${P.schufa.kurz_tage}), keine weiteren Einträge`, `yes: paid after ${tage} days (${P.schufa.kurz_tage} at most), no other entries`) : T(l, 'nein', 'no')]);
    if (art === 'offen') rows.push([T(l, 'Bezahlen Sie jetzt', 'If you pay now'), T(l, 'gilt die Frist für bezahlte Forderungen', 'the period for paid debts applies')]);
    if (art === 'anfrage') rows.push([T(l, 'Spätestens', 'At the latest'), T(l, `${P.schufa.anfrage_max_jahre} Jahre nach der Anfrage`, `${P.schufa.anfrage_max_jahre} years after the enquiry`)]);
    if (art === 'sv') rows.push([T(l, 'Früher', 'Earlier'), T(l, 'sobald das Gericht den Eintrag löscht', 'as soon as the court deletes the register entry')]);
    if (art === 'rsb') rows.push([T(l, 'Die alten Schulden', 'The old debts'), T(l, 'werden am gleichen Tag gelöscht', 'are deleted on the same day')]);
    return {
      head: [art === 'anfrage' ? T(l, 'Löschung auf Antrag ab', 'Deletion on request from') : T(l, 'Gelöscht am', 'Deleted on'), datum(s.ende, l)],
      rows,
      alert: art === 'erledigt' && !s.kurz ? T(l, `Die 18 Monate gelten nur, wenn Sie innerhalb von ${P.schufa.kurz_tage} Tagen nach der Meldung bezahlt haben, keine weiteren Negativeinträge gemeldet sind und nichts aus Schuldnerverzeichnis oder Insolvenz vorliegt.`, `The 18 months apply only if you paid within ${P.schufa.kurz_tage} days of the report, no other negative entries have been reported and there is nothing from the debtor register or an insolvency.`) : art === 'offen' ? T(l, 'Jede neue Meldung des Gläubigers zum Stand der Forderung lässt die drei Jahre neu beginnen.', 'Every new report by the creditor on the state of the debt restarts the three years.') : undefined,
      note: art === 'erledigt' ? T(l, 'Prüfen Sie das Datum in Ihrer Datenkopie: Wir rechnen ab dem Tag der vollständigen Zahlung, weil die Regeln der Auskunfteien den Starttag nicht nennen.', 'Check the date in your data copy: we count from the day of full payment, because the credit bureaus’ rules do not name the starting day.') : undefined,
      ensuite: art === 'offen' ? { texte: T(l, `Zahlen Sie möglichst schnell: Wer innerhalb von ${P.schufa.kurz_tage} Tagen nach der Meldung bezahlt, kann statt drei Jahren nach ${P.schufa.erledigt_kurz_monate} Monaten gelöscht werden.`, `Pay as soon as you can: paying within ${P.schufa.kurz_tage} days of the report can bring deletion after ${P.schufa.erledigt_kurz_monate} months instead of three years.`) }
        : { texte: T(l, 'Fordern Sie Ihre kostenlose Datenkopie nach Art. 15 DSGVO an und prüfen Sie die Daten. Einen falschen Eintrag dürfen Sie jederzeit berichtigen lassen.', 'Request your free data copy under Art. 15 GDPR and check the dates. You may have a wrong entry corrected at any time.') },
      details: T(l, 'Für bezahlte Forderungen lassen die Verhaltensregeln offen, ab welchem Tag die 3 Jahre und die 18 Monate laufen. Wir rechnen ab dem Tag der vollständigen Zahlung; prüfen Sie das Datum in Ihrer Datenkopie. Bei Zahlung vor dem 25. Mai 2024, dem Tag, an dem die Regeln in Kraft traten, rechnen wir mit 3 Jahren: Ob die 18 Monate auch dafür gelten, sagen die Regeln nicht. Fällt das Ende auf ein Wochenende oder einen Feiertag, wird am nächsten Arbeitstag gelöscht. Ein falscher oder bestrittener Eintrag ist eine andere Frage: Sie können jederzeit die Berichtigung verlangen.', 'For paid debts, the code of conduct does not say from which day the 3 years and the 18 months run. We count from the day of full payment; check the date in your data copy. For a payment before 25 May 2024, the day the rules came into force, we use 3 years: the rules do not say whether the 18 months apply to it. If the end falls on a weekend or holiday, deletion happens on the next working day. A wrong or disputed entry is a different matter: you can ask for it to be corrected at any time.'),
      sources: T(l, `Verhaltensregeln der Wirtschaftsauskunfteien vom 25. Mai 2024, Abschnitt IV: Nr. 1 a (offen: ${P.schufa.offen_jahre} Jahre ab Meldung), Nr. 1 b (bezahlt: ${P.schufa.erledigt_jahre} Jahre, ${P.schufa.erledigt_kurz_monate} Monate unter drei Bedingungen), Nr. 2 a (Schuldnerverzeichnis), Nr. 2 b (Restschuldbefreiung: ${P.schufa.rsb_monate} Monate), Nr. 6 (Anfragen). Art. 15 und 16 DSGVO.`, `Credit bureaus’ code of conduct of 25 May 2024, section IV: no. 1 a (unpaid: ${P.schufa.offen_jahre} years from report), no. 1 b (paid: ${P.schufa.erledigt_jahre} years, ${P.schufa.erledigt_kurz_monate} months on three conditions), no. 2 a (debtor register), no. 2 b (discharge: ${P.schufa.rsb_monate} months), no. 6 (enquiries). Arts. 15 and 16 GDPR.`),
      go: art === 'sv' ? [T(l, 'Eintrag im Schuldnerverzeichnis', 'Debtor register entry'), pfad(l, 'schuldnerverzeichnis')] : undefined,
    };
  },
});
