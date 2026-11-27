import { defineGuide, type Helpers } from '../lib/guide-types';

const ex = (H: Helpers) => H.P.exemple.valeurs;
const jana = (H: Helpers) => H.M.mahnKosten(ex(H).forderung, true, true, false);
const tabelle = (H: Helpers) => {
  const de = H.lang === 'de';
  const werte = [ex(H).forderung, H.P.rvg.stufen[0][0], H.P.rvg.stufen[1][0] / 2, H.P.rvg.stufen[1][0]];
  return H.table(
    de ? ['Forderung', 'Gericht', 'Anwalt: Antrag', 'Anwalt: Vollstreckungsbescheid', 'Zusammen mit Pauschale'] : ['Claim', 'Court', 'Lawyer: application', 'Lawyer: enforcement order', 'Total with expenses'],
    werte.map((w) => { const m = H.M.mahnKosten(w, true, true, false); return [H.eur(w), H.eur(m.gericht, 2), H.eur(m.antrag, 2), H.eur(m.vb, 2), H.eur(m.gesamt, 2)]; }),
    de ? 'Kosten des Mahnverfahrens ohne Umsatzsteuer, wenn der Gläubiger einen Anwalt beauftragt und Sie nicht widersprechen' : 'Costs of the payment-order procedure without VAT, where the creditor uses a lawyer and you do not object',
    ['l', 'r', 'r', 'r', 'r'],
  );
};

