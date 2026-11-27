import { defineGuide, type Helpers } from '../lib/guide-types';

const ex = (H: Helpers) => H.P.exemple.valeurs;
const s = (H: Helpers) => H.P.schufa;
const jana = (H: Helpers) => H.M.schufaLoeschung({ art: 'offen', datum: ex(H).einmeldung });
const fristen = (H: Helpers) => {
  const de = H.lang === 'de';
  const rows = de
    ? [['Forderung offen', `${H.num(s(H).offen_jahre)} Jahre`, 'ab Meldung, neu mit jeder Aktualisierung'], ['Forderung bezahlt', `${H.num(s(H).erledigt_jahre)} Jahre`, `oder ${H.num(s(H).erledigt_kurz_monate)} Monate unter drei Bedingungen`], ['Schuldnerverzeichnis', 'wie das Verzeichnis', 'derzeit drei Jahre, früher bei Löschung dort'], ['Restschuldbefreiung', `${H.num(s(H).rsb_monate)} Monate`, 'wie die öffentliche Bekanntmachung'], ['Kreditanfrage', `${H.num(s(H).anfrage_min_jahre)} bis ${H.num(s(H).anfrage_max_jahre)} Jahre`, 'nach einem Jahr auf Antrag']]
    : [['Debt unpaid', `${H.num(s(H).offen_jahre)} years`, 'from the report, restarting with each update'], ['Debt paid', `${H.num(s(H).erledigt_jahre)} years`, `or ${H.num(s(H).erledigt_kurz_monate)} months on three conditions`], ['Debtor register', 'as long as the register', 'currently three years, earlier on deletion there'], ['Debt discharge', `${H.num(s(H).rsb_monate)} months`, 'as long as the public notice'], ['Credit enquiry', `${H.num(s(H).anfrage_min_jahre)} to ${H.num(s(H).anfrage_max_jahre)} years`, 'on request after one year']];
  return H.table(de ? ['Eintrag', 'Speicherfrist', 'Hinweis'] : ['Entry', 'Storage period', 'Note'], rows, de ? 'Speicherfristen nach den Verhaltensregeln der Wirtschaftsauskunfteien vom 25. Mai 2024' : 'Storage periods under the credit bureaus’ code of conduct of 25 May 2024', ['l', 'l', 'l']);
};

