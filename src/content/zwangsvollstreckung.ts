import { defineGuide, type Helpers } from '../lib/guide-types';

const ex = (H: Helpers) => H.P.exemple.valeurs;
const jana = (H: Helpers) => H.M.titelVerjaehrung(ex(H).rechtskraft, null, H.today);
const wege = (H: Helpers) => {
  const de = H.lang === 'de';
  const rows = de
    ? [['Sachpfändung', 'Gerichtsvollzieher', 'Bargeld, Wertgegenstände; nicht der bescheidene Hausrat'], ['Vermögensauskunft', 'Gerichtsvollzieher', 'Offenlegung aller Einnahmen und Werte'], ['Lohnpfändung', 'Vollstreckungsgericht', `nur über dem Freibetrag, ab ${H.eur(H.M.freibetrag(0), 2)} im Monat`], ['Kontopfändung', 'Vollstreckungsgericht', 'Pfändungsschutzkonto schützt den Grundfreibetrag']]
    : [['Seizure of property', 'Bailiff', 'Cash, valuables; not modest household goods'], ['Statement of assets', 'Bailiff', 'Disclosure of all income and assets'], ['Wage garnishment', 'Enforcement court', `only above the exempt amount, from ${H.eur(H.M.freibetrag(0), 2)} a month`], ['Account garnishment', 'Enforcement court', 'A protected account shields the basic exempt amount']];
  return H.table(de ? ['Maßnahme', 'Durch', 'Was sie erfasst'] : ['Measure', 'By', 'What it covers'], rows, de ? 'Die üblichen Wege der Zwangsvollstreckung wegen Geldforderungen' : 'The usual ways of enforcing a money claim', ['l', 'l', 'l']);
};