export default defineGuide({
  id: 'mahnbescheid-kosten',
  group: 'gericht',
  order: 50,
  mini: 'mahnkosten',
  miniHref: 'mahnbescheid',
  tool: 'mini',
  related: ['mahnbescheid', 'vollstreckungsbescheid', 'inkasso', 'verzugszinsen'],
  sources: ['gkgkv', 'gkg34', 'rvgvv', 'rvg13', 'rvgtab', 'rdg13e', 'rdg13f'],
  de: {
    slug: 'mahnbescheid-kosten',
    nav: 'Kosten Mahnbescheid',
    card: 'Was der Mahnbescheid kostet, wenn Sie nicht widersprechen.',
    title: 'Mahnbescheid Kosten 2026: Gericht, Anwalt und Inkasso',
    description: 'Mahnbescheid Kosten: Der Rechner zeigt Gerichtsgebühr, Anwaltsgebühren und Auslagen für Ihre Forderung, die auf Sie zukommen. Mit Tabelle für typische Beträge.',
    h1: 'Mahnbescheid: Welche Kosten kommen auf Sie zu?',
    intro: 'Geben Sie die Hauptforderung ein und ob ein Anwalt oder Inkasso den Antrag gestellt hat. Der Rechner zeigt die Kosten, die auf Sie zukommen.',
    resume: (H) => `Ein Mahnbescheid kostet Gebühren, und wer die Forderung schuldet, trägt sie am Ende. Das Gericht verlangt eine halbe Gebühr nach dem Gerichtskostengesetz, mindestens ${H.eur(H.P.mahn.gericht_min)}. Hat der Gläubiger einen Anwalt beauftragt, kommen dessen Gebühren hinzu: eine volle Gebühr für den Antrag und eine halbe für den Vollstreckungsbescheid, plus eine Auslagenpauschale von einem Fünftel, höchstens ${H.eur(H.P.inkasso.pauschale_max)}. Maßgeblich ist jeweils die Hauptforderung, ohne Zinsen und vorgerichtliche Kosten. <x-ex>Für Janas Handyrechnung über ${H.eur(ex(H).forderung)} sind das ${H.eur(jana(H).gericht, 2)} Gericht und ${H.eur(jana(H).anwalt, 2)} Anwalt, zusammen ${H.eur(jana(H).gesamt, 2)}, wenn es bis zum Vollstreckungsbescheid kommt.</x-ex> Ein Inkassobüro darf im Mahnverfahren nicht mehr berechnen als ein Anwalt. Umsatzsteuer kommt nur dazu, wenn der Gläubiger sie nicht als Vorsteuer abziehen kann, also meist nur bei Privatpersonen. Wer früh zahlt, spart die halbe Gebühr für den Vollstreckungsbescheid.`,
    body: (H) => `<h2>Mahnbescheid Kosten: die Posten</h2>
<p>Die Gerichtsgebühr steht in Nummer ${'1100'} des ${H.src('gkgkv', 'Kostenverzeichnisses zum GKG')}: ein Satz von ${H.num(H.P.mahn.gericht_satz, 1)}, mindestens ${H.eur(H.P.mahn.gericht_min)}, berechnet nach der ${H.src('gkg34', 'Tabelle des § 34 GKG')}. Die Anwaltsgebühren folgen dem ${H.src('rvgvv', 'Vergütungsverzeichnis des RVG')}: ${H.num(H.P.mahn.anwalt_antrag, 1)} für den Antrag, ${H.num(H.P.mahn.anwalt_vb, 1)} für den Vollstreckungsbescheid, jeweils aus der ${H.src('rvgtab', 'Gebührentabelle')} nach ${H.src('rvg13', '§ 13 RVG')}.</p>
${tabelle(H)}
<h2>Was zusätzlich im Mahnbescheid steht</h2>
<p>Neben den Kosten des Verfahrens führt der Mahnbescheid die Hauptforderung, die Zinsen bis zum Antrag und die vorgerichtlichen Kosten auf, etwa ${H.a('inkasso', 'Inkassokosten')}. Diese Posten prüfen Sie getrennt: Zu hohe Inkassokosten oder ${H.a('verzugszinsen', 'Zinsen')} können Sie mit einem Teilwiderspruch angreifen.</p>
<h2>Inkasso statt Anwalt</h2>
<p>Inkassodienstleister dürfen Gläubiger im Mahnverfahren vertreten. Nach ${H.src('rdg13e', '§ 13e Abs. 1 RDG')} kann der Gläubiger ihre Kosten nur bis zur Höhe der Vergütung ersetzt verlangen, die einem Rechtsanwalt für diese Tätigkeit zustünde; einen festen Höchstbetrag nennt das Gesetz nicht mehr. Der Rechner setzt deshalb die Anwaltsgebühren als Obergrenze an. Hat ein Inkasso den Mahnbescheid beantragt und verlangt mehr, widersprechen Sie diesem Teil. Hat der Gläubiger erst ein Inkasso und dann einen Anwalt beauftragt, sind die Kosten nach ${H.src('rdg13f', '§ 13f RDG')} zusammen nur so hoch erstattungsfähig, als hätte er nur einen Anwalt beauftragt.</p>
<h2>Wenn Sie widersprechen</h2>
<p>Dann entscheidet ein Gericht im normalen Verfahren, und wer verliert, trägt alle Kosten beider Seiten. Die Gebühren steigen dort deutlich. Widersprechen Sie deshalb nur, wenn Sie gute Gründe haben. Die Frist berechnet der ${H.a('mahnbescheid', 'Widerspruchsrechner')}.</p>`,
    faqs: (H) => [
      { q: 'Wer zahlt die Kosten des Mahnbescheids?', a: `Zunächst der Gläubiger, der den Antrag stellt. Schulden Sie die Forderung, holt er sich die Kosten von Ihnen zurück: Sie stehen im Mahnbescheid und später im Vollstreckungsbescheid. Bekommt der Gläubiger nach Ihrem Widerspruch vor Gericht nicht recht, trägt er sie selbst, und auch Ihre Kosten.` },
      { q: 'Kommen die Kosten noch dazu, wenn ich sofort zahle?', a: `Die Gerichtsgebühr und die Anwaltsgebühr für den Antrag sind mit dem Antrag entstanden und bleiben geschuldet. Zahlen Sie vor dem Vollstreckungsbescheid alles, sparen Sie dessen halbe Gebühr und die Kosten jeder weiteren Vollstreckung durch den Gerichtsvollzieher. Je früher Sie zahlen, desto billiger wird es.` },
      { q: 'Warum ist die Gerichtsgebühr bei kleinen Forderungen so hoch?', a: `Weil es einen Mindestbetrag gibt. Bei kleinen Forderungen wäre die halbe Gebühr nach der Tabelle niedriger, das Gericht verlangt aber mindestens ${H.eur(H.P.mahn.gericht_min)}. Gemessen an einer kleinen Rechnung wirkt das viel, ist aber gesetzlich festgelegt und mit dem Gericht nicht verhandelbar. Zahlen müssen Sie sie nur, wenn Sie die Forderung schulden.` },
      { q: 'Darf zusätzlich zur Anwaltsgebühr eine Inkassogebühr verlangt werden?', a: `Nicht doppelt für dieselbe Tätigkeit. Die vorgerichtlichen Inkassokosten sind eine Sache, die Gebühren für das Mahnverfahren eine andere. War derselbe Anwalt schon außergerichtlich tätig, wird seine Geschäftsgebühr zur Hälfte, höchstens mit einem Satz von 0,75, auf die Gebühr für den Antrag angerechnet. Prüfen Sie, ob das berücksichtigt ist.` },
    ],
  },
  en: {
    slug: 'payment-order-costs',
    nav: 'Payment-order costs',
    card: 'What a court payment order costs you if you do not object.',
    title: 'Mahnbescheid costs 2026: court, lawyer and collector fees',
    description: 'Costs of a German court payment order (Mahnbescheid): the calculator shows the court fee, lawyer fees and expenses you face for your claim, with a table.',
    h1: 'Payment order: which costs will you face?',
    intro: 'Enter the principal and whether a lawyer or collector made the application. The calculator shows the costs that will land on you.',
    resume: (H) => `A court payment order (<em>Mahnbescheid</em>) costs fees, and whoever owes the claim ends up paying them. The court charges half a fee under the Court Fees Act, at least ${H.eur(H.P.mahn.gericht_min)}. If the creditor used a lawyer, the lawyer’s fees come on top: a full fee for the application and half a fee for the enforcement order, plus expenses of one fifth, at most ${H.eur(H.P.inkasso.pauschale_max)}. Each is based on the principal, without interest or pre-court costs. <x-ex>For Jana’s ${H.eur(ex(H).forderung)} phone bill that is ${H.eur(jana(H).gericht, 2)} for the court and ${H.eur(jana(H).anwalt, 2)} for the lawyer, ${H.eur(jana(H).gesamt, 2)} in all if it goes as far as an enforcement order.</x-ex> A debt collector may not charge more than a lawyer in these proceedings. VAT only comes on top when the creditor cannot reclaim it, so usually only for private individuals. Paying early saves the half fee for the enforcement order.`,
    body: (H) => `<h2>Payment-order costs: the items</h2>
<p>The court fee is item ${'1100'} of the ${H.src('gkgkv', 'Court Fees Act schedule')}: a rate of ${H.num(H.P.mahn.gericht_satz, 1)}, at least ${H.eur(H.P.mahn.gericht_min)}, from the ${H.src('gkg34', 's. 34 GKG table')}. Lawyer fees follow the ${H.src('rvgvv', 'RVG fee schedule')}: ${H.num(H.P.mahn.anwalt_antrag, 1)} for the application and ${H.num(H.P.mahn.anwalt_vb, 1)} for the enforcement order, each from the ${H.src('rvgtab', 'fee table')} under ${H.src('rvg13', 's. 13 RVG')}.</p>
${tabelle(H)}
<h2>What else the order lists</h2>
<p>Besides the procedure costs, the order lists the principal, interest up to the application and pre-court costs such as ${H.a('inkasso', 'collection fees')}. Check those separately: excessive collection fees or ${H.a('verzugszinsen', 'interest')} can be challenged with a partial objection.</p>
<h2>Collector instead of lawyer</h2>
<p>Debt collectors may represent creditors in payment-order proceedings. Under ${H.src('rdg13e', 's. 13e(1) RDG')} the creditor can recover their costs only up to what a lawyer would be paid for the same work; the statute no longer names a fixed cap. The calculator therefore uses lawyer fees as the ceiling. If a collector filed the order and asks for more, object to that part. If the creditor first used a collector and then a lawyer, under ${H.src('rdg13f', 's. 13f RDG')} the combined costs are recoverable only as if it had used a lawyer alone.</p>
<h2>If you object</h2>
<p>A court then decides in ordinary proceedings, and the loser bears both sides’ costs. Fees there rise considerably. So object only with good reasons. The ${H.a('mahnbescheid', 'objection calculator')} gives the deadline.</p>`,
    faqs: (H) => [
      { q: 'Who pays the cost of the payment order?', a: `At first the creditor who applies. If you owe the claim, it recovers the costs from you: they appear in the payment order and later in the enforcement order. If the creditor loses after your objection, it bears them itself.` },
      { q: 'Are the costs still added if I pay at once?', a: `The court fee and the lawyer’s fee for the application arose with the application and remain owed. If you pay everything before the enforcement order, you save its half fee and the cost of any further enforcement. The sooner you pay, the cheaper it is.` },
      { q: 'Why is the court fee so high for small claims?', a: `Because there is a minimum. For small claims half a fee from the table would be lower, but the court charges at least ${H.eur(H.P.mahn.gericht_min)}. Next to a small bill that seems a lot, but it is fixed by law and cannot be negotiated.` },
      { q: 'Can a collection fee be charged on top of the lawyer’s fee?', a: `Not twice for the same work. Pre-court collection fees are one thing, the fees for the court procedure another. If the same lawyer already acted out of court, half of that business fee, at a rate of no more than 0.75, is credited against the application fee. Check that this has been taken into account.` },
    ],
  },
});
