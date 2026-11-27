import { defineGuide, type Helpers } from '../lib/guide-types';

const ex = (H: Helpers) => H.P.exemple.valeurs;
const ende = (H: Helpers) => H.M.svLoeschung(ex(H).sv_anordnung);
const gruende = (H: Helpers) => {
  const de = H.lang === 'de';
  const rows = de
    ? [['Ablauf von drei Jahren seit der Eintragungsanordnung', 'automatisch, ohne Antrag', 'Abs. 1'], ['Gläubiger vollständig bezahlt', 'auf Nachweis, z. B. Bestätigung des Gläubigers', 'Abs. 3 Nr. 1'], ['Eintragungsgrund fehlt oder ist weggefallen', 'sobald das Gericht es erfährt', 'Abs. 3 Nr. 2'], ['Eintragungsanordnung aufgehoben oder ausgesetzt', 'auf Vorlage der Entscheidung', 'Abs. 3 Nr. 3']]
    : [['Three years since the entry order', 'automatically, no application', 'subs. 1'], ['Creditor paid in full', 'on proof, e.g. the creditor’s confirmation', 'subs. 3 no. 1'], ['Ground for entry missing or gone', 'once the court learns of it', 'subs. 3 no. 2'], ['Entry order set aside or suspended', 'on production of the decision', 'subs. 3 no. 3']];
  return H.table(de ? ['Grund', 'Wie', '§ 882e ZPO'] : ['Ground', 'How', 's. 882e ZPO'], rows, de ? 'Wann ein Eintrag im Schuldnerverzeichnis gelöscht wird' : 'When an entry in the debtor register is deleted', ['l', 'l', 'l']);
};