export default defineGuide({
  id: 'zwangsvollstreckung',
  group: 'vollstreckung',
  order: 80,
  mini: 'titel',
  miniHref: 'gerichtsvollzieher',
  tool: 'mini',
  related: ['gerichtsvollzieher', 'vermoegensauskunft', 'vollstreckungsbescheid', 'verjaehrung-rechnung'],
  sources: ['bgb197', 'bgb199', 'bgb212', 'bgb214', 'zpo850c', 'zpo850k', 'pfbek2026'],
  de: {
    slug: 'zwangsvollstreckung',
    nav: 'Titel: wie lange?',
    card: 'Wie lange aus einem Titel vollstreckt werden darf, und welche Zinsen verjährt sind.',
    title: 'Zwangsvollstreckung 2026: Wie lange gilt ein Titel?',
    description: 'Zwangsvollstreckung aus einem Titel: Der Rechner nennt das Ende der dreißig Jahre und die verjährten Zinsjahre, mit Neubeginn durch jede Vollstreckung.',
    h1: 'Zwangsvollstreckung: Wie lange darf der Gläubiger vollstrecken?',
    intro: 'Für die Zwangsvollstreckung geben Sie ein, seit wann der Titel rechtskräftig ist und ob schon vollstreckt wurde. Der Rechner nennt das Ende der Frist und die verjährten Zinsjahre.',
    resume: (H) => `Ein Titel, also ein Urteil, ein rechtskräftiger Vollstreckungsbescheid oder ein vollstreckbarer Vergleich, erlaubt dem Gläubiger die Zwangsvollstreckung. Der festgestellte Anspruch verjährt erst nach ${H.num(H.P.verjaehrung.titel_jahre)} Jahren ab Rechtskraft. Jede Vollstreckungshandlung, etwa ein Auftrag an den Gerichtsvollzieher oder ein Antrag auf Pfändung, lässt diese Frist neu beginnen. Deshalb können alte Titel jahrzehntelang wiederkommen. Anders die Zinsen: Zinsen, die erst nach dem Titel fällig werden, verjähren in ${H.num(H.P.verjaehrung.regel_jahre)} Jahren ab dem Ende des Jahres, in dem sie fällig wurden. <x-ex>Janas Vollstreckungsbescheid ist seit ${H.date(ex(H).rechtskraft)} rechtskräftig; ohne weitere Vollstreckung wäre er bis ${H.date(jana(H).ende)} durchsetzbar.</x-ex> Verjährung prüft das Gericht nicht von selbst. Verlangt ein Gläubiger aus einem alten Titel Zinsen für viele Jahre, müssen Sie die Einrede der Verjährung erheben, für jedes verjährte Zinsjahr. Auch gegen eine Vollstreckung aus einem verjährten Titel müssen Sie aktiv vorgehen, mit einer Vollstreckungsabwehrklage.`,
    body: (H) => `<h2>Zwangsvollstreckung: die dreißig Jahre</h2>
<p>Nach ${H.src('bgb197', '§ 197 Abs. 1 Nr. 3 und 4 BGB')} verjähren rechtskräftig festgestellte Ansprüche, dazu gehört der rechtskräftige Vollstreckungsbescheid, und Ansprüche aus vollstreckbaren Vergleichen oder Urkunden in ${H.num(H.P.verjaehrung.titel_jahre)} Jahren. Die Frist beginnt mit der Rechtskraft. Eine beantragte oder vorgenommene Vollstreckungshandlung lässt sie nach ${H.src('bgb212', '§ 212 Abs. 1 Nr. 2 BGB')} neu beginnen.</p>
<h2>Zinsen aus dem Titel</h2>
<p>Für regelmäßig wiederkehrende Leistungen, die erst künftig fällig werden, wie die laufenden Zinsen, gilt nach ${H.src('bgb197', '§ 197 Abs. 2 BGB')} die regelmäßige Frist von drei Jahren, beginnend mit dem Schluss des Jahres (${H.src('bgb199', '§ 199 BGB')}). Am ${H.date(H.today)} sind Zinsjahre bis einschließlich ${String(jana(H).zinsenVerjaehrtBis)} verjährt, soweit die Verjährung nicht neu begonnen hat oder gehemmt war. Sie wirkt nur, wenn Sie sie einwenden (${H.src('bgb214', '§ 214 BGB')}).</p>
<h2>Die Wege der Vollstreckung</h2>
${wege(H)}
<p>Was bei Lohn- und Kontopfändung frei bleibt, steht in ${H.src('zpo850c', '§ 850c ZPO')} und der ${H.src('pfbek2026', 'Pfändungsfreigrenzenbekanntmachung 2026')}; ein ${H.src('zpo850k', 'Pfändungsschutzkonto')} schützt das Guthaben bis zum Grundfreibetrag. Die Werte ab 1. Juli 2027 sind noch nicht veröffentlicht.</p>
<h2>Was Sie tun können</h2>
<p>Lassen Sie sich vom Gläubiger eine Forderungsaufstellung geben und prüfen Sie Zinsen und Kosten. Bieten Sie Raten an, über den ${H.a('gerichtsvollzieher', 'Gerichtsvollzieher')} oder direkt. Bei vielen alten Titeln hilft eine Schuldnerberatung, auch mit Blick auf eine Privatinsolvenz.</p>`,
    faqs: (H) => [
      { q: 'Verjährt ein Titel jemals?', a: `Ja, nach dreißig Jahren ab Rechtskraft, wenn in dieser Zeit keine Vollstreckungshandlung stattgefunden hat. In der Praxis lassen Gläubiger alle paar Jahre einen Auftrag an den Gerichtsvollzieher erteilen, um die Frist neu beginnen zu lassen. Ein Titel kann deshalb sehr lange durchsetzbar bleiben, solange der Gläubiger aktiv ist.` },
      { q: 'Kann der Gläubiger Zinsen für zwanzig Jahre verlangen?', a: `Nur, wenn Sie die Verjährung nicht einwenden. Laufende Zinsen aus einem Titel verjähren nach drei Jahren zum Jahresende. Ein Vollstreckungsauftrag lässt auch die Verjährung der bereits fälligen Zinsen neu beginnen, daher lohnt sich eine genaue Prüfung der Forderungsaufstellung mit allen Daten der Vollstreckungsversuche.` },
      { q: 'Was ist eine Vollstreckungsabwehrklage?', a: `Mit ihr wehren Sie sich gegen die Vollstreckung aus einem Titel, wenn der Anspruch nach dem Titel erloschen ist, etwa weil Sie bezahlt haben oder er verjährt ist. Sie wird beim Prozessgericht erhoben. Bei kleinen Beträgen reicht oft ein Schreiben an den Gläubiger mit der Einrede, bevor Sie klagen.` },
      { q: 'Was passiert mit dem Titel bei einer Privatinsolvenz?', a: `Während des Insolvenzverfahrens darf kein einzelner Gläubiger vollstrecken. Mit der Restschuldbefreiung wird auch die titulierte Forderung nicht mehr durchsetzbar, außer sie gehört zu den ausgenommenen Forderungen, etwa einer Geldstrafe. Der Gläubiger muss seine Forderung im Verfahren anmelden, um an der Verteilung teilzunehmen.` },
    ],
  },
  en: {
    slug: 'enforcement-time-limit',
    nav: 'Judgment time limit',
    card: 'How long a judgment can be enforced, and which interest is time-barred.',
    title: 'Enforcement 2026: how long can a German title be enforced?',
    description: 'Enforcement of a German court title (Zwangsvollstreckung): the calculator gives the end of the thirty years and the interest years already time-barred.',
    h1: 'Enforcement: how long may the creditor enforce?',
    intro: 'In the enforcement calculator, enter since when the title has been final and whether it has been enforced. The calculator gives the end of the period and the time-barred interest years.',
    resume: (H) => `A title, meaning a judgment, a final enforcement order or an enforceable settlement, allows the creditor to enforce (<em>Zwangsvollstreckung</em>). The established claim is only time-barred ${H.num(H.P.verjaehrung.titel_jahre)} years after it became final. Every enforcement step, such as instructing the bailiff or applying for garnishment, restarts that period. That is why old titles can come back for decades. Interest is different: interest falling due after the title becomes time-barred ${H.num(H.P.verjaehrung.regel_jahre)} years from the end of the year in which it fell due. <x-ex>Jana’s enforcement order has been final since ${H.date(ex(H).rechtskraft)}; with no further enforcement it would be enforceable until ${H.date(jana(H).ende)}.</x-ex> The court does not check limitation by itself. If a creditor claims many years of interest under an old title, you must plead limitation for each time-barred year. Against enforcement under a time-barred title you must also act, with an action opposing enforcement.`,
    body: (H) => `<h2>Enforcement: the thirty years</h2>
<p>Under ${H.src('bgb197', 's. 197(1) nos. 3 and 4 BGB')} claims established by a final decision, which includes a final enforcement order, and claims under enforceable settlements or deeds become time-barred after ${H.num(H.P.verjaehrung.titel_jahre)} years, starting when the title becomes final. An enforcement step applied for or carried out restarts the period under ${H.src('bgb212', 's. 212(1) no. 2 BGB')}.</p>
<h2>Interest under the title</h2>
<p>For recurring payments falling due in future, such as running interest, ${H.src('bgb197', 's. 197(2) BGB')} applies the standard three years, from the end of the year (${H.src('bgb199', 's. 199 BGB')}). As of ${H.date(H.today)}, interest years up to and including ${String(jana(H).zinsenVerjaehrtBis)} are time-barred unless limitation restarted or was suspended. It only applies if you plead it (${H.src('bgb214', 's. 214 BGB')}).</p>
<h2>The ways of enforcement</h2>
${wege(H)}
<p>What stays free under wage and account garnishment is set by ${H.src('zpo850c', 's. 850c ZPO')} and the ${H.src('pfbek2026', '2026 garnishment notice')}; a ${H.src('zpo850k', 'protected account')} shields the balance up to the basic exempt amount. The values from 1 July 2027 are not yet published.</p>
<h2>What you can do</h2>
<p>Ask the creditor for a statement of the claim and check interest and costs. Offer instalments, through the ${H.a('gerichtsvollzieher', 'bailiff')} or directly. With many old titles, debt advice helps, including with a view to personal insolvency.</p>`,
    faqs: (H) => [
      { q: 'Does a title ever expire?', a: `Yes, thirty years after becoming final, if no enforcement step took place in that time. In practice creditors instruct the bailiff every few years to restart the period. So a title can stay enforceable for a very long time while the creditor stays active.` },
      { q: 'Can the creditor claim twenty years of interest?', a: `Only if you do not plead limitation. Running interest under a title becomes time-barred after three years at year end. An enforcement instruction also restarts limitation for interest already due, so it pays to check the statement of the claim carefully, with the dates of every enforcement attempt.` },
      { q: 'What is an action opposing enforcement?', a: `It lets you resist enforcement under a title when the claim has lapsed since the title, for example because you paid or it is time-barred. It is brought before the trial court. For small amounts, a letter to the creditor pleading the defence is often enough before you sue.` },
      { q: 'What happens to the title in personal insolvency?', a: `During insolvency proceedings no single creditor may enforce. With debt discharge the titled claim is no longer enforceable either, unless it is one of the excluded debts, such as a criminal fine. The creditor must file its claim in the proceedings to share in the distribution.` },
    ],
  },
});