export default defineGuide({
  id: 'schufa-eintrag-loeschen',
  group: 'auswege',
  order: 130,
  mini: 'schufa',
  miniHref: 'schuldnerverzeichnis',
  tool: 'mini',
  related: ['schuldnerverzeichnis', 'privatinsolvenz-dauer', 'inkasso', 'schuldnerberatung'],
  sources: ['cocdw', 'bdsg37a', 'zpo882e'],
  de: {
    slug: 'schufa-eintrag-loeschen',
    nav: 'Schufa-Eintrag löschen',
    card: 'Wann ein negativer Schufa-Eintrag gelöscht wird.',
    title: 'Schufa-Eintrag löschen 2026: Wann wird er gelöscht?',
    description: 'Schufa-Eintrag löschen: Der Rechner nennt das Löschdatum für offene und bezahlte Forderungen, Schuldnerverzeichnis, Restschuldbefreiung und Kreditanfragen.',
    h1: 'Schufa-Eintrag: Wann wird er gelöscht?',
    intro: 'Wählen Sie die Art des Eintrags und geben Sie das Datum ein. Der Rechner nennt den Tag, an dem die Schufa den Eintrag nicht mehr verwenden darf.',
    resume: (H) => `Wie lange die Schufa und andere Auskunfteien einen negativen Eintrag speichern, regeln die Verhaltensregeln ihres Verbands vom 25. Mai 2024, genehmigt von der hessischen Datenschutzaufsicht. Eine offene, unbestrittene Forderung bleibt ${H.num(s(H).offen_jahre)} Jahre ab der Meldung gespeichert, und jede neue Meldung des Gläubigers zum Stand der Forderung lässt diese Frist neu beginnen. Eine bezahlte Forderung bleibt grundsätzlich ${H.num(s(H).erledigt_jahre)} Jahre. Schon nach ${H.num(s(H).erledigt_kurz_monate)} Monaten endet die Speicherung, wenn bis dahin keine weiteren Negativdaten gemeldet wurden, keine Einträge aus Schuldnerverzeichnis oder Insolvenz vorliegen und Sie innerhalb von ${H.num(s(H).kurz_tage)} Tagen nach der Meldung bezahlt haben. <x-ex>Janas Handyrechnung wurde am ${H.date(ex(H).einmeldung)} gemeldet und ist noch offen; ohne neue Meldung wird sie am ${H.date(jana(H).ende)} gelöscht.</x-ex> Wer schnell zahlt, verkürzt die Frist deutlich. Einen richtigen Eintrag kann niemand gegen Geld vorzeitig entfernen; einen falschen dürfen Sie jederzeit berichtigen lassen.`,
    body: (H) => `<h2>Schufa-Eintrag löschen: die Fristen</h2>
${fristen(H)}
<p>Grundlage sind die ${H.src('cocdw', 'Verhaltensregeln für Prüf- und Speicherfristen')}. Nach Ablauf der Frist dürfen die Daten nicht mehr für Scoring und Auskünfte an Dritte verwendet werden. Fällt das Ende auf ein Wochenende oder einen Feiertag, wird spätestens am nächsten Arbeitstag gelöscht.</p>
<h2>Was die Regeln offenlassen</h2>
<p>Für bezahlte Forderungen sagen die Verhaltensregeln nicht ausdrücklich, ab welchem Tag die ${H.num(s(H).erledigt_jahre)} Jahre und die ${H.num(s(H).erledigt_kurz_monate)} Monate laufen. Der Rechner zählt ab dem Tag der vollständigen Zahlung. Prüfen Sie das Datum in Ihrer Datenkopie und fragen Sie bei Zweifeln bei der Auskunftei nach.</p>
<h2>Daten aus dem Schuldnerverzeichnis</h2>
<p>Einträge, die aus dem ${H.a('schuldnerverzeichnis', 'Schuldnerverzeichnis')} stammen, speichert die Auskunftei nicht länger als das Verzeichnis selbst, das nach ${H.src('zpo882e', '§ 882e ZPO')} drei Jahre nach der Eintragungsanordnung löscht. Wird dort vorzeitig gelöscht, schicken Sie die Löschbestätigung an die Schufa.</p>
<h2>So prüfen Sie Ihre Einträge</h2>
<ul><li>Fordern Sie die kostenlose Datenkopie nach Art. 15 DSGVO an, nicht ein kostenpflichtiges Produkt.</li>
<li>Prüfen Sie jede Forderung: Betrag, Gläubiger, Datum der Meldung, Status.</li>
<li>Falsche oder schon bezahlte Einträge lassen Sie nach Art. 16 DSGVO berichtigen; legen Sie Belege bei.</li>
<li>Eine bestrittene Forderung durfte nicht als unbestritten gemeldet werden. Haben Sie vor der Meldung bestritten, verlangen Sie die Löschung.</li></ul>
<p>Nach einer Privatinsolvenz läuft die Frist ab der Restschuldbefreiung, siehe ${H.a('privatinsolvenz-dauer', 'Dauer der Privatinsolvenz')}.</p>`,
    faqs: (H) => [
      { q: 'Kann ich einen richtigen Schufa-Eintrag vorzeitig löschen lassen?', a: `Nur in Ausnahmefällen. Ist die Meldung richtig und war sie zulässig, bleibt sie bis zum Ende der Speicherfrist. Bezahlen hilft trotzdem: Der Eintrag wird als erledigt markiert, und unter den Bedingungen der kurzen Frist verschwindet er nach achtzehn Monaten. Firmen, die gegen Geld eine Löschung versprechen, können nicht mehr als Sie selbst.` },
      { q: 'Wann darf ein Gläubiger mich überhaupt bei der Schufa melden?', a: `Das Bundesdatenschutzgesetz (§ 37a Abs. 3) lässt Auskunfteien für die Bewertung Ihrer Zahlungsfähigkeit nur bestimmte offene Forderungen berücksichtigen: titulierte, ausdrücklich anerkannte, oder solche, bei denen Sie nach Fälligkeit mindestens zweimal schriftlich gemahnt wurden, die erste Mahnung mindestens vier Wochen zurückliegt, Sie vorher auf die mögliche Meldung hingewiesen wurden und Sie nicht bestritten haben. Haben Sie bestritten, verlangen Sie die Löschung.` },
      { q: 'Wie bekomme ich meine kostenlose Schufa-Auskunft?', a: `Über die Datenkopie nach Art. 15 DSGVO, online oder schriftlich bei der Schufa. Die Kopie ist kostenlos; nur für weitere Kopien darf ein angemessenes Entgelt verlangt werden. Kostenpflichtige Bonitätsauskünfte für Vermieter sind ein anderes Produkt und für die Prüfung der eigenen Einträge nicht nötig.` },
      { q: 'Werden alte Schulden nach der Privatinsolvenz gelöscht?', a: `Ja. Die Information über die erteilte Restschuldbefreiung bleibt ${H.num(s(H).rsb_monate)} Monate gespeichert, so lange wie die öffentliche Bekanntmachung. Mit ihrem Ablauf endet nach den Verhaltensregeln auch die Speicherung aller Forderungen, die erkennbar vom Verfahren umfasst waren. Prüfen Sie danach Ihre Datenkopie und lassen Sie übrig gebliebene Einträge löschen.` },
    ],
  },
  en: {
    slug: 'schufa-entry-deletion',
    nav: 'Schufa deletion',
    card: 'When a negative Schufa entry is deleted.',
    title: 'Schufa entry deletion 2026: when is a negative entry gone?',
    description: 'Schufa entry deletion: the calculator gives the deletion date for unpaid and paid debts, debtor-register entries, debt discharge and credit enquiries (2024).',
    h1: 'Schufa entry: when is it deleted?',
    intro: 'Choose the type of entry and enter the date. The calculator gives the day from which Schufa may no longer use the entry.',
    resume: (H) => `How long Schufa and other German credit bureaus store a negative entry is set by their association’s code of conduct of 25 May 2024, approved by the Hesse data protection authority. An unpaid, undisputed debt is stored for ${H.num(s(H).offen_jahre)} years from the report, and every new report by the creditor on the state of the debt restarts that period. A paid debt is generally stored for ${H.num(s(H).erledigt_jahre)} years. Storage already ends after ${H.num(s(H).erledigt_kurz_monate)} months if no further negative data has been reported by then, there is no register or insolvency information, and you paid within ${H.num(s(H).kurz_tage)} days of the report. <x-ex>Jana’s phone bill was reported on ${H.date(ex(H).einmeldung)} and is still unpaid; without a new report it will be deleted on ${H.date(jana(H).ende)}.</x-ex> Paying quickly shortens the period considerably. Nobody can remove a correct entry early for money; a wrong one you may have corrected at any time.`,
    body: (H) => `<h2>Schufa entry deletion: the periods</h2>
${fristen(H)}
<p>The basis is the ${H.src('cocdw', 'code of conduct on review and storage periods')}. Once the period ends, the data may no longer be used for scoring or reports to third parties. If the end falls on a weekend or holiday, deletion happens on the next working day at the latest.</p>
<h2>What the rules leave open</h2>
<p>For paid debts the code does not say expressly from which day the ${H.num(s(H).erledigt_jahre)} years and the ${H.num(s(H).erledigt_kurz_monate)} months run. The calculator counts from the day of full payment. Check the date in your data copy and ask the bureau if in doubt.</p>
<h2>Data from the debtor register</h2>
<p>Entries taken from the ${H.a('schuldnerverzeichnis', 'debtor register')} are stored no longer than the register itself, which deletes them three years after the entry order under ${H.src('zpo882e', 's. 882e ZPO')}. If deleted there early, send the deletion confirmation to Schufa.</p>
<h2>How to check your entries</h2>
<ul><li>Request the free data copy under Art. 15 GDPR, not a paid product.</li>
<li>Check each debt: amount, creditor, date reported, status.</li>
<li>Have wrong or already paid entries corrected under Art. 16 GDPR, with evidence.</li>
<li>A disputed debt should not have been reported as undisputed. If you disputed it before the report, demand deletion.</li></ul>
<p>After personal insolvency the period runs from the discharge: see ${H.a('privatinsolvenz-dauer', 'insolvency duration')}.</p>`,
    faqs: (H) => [
      { q: 'Can I have a correct Schufa entry deleted early?', a: `Only in exceptional cases. If the report is correct and was lawful, it stays until the storage period ends. Paying still helps: the entry is marked as settled, and under the short-period conditions it disappears after eighteen months. Firms promising deletion for a fee can do no more than you can yourself.` },
      { q: 'When may a creditor report me to Schufa at all?', a: `The Federal Data Protection Act (s. 37a(3) BDSG) lets credit bureaus use only certain unpaid debts when rating your ability to pay: debts backed by a court title, debts you expressly acknowledged, or debts where you received at least two written reminders after the due date, the first reminder is at least four weeks old, you were told beforehand that it might be reported and you did not dispute it. If you disputed it, ask for deletion.` },
      { q: 'How do I get my free Schufa report?', a: `Through the data copy under Art. 15 GDPR, online or in writing from Schufa. The copy is free; only further copies may carry a reasonable fee. Paid credit reports for landlords are a different product and not needed to check your own entries.` },
      { q: 'Are old debts deleted after personal insolvency?', a: `Yes. The information about the granted discharge is stored for ${H.num(s(H).rsb_monate)} months, as long as the public notice. When that ends, under the code of conduct the storage of the debts that clearly belonged to the procedure ends too. Check your data copy afterwards.` },
    ],
  },
});
