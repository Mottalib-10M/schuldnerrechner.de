import { defineGuide, type Helpers } from '../lib/guide-types';

const ex = (H: Helpers) => H.P.exemple.valeurs;
const jana = (H: Helpers) => H.M.einspruchsfrist(ex(H).vb_zugestellt, 'HH');
const ablauf = (H: Helpers) => {
  const de = H.lang === 'de';
  const z = ex(H).mahnbescheid_zugestellt, w = H.M.widerspruchsfrist(z, 'HH').ende;
  const rows = [
    [H.date(z), de ? 'Mahnbescheid zugestellt' : 'Payment order served'],
    [H.date(w), de ? 'Letzter Tag für den Widerspruch' : 'Last day to object'],
    [H.date(ex(H).vb_zugestellt), de ? 'Vollstreckungsbescheid zugestellt, ab jetzt vollstreckbar' : 'Enforcement order served, enforceable from now'],
    [H.date(jana(H).ende), de ? 'Letzter Tag für den Einspruch' : 'Last day to appeal'],
    [H.date(ex(H).rechtskraft), de ? 'Rechtskräftig, wenn kein Einspruch kam: dreißig Jahre vollstreckbar' : 'Final if no appeal was made: enforceable for thirty years'],
  ];
  return H.table(de ? ['Datum', 'Schritt'] : ['Date', 'Step'], rows, de ? 'Janas Verfahren in Hamburg, Schritt für Schritt' : 'Jana’s case in Hamburg, step by step', ['l', 'l']);
};

