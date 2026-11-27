import { defineGuide, type Helpers } from '../lib/guide-types';

const g = (H: Helpers) => H.P.gv;
const jana = (H: Helpers) => H.M.gvKosten({ zustellungen: 1, guetlich: true, pfaendung: false, va: true, nichtErledigt: 0, km: 15 });
const tabelle = (H: Helpers) => {
  const de = H.lang === 'de';
  const rows: Array<[string, string, number]> = [
    [de ? 'Persönliche Zustellung' : 'Service in person', `${100}`, g(H).zustellung],
    [de ? 'Gütliche Erledigung allein' : 'Amicable settlement alone', `${207}`, g(H).guetlich],
    [de ? 'Gütliche Erledigung mit weiterem Auftrag' : 'Amicable settlement with another task', `${208}`, g(H).guetlich_mit],
    [de ? 'Pfändung beweglicher Sachen' : 'Seizure of movable property', `${205}`, g(H).pfaendung],
    [de ? 'Abnahme der Vermögensauskunft' : 'Taking the statement of assets', `${260}`, g(H).va],
    [de ? 'Nicht erledigter Auftrag' : 'Task not completed', `${604}`, g(H).nicht_erledigt],
  ];
  return H.table(de ? ['Tätigkeit', 'KV Nr.', 'Gebühr'] : ['Task', 'Item', 'Fee'], rows.map(([a, b, c]) => [a, b, H.eur(c, 2)]), de ? 'Gebühren nach dem Kostenverzeichnis des GvKostG' : 'Fees under the GvKostG schedule', ['l', 'l', 'r']);
};