export default defineGuide({
  id: 'schuldnerverzeichnis',
  group: 'vollstreckung',
  order: 100,
  mini: 'sv',
  miniHref: 'schufa-eintrag-loeschen',
  tool: 'mini',
  related: ['schufa-eintrag-loeschen', 'vermoegensauskunft', 'gerichtsvollzieher', 'schuldnerberatung'],
  sources: ['zpo882e', 'zpo882c', 'cocdw'],
  de: {
    slug: 'schuldnerverzeichnis',
    nav: 'Schuldnerverzeichnis',
    card: 'Wann Ihr Eintrag im Schuldnerverzeichnis gelöscht wird.',
    title: 'Schuldnerverzeichnis 2026: Wann wird der Eintrag gelöscht?',
    description: 'Schuldnerverzeichnis: Der Rechner nennt den Tag der automatischen Löschung drei Jahre nach der Eintragungsanordnung und wann eine Löschung früher möglich ist.',
    h1: 'Schuldnerverzeichnis: Wann wird Ihr Eintrag gelöscht?',
    intro: 'Geben Sie das Datum der Eintragungsanordnung ein und ob die Schuld bezahlt ist. Der Rechner nennt den Tag der Löschung.',
    resume: (H) => `Das Schuldnerverzeichnis führt das zentrale Vollstreckungsgericht jedes Bundeslandes. Eingetragen wird, wer die Vermögensauskunft verweigert, bei wem eine Vollstreckung offensichtlich nicht zum Erfolg führt oder wer nach der Auskunft nicht innerhalb eines Monats die vollständige Zahlung nachweist. Einsehen dürfen das Verzeichnis nur Personen und Stellen mit einem berechtigten Zweck, etwa Gläubiger und Auskunfteien wie die Schufa, die den Eintrag übernehmen. Gelöscht wird er automatisch ${H.num(H.P.frist.schuldnerverzeichnis_jahre)} Jahre nach dem Tag der Eintragungsanordnung, nicht nach dem Tag des Eintrags. <x-ex>Für Jana, deren Anordnung vom ${H.date(ex(H).sv_anordnung)} stammt, ist das der ${H.date(ende(H))}.</x-ex> Früher gelöscht wird, wenn Sie dem zentralen Vollstreckungsgericht nachweisen, dass der Gläubiger vollständig bezahlt ist, oder wenn der Grund für die Eintragung weggefallen ist. Dafür gibt es kein Formular: Ein kurzes Schreiben mit Aktenzeichen und der Bestätigung des Gläubigers genügt. Die Schufa löscht ihren Eintrag dann ebenfalls, sobald ihr die Löschung bekannt wird.`,
    body: (H) => `<h2>Schuldnerverzeichnis: die Löschung</h2>
<p>Die Löschung regelt ${H.src('zpo882e', '§ 882e ZPO')}. Maßgeblich ist der Tag der Eintragungsanordnung des Gerichtsvollziehers nach ${H.src('zpo882c', '§ 882c ZPO')}, der auf dem Schreiben steht, das Ihnen zugestellt wurde.</p>
${gruende(H)}
<h2>So beantragen Sie die vorzeitige Löschung</h2>
<ul><li>Lassen Sie sich vom Gläubiger schriftlich bestätigen, dass die Forderung mit allen Zinsen und Kosten bezahlt ist.</li>
<li>Schicken Sie die Bestätigung mit Ihrem Namen, Geburtsdatum und dem Aktenzeichen an das zentrale Vollstreckungsgericht des Landes, in dem Sie eingetragen sind.</li>
<li>Bewahren Sie eine Kopie auf und fragen Sie nach einigen Wochen nach, wenn keine Nachricht kommt.</li></ul>
<h2>Die Folgen bei der Schufa</h2>
<p>Auskunfteien speichern Daten aus dem Schuldnerverzeichnis nach ihren ${H.src('cocdw', 'Verhaltensregeln')} nicht länger als das Verzeichnis selbst und löschen früher, wenn ihnen die Löschung nachgewiesen oder mitgeteilt wird. Schicken Sie die Löschbestätigung des Gerichts deshalb auch an die Schufa. Wie lange andere Einträge dort bleiben, zeigt der Rechner ${H.a('schufa-eintrag-loeschen', 'Schufa-Eintrag löschen')}.</p>
<h2>Wie es zum Eintrag kommt</h2>
<p>Der Weg führt fast immer über die ${H.a('vermoegensauskunft', 'Vermögensauskunft')}. Wer dort einen Ratenplan mit dem ${H.a('gerichtsvollzieher', 'Gerichtsvollzieher')} vereinbart und einhält, vermeidet ihn.</p>`,
    faqs: (H) => [
      { q: 'Wer kann sehen, dass ich im Schuldnerverzeichnis stehe?', a: `Einsicht bekommt nur, wer einen gesetzlich anerkannten Zweck darlegt, etwa Gläubiger für eine Vollstreckung, Banken für eine Kreditprüfung oder Auskunfteien. Vermieter oder Arbeitgeber erfahren davon meist über eine Schufa-Auskunft. Öffentlich im Internet einsehbar ist das Verzeichnis nicht, auch wenn es unter einer eigenen Adresse geführt wird.` },
      { q: 'Wird der Eintrag gelöscht, wenn ich nur einen Teil zahle?', a: `Nein. Für die vorzeitige Löschung muss der Gläubiger vollständig befriedigt sein, mit Hauptforderung, Zinsen und Kosten. Eine Teilzahlung oder ein Ratenplan, der noch läuft, reichen dafür nicht aus. Ohne vollständige Zahlung bleibt der Eintrag bis zum Ablauf der drei Jahre im Verzeichnis stehen und wird erst dann gelöscht.` },
      { q: 'Kann ich gegen die Eintragung etwas tun?', a: `Gegen die Eintragungsanordnung können Sie innerhalb von zwei Wochen nach ihrer Bekanntgabe Widerspruch beim Vollstreckungsgericht einlegen, etwa weil Sie schon bezahlt hatten. Der Widerspruch hält die Eintragung nicht automatisch auf; das Gericht kann sie aber auf Antrag vorläufig aussetzen, bis es entschieden hat.` },
      { q: 'Stehe ich für jede Schuld einzeln im Verzeichnis?', a: `Ja, jede Eintragungsanordnung wird gesondert eingetragen und läuft mit eigener Frist. Wer mehrere Gläubiger hat, kann deshalb mehrere Einträge mit unterschiedlichen Löschdaten haben. Jede vorzeitige Löschung braucht den Nachweis der vollständigen Zahlung an den jeweiligen Gläubiger, gesondert für jeden Eintrag.` },
    ],
  },
  en: {
    slug: 'debtor-register',
    nav: 'Debtor register',
    card: 'When your entry in the debtor register is deleted.',
    title: 'Debtor register 2026: when is an entry in Germany deleted?',
    description: 'German debtor register (Schuldnerverzeichnis): the calculator gives the automatic deletion date three years after the entry order and when it can come sooner.',
    h1: 'Debtor register: when is your entry deleted?',
    intro: 'In the debtor register calculator, enter the date of the entry order and whether the debt is paid. The calculator gives the deletion date.',
    resume: (H) => `The debtor register (<em>Schuldnerverzeichnis</em>) is kept by the central enforcement court of each German state. You are entered if you refuse the statement of assets, if enforcement obviously cannot succeed, or if after the statement you do not prove full payment within one month. Only people and bodies with a legitimate purpose may look at the register, such as creditors and credit bureaus like Schufa, which copy the entry. It is deleted automatically ${H.num(H.P.frist.schuldnerverzeichnis_jahre)} years after the date of the entry order, not the date of entry. <x-ex>For Jana, whose order is dated ${H.date(ex(H).sv_anordnung)}, that is ${H.date(ende(H))}.</x-ex> It is deleted earlier if you prove to the central enforcement court that the creditor has been paid in full, or if the ground for entry has fallen away. There is no form: a short letter with the case number and the creditor’s confirmation is enough. Schufa then deletes its entry too once it learns of the deletion.`,
    body: (H) => `<h2>Debtor register: deletion</h2>
<p>Deletion is governed by ${H.src('zpo882e', 's. 882e ZPO')}. What counts is the date of the bailiff’s entry order under ${H.src('zpo882c', 's. 882c ZPO')}, shown on the letter served on you.</p>
${gruende(H)}
<h2>How to apply for early deletion</h2>
<ul><li>Get written confirmation from the creditor that the claim has been paid with all interest and costs.</li>
<li>Send it with your name, date of birth and the case number to the central enforcement court of the state where you are registered.</li>
<li>Keep a copy and follow up after a few weeks if you hear nothing.</li></ul>
<h2>The effect on Schufa</h2>
<p>Under their ${H.src('cocdw', 'code of conduct')}, credit bureaus keep data from the debtor register no longer than the register itself and delete earlier when deletion is proved or notified to them. So send the court’s deletion confirmation to Schufa too. How long other entries stay there is shown by the ${H.a('schufa-eintrag-loeschen', 'Schufa deletion calculator')}.</p>
<h2>How an entry comes about</h2>
<p>It almost always follows the ${H.a('vermoegensauskunft', 'statement of assets')}. Agreeing and keeping to a payment plan with the ${H.a('gerichtsvollzieher', 'bailiff')} avoids it.</p>`,
    faqs: (H) => [
      { q: 'Who can see that I am in the debtor register?', a: `Only those who show a purpose recognised by law, such as creditors for enforcement, banks for a credit check or credit bureaus. Landlords and employers usually learn of it through a Schufa report. The register is not publicly searchable on the internet, even though it is kept on its own website.` },
      { q: 'Is the entry deleted if I pay only part?', a: `No. For early deletion the creditor must be paid in full, with principal, interest and costs. A part payment or a payment plan still running is not enough. Without full payment the entry stays until the three years have passed.` },
      { q: 'Can I do anything against the entry?', a: `You can lodge an objection against the entry order with the enforcement court within two weeks of being notified, for example because you had already paid. The objection does not automatically stop the entry, but the court can suspend it provisionally.` },
      { q: 'Am I registered separately for each debt?', a: `Yes, each entry order is registered separately and runs with its own period. If you have several creditors, you may therefore have several entries with different deletion dates. Each early deletion needs proof of full payment to the creditor concerned, separately for each entry.` },
    ],
  },
});
