import { defineGuide, type Helpers } from '../lib/guide-types';

const ex = (H: Helpers) => H.P.exemple.valeurs;
const jana = (H: Helpers) => H.M.haushalt(ex(H).netto, ex(H).fixkosten, ex(H).raten, ex(H).gesamtschulden);

export default defineGuide({
  id: 'schuldnerberatung',
  group: 'auswege',
  order: 110,
  mini: 'haushalt',
  miniHref: 'schuldenerlass',
  tool: 'mini',
  related: ['schuldenerlass', 'privatinsolvenz', 'inkasso', 'privatinsolvenz-beantragen'],
  sources: ['inso305', 'zpo850c', 'pfbek2026'],
  de: {
    slug: 'schuldnerberatung',
    nav: 'Reicht mein Geld?',
    card: 'Reicht Ihr Geld für die Raten, und wann hilft eine Beratung?',
    title: 'Schuldnerberatung 2026: Bin ich überschuldet? Rechner',
    description: 'Schuldnerberatung: Der Rechner zeigt, ob Ihr Einkommen die Raten trägt und wie lange die Rückzahlung dauert. Dazu: wo Sie kostenlose Beratung finden können.',
    h1: 'Schuldnerberatung: Reicht Ihr Geld für die Raten?',
    intro: 'Geben Sie Einnahmen, feste Kosten, Raten und Schulden ein. Der Rechner zeigt, was frei bleibt, ob die Raten tragbar sind und wie lange die Rückzahlung dauert.',
    resume: (H) => `Überschuldet ist, wer seine Raten und laufenden Rechnungen auf Dauer nicht mehr aus dem Einkommen bezahlen kann, auch wenn er auf alles Entbehrliche verzichtet. Die erste Rechnung ist einfach: Einnahmen minus feste Kosten für Miete, Energie, Versicherungen und Essen ergibt den Betrag, der für Schulden zur Verfügung steht. Liegt er unter den verlangten Raten, wächst der Schuldenberg mit jedem Monat weiter, weil Zinsen, Mahngebühren und Inkassokosten dazukommen. <x-ex>Jana hat ${H.eur(ex(H).netto)} Einnahmen und ${H.eur(ex(H).fixkosten)} feste Kosten; frei bleiben ${H.eur(jana(H).frei)}, die ${H.eur(ex(H).raten)} Raten sind gerade noch tragbar. Mit dem ganzen freien Betrag wäre sie in etwa ${H.num(jana(H).monate)} Monaten schuldenfrei, ohne Zinsen gerechnet.</x-ex> Bleibt nichts übrig, hilft eine anerkannte Schuldnerberatung: Sie ist bei Verbraucherzentralen, Wohlfahrtsverbänden und Kommunen kostenlos, verhandelt mit allen Gläubigern und stellt die Bescheinigung aus, die für eine Privatinsolvenz nötig ist.`,
    body: (H) => `<h2>Schuldnerberatung: was sie leistet</h2>
<p>Eine anerkannte Schuldnerberatung ordnet zuerst Ihre Unterlagen, prüft jede Forderung auf Höhe, Kosten und Verjährung und sichert das Existenzminimum, etwa mit einem Pfändungsschutzkonto. Dann macht sie einen Plan für alle Gläubiger. Scheitert die außergerichtliche Einigung, bescheinigt sie das nach ${H.src('inso305', '§ 305 Abs. 1 Nr. 1 InsO')}: Ohne diese Bescheinigung gibt es keine Verbraucherinsolvenz.</p>
<h2>Wo Sie kostenlose Hilfe finden</h2>
<ul><li>Schuldnerberatungsstellen der Wohlfahrtsverbände (Caritas, Diakonie, Arbeiterwohlfahrt, Deutsches Rotes Kreuz).</li>
<li>Verbraucherzentralen, je nach Land kostenlos oder gegen eine kleine Gebühr.</li>
<li>Die Schuldnerberatung Ihrer Stadt oder Ihres Landkreises, vorrangig für Menschen mit Sozialleistungen oder geringem Einkommen.</li></ul>
<p>Wartezeiten von einigen Wochen sind üblich. Bei einer drohenden Frist, etwa einem ${H.a('mahnbescheid', 'Mahnbescheid')}, sagen Sie das beim ersten Anruf: Viele Stellen haben eine Notfallsprechstunde.</p>
<h2>Vorsicht vor bezahlten Schuldenregulierern</h2>
<p>Firmen, die gegen Vorkasse oder Monatsraten eine „Schuldenregulierung“ anbieten, sind keine anerkannten Stellen. Oft fließt Ihr Geld erst in deren Gebühren. Eine Bescheinigung für die Insolvenz dürfen nur anerkannte Stellen, Rechtsanwälte, Notare und Steuerberater ausstellen. Wer Ihnen einen Kredit trotz Schufa verspricht, verlangt meist Gebühren im Voraus.</p>
<h2>Was der Rechner nicht weiß</h2>
<p>Er rechnet ohne Zinsen und ohne Pfändung. Was ein Gläubiger Ihnen bei Lohnpfändung höchstens nehmen darf, richtet sich nach der Pfändungstabelle (${H.src('zpo850c', '§ 850c ZPO')}, ${H.src('pfbek2026', 'Bekanntmachung 2026')}). Reicht das Geld nicht, rechnen Sie als Nächstes einen ${H.a('schuldenerlass', 'Vergleich mit allen Gläubigern')} oder sehen Sie, was in der ${H.a('privatinsolvenz', 'Privatinsolvenz')} bliebe.</p>`,
    faqs: (H) => [
      { q: 'Was kostet eine Schuldnerberatung?', a: `Bei Wohlfahrtsverbänden und kommunalen Stellen nichts. Manche Verbraucherzentralen verlangen eine geringe Gebühr, oft mit Ermäßigung bei kleinem Einkommen. Eine Bescheinigung für die Privatinsolvenz bei einem Anwalt kostet Geld, kann aber über Beratungshilfe vom Amtsgericht bezahlt werden, wenn Ihr Einkommen niedrig ist.` },
      { q: 'Wie lange muss ich auf einen Termin warten?', a: `Das hängt von der Stadt ab, oft einige Wochen bis wenige Monate. Wer eine laufende Frist hat, etwa einen Mahnbescheid oder eine Räumungsklage, bekommt bei vielen Stellen schneller einen Termin. Nutzen Sie die Wartezeit, um alle Briefe nach Gläubigern sortiert zu sammeln.` },
      { q: 'Muss ich der Schuldnerberatung alles offenlegen?', a: `Ja. Ein Plan funktioniert nur, wenn alle Schulden, Einnahmen und Verträge auf dem Tisch liegen. Die Beraterinnen und Berater sind zur Verschwiegenheit verpflichtet und geben nichts an Gläubiger weiter, was Sie nicht wollen. Vergessene Gläubiger gefährden später auch eine Insolvenz.` },
      { q: 'Hilft die Schuldnerberatung auch, wenn ich nur eine Rechnung nicht zahlen kann?', a: `Ja, aber oft reicht dann ein eigener Schritt: die Forderung prüfen, die Inkassokosten mit dem gesetzlichen Höchstbetrag vergleichen und dem Gläubiger Raten anbieten, die Sie wirklich zahlen können. Bieten Sie lieber eine kleine Rate, die Sie halten, als eine große, die nach zwei Monaten platzt.` },
    ],
  },
  en: {
    slug: 'debt-advice',
    nav: 'Is my money enough?',
    card: 'Does your money cover the repayments, and when does advice help?',
    title: 'Debt advice 2026: free help and a budget check in Germany',
    description: 'Debt advice in Germany (Schuldnerberatung): the calculator shows whether your income covers your repayments and how long it takes, and where to get free help.',
    h1: 'Debt advice: does your money cover the repayments?',
    intro: 'In the debt advice calculator, enter your income, fixed costs, repayments and debts. The calculator shows what is left, whether the repayments are affordable and how long repaying takes.',
    resume: (H) => `You are over-indebted when, in the long run, your income no longer covers your repayments and running bills, even after cutting everything you can do without. The first sum is simple: income minus fixed costs for rent, energy, insurance and food gives the amount available for debts. If that is less than the repayments being asked for, the debt grows every month as interest, reminder fees and collection charges are added. <x-ex>Jana has ${H.eur(ex(H).netto)} of income and ${H.eur(ex(H).fixkosten)} of fixed costs; ${H.eur(jana(H).frei)} is left, so her ${H.eur(ex(H).raten)} of repayments are just affordable. Paying everything left over, she would be debt-free in about ${H.num(jana(H).monate)} months, before interest.</x-ex> If nothing is left, an approved debt-advice service (<em>Schuldnerberatung</em>) helps: it is free at consumer advice centres, charities and local councils, negotiates with every creditor and issues the certificate needed for personal insolvency.`,
    body: (H) => `<h2>Debt advice: what it does</h2>
<p>An approved debt-advice service first sorts your papers, checks each claim for amount, fees and limitation, and protects your minimum income, for example with a garnishment-protected account. It then draws up a plan for all creditors. If the out-of-court settlement fails, it certifies this under ${H.src('inso305', 's. 305(1) no. 1 of the Insolvency Code (InsO)')}: without that certificate there is no consumer insolvency.</p>
<h2>Where to find free help</h2>
<ul><li>Debt-advice centres run by charities (Caritas, Diakonie, Arbeiterwohlfahrt, German Red Cross).</li>
<li>Consumer advice centres (<em>Verbraucherzentralen</em>), free or for a small fee depending on the state.</li>
<li>Your city or district debt-advice service, mainly for people on benefits or low income.</li></ul>
<p>Waits of a few weeks are normal. If a deadline is running, such as a ${H.a('mahnbescheid', 'court payment order')}, say so on the first call: many services have an emergency slot.</p>
<h2>Beware of paid “debt regulators”</h2>
<p>Firms offering “debt regulation” for an upfront fee or monthly payments are not approved services. Your money often goes to their fees first. Only approved services, lawyers, notaries and tax advisers may issue the certificate for insolvency. Anyone promising a loan despite Schufa usually wants fees in advance.</p>
<h2>What the calculator does not know</h2>
<p>It works without interest or garnishment. The most a creditor may take from your wages follows the garnishment table (${H.src('zpo850c', 's. 850c ZPO')}, ${H.src('pfbek2026', '2026 notice')}). If the money is not enough, work out a ${H.a('schuldenerlass', 'settlement with all creditors')} next, or see what you would keep in ${H.a('privatinsolvenz', 'personal insolvency')}.</p>`,
    faqs: (H) => [
      { q: 'How much does debt advice cost?', a: `Nothing at charities and municipal services. Some consumer advice centres charge a small fee, often reduced for low incomes. A certificate for insolvency from a lawyer costs money, but can be paid through legal-advice aid from the local court if your income is low.` },
      { q: 'How long is the wait for an appointment?', a: `It depends on the city: often a few weeks to a few months. If a deadline is running, such as a payment order or an eviction claim, many services see you sooner. Use the wait to collect every letter, sorted by creditor, so the first meeting is productive.` },
      { q: 'Do I have to disclose everything to the adviser?', a: `Yes. A plan only works if all debts, income and contracts are on the table. Advisers are bound by confidentiality and pass nothing to creditors without your consent. A forgotten creditor can also cause problems later in an insolvency procedure.` },
      { q: 'Does debt advice help if I just cannot pay one bill?', a: `Yes, but often one step of your own is enough: check the claim, compare the collection fees with the legal maximum and offer the creditor instalments you can really pay. A small instalment you keep up is better than a large one that fails after two months.` },
    ],
  },
});