export default defineGuide({
  id: 'gerichtsvollzieher',
  group: 'vollstreckung',
  order: 70,
  mini: 'gvkosten',
  miniHref: 'vermoegensauskunft',
  tool: 'mini',
  related: ['vermoegensauskunft', 'zwangsvollstreckung', 'vollstreckungsbescheid', 'schuldnerverzeichnis'],
  sources: ['gvkostg', 'zpo802b', 'zpo802c'],
  de: {
    slug: 'gerichtsvollzieher',
    nav: 'Kosten Gerichtsvollzieher',
    card: 'Was jeder Besuch des Gerichtsvollziehers kostet, den Sie zahlen.',
    title: 'Gerichtsvollzieher Kosten 2026: was jeder Besuch kostet',
    description: 'Gerichtsvollzieher Kosten: Der Rechner addiert Gebühren, Wegegeld und Auslagen für jeden Auftrag, die auf Ihre Schuld kommen. Mit Gebührentabelle und Ratenplan.',
    h1: 'Gerichtsvollzieher: Was kostet Sie jeder Besuch?',
    intro: 'Kreuzen Sie an, was der Gerichtsvollzieher getan hat, und geben Sie die Wegstrecke ein. Der Rechner zeigt die Kosten, die auf Ihre Schuld kommen.',
    resume: (H) => `Der Gerichtsvollzieher arbeitet im Auftrag des Gläubigers, aber seine Kosten zahlen am Ende Sie als Schuldner. Jede Tätigkeit hat eine feste Gebühr im Kostenverzeichnis des Gerichtsvollzieherkostengesetzes. Dazu kommen ein Wegegeld nach Entfernung und eine Auslagenpauschale von einem Fünftel der Gebühren, mindestens ${H.eur(g(H).auslagen_min)} und höchstens ${H.eur(g(H).auslagen_max)}. Ein typischer erster Besuch umfasst die Zustellung, den Versuch einer gütlichen Einigung und die Abnahme der Vermögensauskunft. <x-ex>Für Jana kostet das bei ${H.num(15)} Kilometern Weg ${H.eur(jana(H).gesamt, 2)}.</x-ex> Kommt der Gerichtsvollzieher öfter, weil niemand öffnet oder weitere Gläubiger Aufträge geben, wiederholen sich die Kosten. Am günstigsten ist eine gütliche Erledigung beim ersten Besuch: Der Gerichtsvollzieher darf Ihnen eine Ratenzahlung bewilligen, wenn der Gläubiger das nicht ausgeschlossen hat. Solange Sie die Raten zahlen, ruht die Vollstreckung, und es entstehen keine neuen Kosten für Pfändung oder Eintrag.`,
    body: (H) => `<h2>Gerichtsvollzieher Kosten: die Gebühren</h2>
<p>Alle Gebühren stehen in der ${H.src('gvkostg', 'Anlage zum Gerichtsvollzieherkostengesetz')}. Sie sind feste Beträge, unabhängig von der Höhe der Schuld.</p>
${tabelle(H)}
<p>Wegegeld fällt je Auftrag einmal an, in Stufen nach Entfernung von ${H.eur(g(H).wegegeld[0][1], 2)} bis ${H.eur(g(H).wegegeld[g(H).wegegeld.length - 1][1], 2)}. Die Auslagenpauschale beträgt ${H.pct(g(H).auslagen_anteil, 0)} der Gebühren, mindestens ${H.eur(g(H).auslagen_min)}, höchstens ${H.eur(g(H).auslagen_max)}.</p>
<h2>Was der Gerichtsvollzieher darf</h2>
<ul><li>Ihre Wohnung betreten, um pfändbare Sachen zu suchen; gegen Ihren Willen nur mit richterlicher Durchsuchungsanordnung.</li>
<li>Bargeld und Wertgegenstände pfänden, nicht aber, was Sie für ein bescheidenes Leben und Ihre Arbeit brauchen.</li>
<li>Die ${H.a('vermoegensauskunft', 'Vermögensauskunft')} abnehmen (${H.src('zpo802c', '§ 802c ZPO')}).</li></ul>
<h2>Ratenplan beim Gerichtsvollzieher</h2>
<p>Nach ${H.src('zpo802b', '§ 802b ZPO')} soll der Gerichtsvollzieher auf eine gütliche Erledigung hinwirken. Er kann Ihnen eine Zahlungsfrist oder Raten bewilligen, wenn der Gläubiger das nicht ausgeschlossen hat; die Tilgung soll in der Regel binnen ${H.num(H.P.frist.zahlungsplan_monate)} Monaten abgeschlossen sein. Der Plan wird hinfällig, wenn Sie mit einer Rate mehr als ${H.num(H.P.frist.zahlungsplan_rueckstand_wochen)} Wochen in Rückstand geraten oder der Gläubiger widerspricht.</p>
<h2>Wer die Kosten trägt</h2>
<p>Der Gläubiger zahlt den Gerichtsvollzieher vor und verlangt die Kosten von Ihnen zurück. Sie werden Teil der Forderung, die vollstreckt wird.</p>`,
    faqs: (H) => [
      { q: 'Muss ich den Gerichtsvollzieher in die Wohnung lassen?', a: `Nein, nicht ohne richterliche Anordnung. Verweigern Sie den Zutritt, kann der Gläubiger eine Durchsuchungsanordnung beim Amtsgericht beantragen; das kostet weitere Gebühren und Zeit. Zur Abnahme der Vermögensauskunft müssen Sie dagegen erscheinen oder sie in der Wohnung abgeben, sonst droht ein Haftbefehl zur Erzwingung.` },
      { q: 'Was darf der Gerichtsvollzieher nicht pfänden?', a: `Dinge, die Sie für eine bescheidene Lebens- und Haushaltsführung brauchen, etwa Kleidung, Bett, Kühlschrank, Waschmaschine und einfache Möbel, sowie Gegenstände, die Sie für Ihre Arbeit benötigen. Was genau dazu gehört, entscheidet der Gerichtsvollzieher nach Ihren Lebensumständen. Teure Gegenstände können gegen ein einfaches Ersatzstück ausgetauscht werden.` },
      { q: 'Was passiert, wenn ich beim Termin nicht da bin?', a: `Dann ist der Auftrag nicht erledigt, und es fällt eine Gebühr für den nicht erledigten Auftrag an, dazu Wegegeld und Pauschale. Der Gerichtsvollzieher kommt wieder oder lädt Sie zur Vermögensauskunft. Melden Sie sich, wenn Sie einen Termin nicht wahrnehmen können, und schlagen Sie einen anderen vor.` },
      { q: 'Kann ich direkt beim Gerichtsvollzieher bezahlen?', a: `Ja. Der Gerichtsvollzieher darf Zahlungen annehmen und gibt Ihnen eine Quittung. Zahlen Sie die gesamte Forderung mit allen Kosten, ist der Auftrag erledigt. Teilzahlungen sind im Rahmen eines Ratenplans möglich. Bewahren Sie jede Quittung auf, bis die Sache vollständig abgeschlossen ist.` },
    ],
  },
  en: {
    slug: 'bailiff-costs',
    nav: 'Bailiff costs',
    card: 'What each bailiff visit costs you in Germany.',
    title: 'Gerichtsvollzieher costs 2026: what each bailiff visit costs',
    description: 'German bailiff costs (Gerichtsvollzieher): the calculator adds the fees, travel allowance and expenses for each task added to your debt. With a fee table.',
    h1: 'Bailiff: what does each visit cost you?',
    intro: 'Tick what the bailiff did and enter the distance. The calculator shows the costs added to your debt.',
    resume: (H) => `A German bailiff (<em>Gerichtsvollzieher</em>) acts on the creditor’s instructions, but in the end you as the debtor pay the costs. Every task has a fixed fee in the schedule to the Bailiffs’ Costs Act (GvKostG). On top come a travel allowance by distance and a flat-rate expense charge of one fifth of the fees, at least ${H.eur(g(H).auslagen_min)} and at most ${H.eur(g(H).auslagen_max)}. A typical first visit covers service, an attempt at an amicable settlement and taking the statement of assets. <x-ex>For Jana, with a ${H.num(15)} km trip, that comes to ${H.eur(jana(H).gesamt, 2)}.</x-ex> If the bailiff comes back because nobody opens the door or other creditors send instructions, the costs repeat. The cheapest outcome is an amicable settlement at the first visit: the bailiff may grant you instalments unless the creditor has ruled that out. While you keep paying, enforcement rests and no new costs for seizure or a register entry arise.`,
    body: (H) => `<h2>Bailiff costs: the fees</h2>
<p>All fees are in the ${H.src('gvkostg', 'annex to the Bailiffs’ Costs Act')}. They are fixed amounts, whatever the size of the debt.</p>
${tabelle(H)}
<p>The travel allowance is charged once per task, in steps by distance from ${H.eur(g(H).wegegeld[0][1], 2)} to ${H.eur(g(H).wegegeld[g(H).wegegeld.length - 1][1], 2)}. The expense charge is ${H.pct(g(H).auslagen_anteil, 0)} of the fees, at least ${H.eur(g(H).auslagen_min)} and at most ${H.eur(g(H).auslagen_max)}.</p>
<h2>What the bailiff may do</h2>
<ul><li>Enter your home to look for items to seize; against your will only with a judge’s search order.</li>
<li>Seize cash and valuables, but not what you need for a modest life and your work.</li>
<li>Take the ${H.a('vermoegensauskunft', 'statement of assets')} (${H.src('zpo802c', 's. 802c ZPO')}).</li></ul>
<h2>Payment plan with the bailiff</h2>
<p>Under ${H.src('zpo802b', 's. 802b ZPO')} the bailiff should work towards an amicable settlement. They can grant time to pay or instalments unless the creditor has excluded this; repayment should normally be complete within ${H.num(H.P.frist.zahlungsplan_monate)} months. The plan lapses if you fall more than ${H.num(H.P.frist.zahlungsplan_rueckstand_wochen)} weeks behind with an instalment or the creditor objects.</p>
<h2>Who bears the costs</h2>
<p>The creditor pays the bailiff in advance and recovers the costs from you. They become part of the debt being enforced.</p>`,
    faqs: (H) => [
      { q: 'Do I have to let the bailiff into my home?', a: `No, not without a court order. If you refuse entry, the creditor can apply to the local court for a search order; that costs more fees and time. You must, however, attend to give the statement of assets, or an arrest warrant to compel it may follow.` },
      { q: 'What may the bailiff not seize?', a: `Things you need for a modest life and household, such as clothing, a bed, fridge, washing machine and simple furniture, and items you need for your work. What exactly that covers is for the bailiff to decide in light of your circumstances. Expensive items can be swapped for a simple replacement.` },
      { q: 'What happens if I am not at home for the appointment?', a: `The task is then not completed, and a fee for an uncompleted task is charged, plus travel and expenses. The bailiff comes again or summons you to give the statement of assets. Get in touch if you cannot make an appointment, and suggest another date.` },
      { q: 'Can I pay the bailiff directly?', a: `Yes. The bailiff may accept payments and gives you a receipt. If you pay the whole claim with all costs, the task is completed. Part payments are possible under a payment plan. Keep every receipt until the matter is completely closed.` },
    ],
  },
});