export default defineGuide({
  id: 'vollstreckungsbescheid',
  group: 'gericht',
  order: 60,
  mini: 'einspruch',
  miniHref: 'gerichtsvollzieher',
  tool: 'mini',
  related: ['mahnbescheid', 'gerichtsvollzieher', 'zwangsvollstreckung', 'mahnbescheid-kosten'],
  sources: ['zpo699', 'zpo700', 'zpo339', 'zpo222', 'bgb197'],
  de: {
    slug: 'vollstreckungsbescheid',
    nav: 'Einspruch: Frist',
    card: 'Bis wann Einspruch gegen den Vollstreckungsbescheid möglich ist.',
    title: 'Vollstreckungsbescheid 2026: Einspruchsfrist berechnen',
    description: 'Vollstreckungsbescheid erhalten? Der Rechner nennt den letzten Tag für den Einspruch, mit Feiertagen Ihres Landes, und warum die Pfändung schon droht.',
    h1: 'Vollstreckungsbescheid: bis wann Einspruch?',
    intro: 'Geben Sie das Zustelldatum und das Bundesland ein. Der Rechner nennt den letzten Tag für den Einspruch gegen den Vollstreckungsbescheid.',
    resume: (H) => `Der Vollstreckungsbescheid folgt auf einen Mahnbescheid, gegen den kein Widerspruch eingelegt wurde. Er steht einem Versäumnisurteil gleich: Der Gläubiger darf sofort vollstrecken, also den Gerichtsvollzieher schicken, Lohn oder Konto pfänden lassen. Gegen den Bescheid können Sie innerhalb von ${H.num(H.P.frist.einspruch_wochen)} Wochen ab Zustellung Einspruch einlegen. Diese Frist ist eine Notfrist: Sie lässt sich nicht verlängern, und wer sie verpasst, bekommt nur bei unverschuldeter Versäumnis eine Wiedereinsetzung. Endet sie an einem Samstag, Sonntag oder Feiertag des Landes, läuft sie bis zum nächsten Werktag. <x-ex>Jana bekam ihren Vollstreckungsbescheid am ${H.date(ex(H).vb_zugestellt)}; ihr Einspruch muss bis zum ${H.date(jana(H).ende)} beim Gericht sein.</x-ex> Der Einspruch stoppt die Vollstreckung nicht von selbst; dafür ist ein eigener Antrag auf einstweilige Einstellung nötig. Kommt kein Einspruch, wird der Bescheid rechtskräftig und bleibt dreißig Jahre vollstreckbar. Stimmt die Forderung, ist ein Einspruch meist nur teuer.`,
    body: (H) => `<h2>Vollstreckungsbescheid: was er bedeutet</h2>
<p>Den Vollstreckungsbescheid erlässt das Mahngericht auf Antrag des Gläubigers, wenn Sie gegen den Mahnbescheid nicht rechtzeitig widersprochen haben (${H.src('zpo699', '§ 699 ZPO')}). Nach ${H.src('zpo700', '§ 700 Abs. 1 ZPO')} steht er einem für vorläufig vollstreckbar erklärten Versäumnisurteil gleich.</p>
${ablauf(H)}
<h2>Die Einspruchsfrist</h2>
<p>Die zwei Wochen stehen in ${H.src('zpo339', '§ 339 Abs. 1 ZPO')}; bei Zustellung im Ausland beträgt die Frist einen Monat. Wochenende und Feiertage verschieben das Ende nach ${H.src('zpo222', '§ 222 Abs. 2 ZPO')}. Der Rechner zählt nur landesweite Feiertage. Der Einspruch muss schriftlich beim Gericht eingehen, das den Bescheid erlassen hat. Eine Begründung ist zunächst nicht nötig, das Gericht gibt den Fall dann an das zuständige Streitgericht ab.</p>
<h2>Einspruch oder nicht?</h2>
<ul><li>Die Forderung ist unberechtigt, bezahlt oder verjährt: Einspruch einlegen und begründen.</li>
<li>Nur die Kosten sind zu hoch: Einspruch auf diese Posten beschränken.</li>
<li>Die Forderung stimmt: zahlen oder Raten anbieten. Ein Prozess erhöht nur die ${H.a('mahnbescheid-kosten', 'Kosten')}.</li></ul>
<h2>Was ohne Einspruch geschieht</h2>
<p>Der Bescheid wird rechtskräftig. Aus ihm darf nach ${H.src('bgb197', '§ 197 Abs. 1 Nr. 3 BGB')} dreißig Jahre vollstreckt werden, siehe ${H.a('zwangsvollstreckung', 'Vollstreckung aus dem Titel')}. Den nächsten Schritt des Gläubigers kennen Sie unter ${H.a('gerichtsvollzieher', 'Kosten des Gerichtsvollziehers')}.</p>`,
    faqs: (H) => [
      { q: 'Kann der Gläubiger schon während der Einspruchsfrist pfänden?', a: `Ja. Der Vollstreckungsbescheid ist sofort vollstreckbar. Der Gläubiger kann den Gerichtsvollzieher beauftragen oder einen Pfändungsbeschluss für Lohn und Konto beantragen, auch wenn Sie noch Einspruch einlegen können. Wer die Pfändung aufhalten will, braucht zusätzlich einen Antrag auf einstweilige Einstellung beim Gericht.` },
      { q: 'Was passiert nach meinem Einspruch?', a: `Das Mahngericht gibt den Fall an das Gericht ab, das für einen normalen Prozess zuständig ist. Der Gläubiger muss dort seinen Anspruch begründen, Sie Ihre Einwände. Verlieren Sie, bleibt der Vollstreckungsbescheid bestehen, und Sie tragen auch die zusätzlichen Kosten des Verfahrens.` },
      { q: 'Ich war im Urlaub und habe die Frist verpasst. Was nun?', a: `Bei unverschuldeter Versäumnis gibt es die Wiedereinsetzung in den vorigen Stand. Sie beantragen sie innerhalb von zwei Wochen, nachdem das Hindernis weggefallen ist, und legen zugleich den Einspruch ein. Ob Ihre Abwesenheit als Entschuldigung gilt, entscheidet das Gericht im Einzelfall. Später als ein Jahr nach dem Ende der versäumten Frist ist der Antrag nicht mehr möglich.` },
      { q: 'Wie lange bleibt der Vollstreckungsbescheid gültig?', a: `Wird er rechtskräftig, kann der Gläubiger dreißig Jahre lang daraus vollstrecken, und jede Vollstreckungshandlung lässt diese Frist neu beginnen. Laufende Zinsen aus dem Titel verjähren aber nach drei Jahren. Prüfen Sie deshalb bei alten Titeln, welche Zinsjahre noch verlangt werden dürfen.` },
    ],
  },
  en: {
    slug: 'enforcement-order',
    nav: 'Appeal deadline',
    card: 'By when you can appeal against an enforcement order.',
    title: 'Enforcement order 2026: your deadline to appeal in Germany',
    description: 'Received a German enforcement order (Vollstreckungsbescheid)? The calculator gives the last day to appeal, with state holidays, and why seizure can start.',
    h1: 'Enforcement order: by when can you appeal?',
    intro: 'In the enforcement order calculator, enter the service date and the state. The calculator gives the last day to appeal against the enforcement order.',
    resume: (H) => `An enforcement order (<em>Vollstreckungsbescheid</em>) follows a court payment order to which no objection was made. It counts as a default judgment: the creditor may enforce at once, sending the bailiff or having wages or a bank account garnished. You can appeal (<em>Einspruch</em>) within ${H.num(H.P.frist.einspruch_wochen)} weeks of service. This is a statutory period: it cannot be extended, and if you miss it you only get reinstatement when the delay was not your fault. If it ends on a Saturday, Sunday or state holiday, it runs to the next working day. <x-ex>Jana was served on ${H.date(ex(H).vb_zugestellt)}; her appeal must reach the court by ${H.date(jana(H).ende)}.</x-ex> The appeal does not stop enforcement by itself; that needs a separate application to suspend it. With no appeal the order becomes final and stays enforceable for thirty years. If the claim is right, an appeal usually only adds cost.`,
    body: (H) => `<h2>Enforcement order: what it means</h2>
<p>The court issues the enforcement order at the creditor’s request when you did not object to the payment order in time (${H.src('zpo699', 's. 699 ZPO')}). Under ${H.src('zpo700', 's. 700(1) ZPO')} it equals a default judgment declared provisionally enforceable.</p>
${ablauf(H)}
<h2>The appeal deadline</h2>
<p>The two weeks are in ${H.src('zpo339', 's. 339(1) ZPO')}; for service abroad the period is one month. Weekends and holidays move the end under ${H.src('zpo222', 's. 222(2) ZPO')}. The calculator counts only state-wide holidays. The appeal must reach the court that issued the order in writing. No reasons are needed at first; the court then passes the case to the court competent for contested proceedings.</p>
<h2>Appeal or not?</h2>
<ul><li>The claim is unjustified, paid or time-barred: appeal and give reasons.</li>
<li>Only the costs are too high: limit the appeal to those items.</li>
<li>The claim is right: pay or offer instalments. A trial only raises the ${H.a('mahnbescheid-kosten', 'costs')}.</li></ul>
<h2>What happens without an appeal</h2>
<p>The order becomes final. Under ${H.src('bgb197', 's. 197(1) no. 3 BGB')} it can be enforced for thirty years: see ${H.a('zwangsvollstreckung', 'enforcing a judgment')}. The creditor’s next step is covered under ${H.a('gerichtsvollzieher', 'bailiff costs')}.</p>`,
    faqs: (H) => [
      { q: 'Can the creditor seize my property during the appeal period?', a: `Yes. The enforcement order is enforceable at once. The creditor can instruct the bailiff or apply for a garnishment order against wages and bank account, even while you can still appeal. To halt enforcement you also need an application to the court for provisional suspension.` },
      { q: 'What happens after my appeal?', a: `The court that issued the order passes the case to the court competent for an ordinary trial. There the creditor must justify its claim and you your objections. If you lose, the enforcement order stands and you also bear the extra costs of the proceedings.` },
      { q: 'I was on holiday and missed the deadline. What now?', a: `If the delay was not your fault you can apply for reinstatement. You apply within two weeks of the obstacle ending and file the appeal at the same time. Whether your absence counts as an excuse is for the court to decide in each case. More than one year after the missed deadline, the application is no longer possible.` },
      { q: 'How long does the enforcement order remain valid?', a: `Once final, the creditor can enforce it for thirty years, and every enforcement step restarts that period. Ongoing interest under the order becomes time-barred after three years, though. So with old orders, check which years of interest may still be claimed.` },
    ],
  },
});
