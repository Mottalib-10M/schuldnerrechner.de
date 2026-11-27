import { defineGuide, type Helpers } from '../lib/guide-types';

const ex = (H: Helpers) => H.P.exemple.valeurs;
const jana = (H: Helpers) => H.M.verjaehrung({ entstanden: ex(H).faellig });
const jahre = (H: Helpers) => H.P.verjaehrung.regel_jahre;
const tabelle = (H: Helpers) => {
  const de = H.lang === 'de';
  const y = +ex(H).faellig.slice(0, 4);
  const rows = [`${y - 2}-02-10`, `${y - 1}-11-30`, ex(H).faellig, `${y}-12-31`].map((d) => [H.date(d), H.date(H.M.verjaehrung({ entstanden: d }).ende)]);
  return H.table(de ? ['Rechnung fällig am', 'Verjährt mit Ablauf des'] : ['Bill due on', 'Time-barred at the end of'], rows, de ? 'Regelmäßige Verjährung ohne Zahlung, Anerkennung oder Mahnbescheid' : 'Standard limitation with no payment, acknowledgement or payment order', ['l', 'r']);
};

export default defineGuide({
  id: 'verjaehrung-rechnung',
  group: 'inkasso',
  order: 20,
  mini: 'verjaehrung',
  miniHref: 'inkasso',
  tool: 'mini',
  related: ['inkasso', 'verzugszinsen', 'mahnbescheid', 'zwangsvollstreckung'],
  sources: ['bgb195', 'bgb199', 'bgb204', 'bgb212', 'bgb214', 'bgb197'],
  de: {
    slug: 'verjaehrung-rechnung',
    nav: 'Verjährung prüfen',
    card: 'An welchem Tag eine offene Rechnung verjährt.',
    title: 'Verjährung Rechnung 2026: Wann ist eine Forderung verjährt?',
    description: 'Verjährung einer Rechnung: Der Rechner nennt den Tag, an dem Ihre Forderung verjährt, mit Neubeginn durch Teilzahlung und Hemmung durch Mahnbescheid. Quellen.',
    h1: 'Verjährung einer Rechnung: an welchem Tag?',
    intro: 'Geben Sie ein, wann die Rechnung fällig war und was seither geschah. Der Rechner nennt den Tag, an dem die Forderung verjährt.',
    resume: (H) => `Eine gewöhnliche Rechnung, etwa für Handy, Strom oder einen Online-Kauf, verjährt in ${jahre(H)} Jahren. Die Frist beginnt nicht am Tag der Fälligkeit, sondern erst am Ende des Jahres, in dem die Forderung entstanden ist und der Gläubiger Sie kannte. Eine Rechnung aus dem Frühjahr ist deshalb erst mit Ablauf des 31. Dezember drei Jahre später verjährt. <x-ex>Janas Handyrechnung, fällig am ${H.date(ex(H).faellig)}, verjährt mit Ablauf des ${H.date(jana(H).ende)}.</x-ex> Mahnungen und Inkassobriefe halten die Frist nicht auf. Eine Teilzahlung, eine Bitte um Raten oder eine schriftliche Anerkennung lassen sie dagegen von vorn beginnen, dann ab diesem Tag und ohne Jahresende. Ein Mahnbescheid oder eine Klage, die vor Fristende zugestellt werden, hemmen die Verjährung. Ist die Forderung verjährt, müssen Sie das selbst geltend machen: Sie erheben die Einrede der Verjährung. Wer trotzdem zahlt, bekommt das Geld nicht zurück.`,
    body: (H) => `<h2>Verjährung einer Rechnung: die Regel</h2>
<p>Die regelmäßige Frist beträgt nach ${H.src('bgb195', '§ 195 BGB')} ${jahre(H)} Jahre. Sie beginnt nach ${H.src('bgb199', '§ 199 Abs. 1 BGB')} mit dem Schluss des Jahres, in dem der Anspruch entstanden ist und der Gläubiger von Ihnen als Schuldner wusste. Ohne diese Kenntnis endet sie spätestens nach ${H.num(H.P.verjaehrung.hoechst_jahre)} Jahren ab Entstehung.</p>
${tabelle(H)}
<h2>Neubeginn: Zahlung oder Anerkennung</h2>
<p>Erkennen Sie die Forderung an, beginnt die Frist nach ${H.src('bgb212', '§ 212 Abs. 1 Nr. 1 BGB')} neu, und zwar am Tag nach der Anerkennung. Als Anerkennung zählen eine Abschlagszahlung, eine Zinszahlung, eine Bitte um Stundung oder Ratenzahlung. Ein Telefonat, in dem Sie die Schuld nur besprechen, kann reichen, ist aber schwer zu beweisen.</p>
<h2>Hemmung: Mahnbescheid und Klage</h2>
<p>Die Zustellung eines Mahnbescheids hemmt die Verjährung nach ${H.src('bgb204', '§ 204 Abs. 1 Nr. 3 BGB')}. Die Zeit der Hemmung zählt nicht mit. Die Hemmung endet ${H.num(H.P.verjaehrung.hemmung_nachlauf_monate)} Monate, nachdem das Verfahren endet oder nicht mehr betrieben wird. Ein ${H.a('mahnbescheid', 'Mahnbescheid')}, der erst nach Fristende kommt, rettet die Forderung nicht mehr.</p>
<h2>Was nach der Verjährung gilt</h2>
<p>Die Schuld verschwindet nicht. Sie dürfen nach ${H.src('bgb214', '§ 214 BGB')} nur die Leistung verweigern. Schreiben Sie dem Gläubiger oder Inkasso, dass Sie die Einrede der Verjährung erheben. Mit der Hauptforderung verjähren auch Zinsen und ${H.a('inkasso', 'Inkassokosten')}. Ein Urteil oder Vollstreckungsbescheid verjährt dagegen erst nach ${H.num(H.P.verjaehrung.titel_jahre)} Jahren (${H.src('bgb197', '§ 197 BGB')}), siehe ${H.a('zwangsvollstreckung', 'Vollstreckung aus einem Titel')}.</p>`,
    faqs: (H) => [
      { q: 'Verjährt eine Rechnung nach drei Jahren ab Rechnungsdatum?', a: `Nein. Die drei Jahre beginnen erst am Ende des Jahres, in dem die Forderung entstanden ist. Eine Rechnung, die im März fällig wurde, verjährt deshalb erst mit Ablauf des 31. Dezember drei Jahre später. Bis zu diesem Tag kann der Gläubiger noch einen Mahnbescheid zustellen lassen.` },
      { q: 'Hält eine Mahnung des Inkassobüros die Verjährung auf?', a: `Nein. Mahnungen, Inkassobriefe und Anrufe ändern an der Frist nichts. Nur eine Anerkennung durch Sie, etwa eine Teilzahlung, oder ein gerichtliches Verfahren wie der Mahnbescheid oder eine Klage wirken auf die Verjährung. Auch Verhandlungen über die Forderung können die Frist hemmen, solange sie laufen.` },
      { q: 'Was mache ich, wenn eine verjährte Forderung gemahnt wird?', a: `Zahlen Sie nicht und schreiben Sie, dass Sie die Einrede der Verjährung erheben. Begründen müssen Sie nichts weiter, ein kurzer Satz genügt. Kommt trotzdem ein Mahnbescheid, legen Sie Widerspruch ein, sonst wird die Forderung tituliert und verjährt dann erst nach dreißig Jahren.` },
      { q: 'Gilt die Verjährung auch für Kredite und Miete?', a: `Ja, Ansprüche aus Darlehen, Miete und Kaufverträgen verjähren grundsätzlich in drei Jahren ab Jahresende. Bei Verbraucherdarlehen ist die Verjährung von Rückzahlung und Zinsen ab Verzug gehemmt, bis der Kreditgeber einen Titel hat, höchstens zehn Jahre ab Entstehung. Lassen Sie solche Fälle prüfen.` },
    ],
  },
  en: {
    slug: 'invoice-limitation-period',
    nav: 'Limitation period',
    card: 'The day an unpaid bill becomes time-barred in Germany.',
    title: 'Limitation of a bill 2026: on which day is it time-barred?',
    description: 'Limitation of a German bill (Verjährung): the calculator gives the day a debt becomes time-barred, with restart by part payment and suspension by court order.',
    h1: 'Limitation of an unpaid bill: on which day?',
    intro: 'In the limitation of a bill calculator, enter when the bill fell due and what has happened since. The calculator gives the day the claim becomes time-barred.',
    resume: (H) => `An ordinary bill in Germany, for a phone contract, energy or an online purchase, becomes time-barred after ${jahre(H)} years (<em>Verjährung</em>). The period does not start on the due date but at the end of the year in which the claim arose and the creditor knew who you were. A bill from the spring is therefore only time-barred at the end of 31 December three years later. <x-ex>Jana’s phone bill, due on ${H.date(ex(H).faellig)}, is time-barred at the end of ${H.date(jana(H).ende)}.</x-ex> Reminders and collection letters do not stop the clock. A part payment, a request for instalments or a written acknowledgement restart it, from that day and without waiting for year end. A court payment order or claim served before the deadline suspends it. Once the claim is time-barred, you must raise it yourself: you plead the limitation defence. If you pay anyway, you cannot get the money back.`,
    body: (H) => `<h2>Limitation of a bill: the rule</h2>
<p>The standard period under ${H.src('bgb195', 's. 195 of the Civil Code (BGB)')} is ${jahre(H)} years. Under ${H.src('bgb199', 's. 199(1) BGB')} it starts at the end of the year in which the claim arose and the creditor knew who the debtor was. Without that knowledge it ends at the latest ${H.num(H.P.verjaehrung.hoechst_jahre)} years after the claim arose.</p>
${tabelle(H)}
<h2>Restart: payment or acknowledgement</h2>
<p>If you acknowledge the claim, the period starts again under ${H.src('bgb212', 's. 212(1) no. 1 BGB')}, on the day after the acknowledgement. A part payment, an interest payment, or a request for more time or instalments all count. A phone call in which you merely discuss the debt may be enough, but is hard to prove.</p>
<h2>Suspension: payment order and claim</h2>
<p>Service of a court payment order suspends limitation under ${H.src('bgb204', 's. 204(1) no. 3 BGB')}. The suspended time does not count. Suspension ends ${H.num(H.P.verjaehrung.hemmung_nachlauf_monate)} months after the proceedings end or stop being pursued. A ${H.a('mahnbescheid', 'payment order')} that arrives after the deadline no longer saves the claim.</p>
<h2>What limitation means</h2>
<p>The debt does not vanish. Under ${H.src('bgb214', 's. 214 BGB')} you may simply refuse to pay. Write to the creditor or collector that you plead the limitation defence. Interest and ${H.a('inkasso', 'collection fees')} become time-barred with the principal. A judgment or enforcement order, by contrast, lasts ${H.num(H.P.verjaehrung.titel_jahre)} years (${H.src('bgb197', 's. 197 BGB')}): see ${H.a('zwangsvollstreckung', 'enforcing a judgment')}.</p>`,
    faqs: (H) => [
      { q: 'Is a bill time-barred three years after the invoice date?', a: `No. The three years only start at the end of the year in which the claim arose. A bill that fell due in March is therefore time-barred at the end of 31 December three years later. Until that day the creditor can still have a court payment order served on you.` },
      { q: 'Does a collector’s reminder stop limitation?', a: `No. Reminders, collection letters and calls change nothing. Only an acknowledgement by you, such as a part payment, or court action such as a payment order or claim, affects limitation. Negotiations about the claim can also suspend the period while they continue.` },
      { q: 'What do I do when a time-barred debt is chased?', a: `Do not pay, and write that you plead the limitation defence. You need give no further reasons. If a court payment order still comes, file an objection; otherwise the claim becomes a court title and is only time-barred after thirty years.` },
      { q: 'Does this also apply to loans and rent?', a: `Yes, claims under loans, leases and sales contracts generally become time-barred three years from year end. For consumer loans, limitation of repayment and interest is suspended from default until the lender obtains a court title, for at most ten years from when the claim arose. Have such cases checked by an adviser.` },
    ],
  },
});
