import { defineGuide, type Helpers } from '../lib/guide-types';

const ex = (H: Helpers) => H.P.exemple.valeurs;
const jana = (H: Helpers) => H.M.widerspruchsfrist(ex(H).mahnbescheid_zugestellt, 'HH');
const beispiele = (H: Helpers) => {
  const de = H.lang === 'de';
  const z = ex(H).mahnbescheid_zugestellt;
  const faelle: Array<[string, string]> = [[z, 'HH'], [H.M.addDays(z, 2), 'HH'], ['2027-05-13', 'NW'], ['2027-05-13', 'HH']];
  return H.table(de ? ['Zugestellt am', 'Land des Gerichts', 'Widerspruch bis'] : ['Served on', 'State of the court', 'Object by'], faelle.map(([d, l]) => { const f = H.M.widerspruchsfrist(d, l as 'HH'); return [H.date(d), l === 'HH' ? 'Hamburg' : de ? 'Nordrhein-Westfalen' : 'North Rhine-Westphalia', `${H.date(f.ende)}${f.verschoben ? (de ? ' (verschoben)' : ' (moved)') : ''}`]; }), de ? 'Fristende zwei Wochen nach Zustellung; Wochenende und landesweite Feiertage verschieben es' : 'Deadline two weeks after service; weekends and state-wide holidays move it', ['l', 'l', 'r']);
};

export default defineGuide({
  id: 'mahnbescheid',
  group: 'gericht',
  order: 40,
  mini: 'widerspruch',
  miniHref: 'mahnbescheid-kosten',
  tool: 'mini',
  related: ['mahnbescheid-kosten', 'vollstreckungsbescheid', 'verjaehrung-rechnung', 'inkasso'],
  sources: ['zpo692', 'zpo694', 'zpo222', 'bgb187', 'bgb188', 'zpo699', 'bgb204'],
  de: {
    slug: 'mahnbescheid',
    nav: 'Widerspruch: Frist',
    card: 'Bis zu welchem Tag Sie gegen einen Mahnbescheid Widerspruch einlegen.',
    title: 'Mahnbescheid 2026: Widerspruchsfrist auf den Tag berechnen',
    description: 'Mahnbescheid erhalten? Der Rechner nennt den letzten Tag für den Widerspruch, mit Wochenende und Feiertagen Ihres Bundeslandes. Dazu: Widerspruch ja oder nein.',
    h1: 'Mahnbescheid: bis wann Widerspruch einlegen?',
    intro: 'Im Mahnbescheid-Rechner geben Sie das Zustelldatum vom gelben Umschlag und das Bundesland des Mahngerichts ein. Der Rechner nennt den letzten Tag für Ihren Widerspruch.',
    resume: (H) => `Ein Mahnbescheid kommt vom Amtsgericht in einem gelben Umschlag. Das Gericht hat nicht geprüft, ob die Forderung stimmt; es hat nur den Antrag des Gläubigers weitergeleitet. Ab der Zustellung haben Sie ${H.num(H.P.frist.widerspruch_wochen)} Wochen Zeit, um Widerspruch einzulegen. Die Frist endet am gleichen Wochentag zwei Wochen später; fällt dieser Tag auf einen Samstag, Sonntag oder einen Feiertag im Land des Gerichts, endet sie am nächsten Werktag. <x-ex>Jana bekam ihren Mahnbescheid am ${H.date(ex(H).mahnbescheid_zugestellt)}; ihr Widerspruch muss bis zum ${H.date(jana(H).ende)} beim Gericht sein.</x-ex> Für den Widerspruch genügt ein Kreuz auf dem beigefügten Formular und Ihre Unterschrift, eine Begründung ist nicht nötig. Auch nach Ablauf der Frist wirkt er noch, solange das Gericht keinen Vollstreckungsbescheid erlassen hat. Wer nichts tut, riskiert diesen Vollstreckungsbescheid, und damit kann der Gläubiger pfänden lassen. Stimmt die Forderung samt Kosten, ist Zahlen meist billiger als Widersprechen; sind nur die Kosten zu hoch, widersprechen Sie nur diesem Teil.`,
    body: (H) => `<h2>Mahnbescheid: die Frist</h2>
<p>Die Frist von zwei Wochen steht in ${H.src('zpo692', '§ 692 Abs. 1 Nr. 3 ZPO')}. Berechnet wird sie nach ${H.src('bgb187', '§ 187')} und ${H.src('bgb188', '§ 188 BGB')}: Der Zustelltag zählt nicht mit, die Frist endet mit Ablauf des Tages, der durch seine Benennung dem Zustelltag entspricht. Ein Wochenende oder ein Feiertag am Fristende verschiebt sie nach ${H.src('zpo222', '§ 222 Abs. 2 ZPO')} auf den nächsten Werktag.</p>
${beispiele(H)}
<p>Der Rechner zählt nur Feiertage, die im ganzen Land gelten. Ein Feiertag, der nur in einzelnen Gemeinden gilt, etwa Mariä Himmelfahrt in Teilen Bayerns, ist nicht eingerechnet: Ihre Frist kann dort einen Tag länger sein, nie kürzer.</p>
<h2>Widerspruch oder zahlen?</h2>
<ul><li>Die Forderung stimmt nicht, ist bezahlt oder ${H.a('verjaehrung-rechnung', 'verjährt')}: Widerspruch einlegen.</li>
<li>Nur die Kosten oder Zinsen sind zu hoch: Teilwiderspruch gegen diese Posten, den Rest zahlen. Prüfen Sie die ${H.a('inkasso', 'Inkassokosten')}.</li>
<li>Die Forderung stimmt: zahlen oder dem Gläubiger Raten anbieten. Ein Widerspruch führt sonst zu einem Prozess mit weiteren Kosten.</li></ul>
<h2>Was nach dem Widerspruch passiert</h2>
<p>Der Gläubiger muss den Anspruch nun in einem normalen Gerichtsverfahren begründen. Tut er das nicht, ruht die Sache. Nach ${H.src('zpo694', '§ 694 ZPO')} wirkt ein verspäteter Widerspruch noch, solange kein ${H.a('vollstreckungsbescheid', 'Vollstreckungsbescheid')} verfügt ist; der Gläubiger darf diesen nach ${H.src('zpo699', '§ 699 ZPO')} erst nach Ablauf der Frist beantragen. Die Zustellung des Mahnbescheids hemmt die Verjährung (${H.src('bgb204', '§ 204 BGB')}).</p>`,
    faqs: (H) => [
      { q: 'Muss ich den Widerspruch begründen?', a: `Nein. Ein Kreuz auf dem Widerspruchsformular, das dem Mahnbescheid beiliegt, und Ihre Unterschrift genügen. Eine Begründung brauchen Sie erst, wenn der Gläubiger danach ein streitiges Verfahren beginnt. Schicken Sie den Widerspruch an das Mahngericht, nicht an den Gläubiger, und bewahren Sie einen Nachweis auf.` },
      { q: 'Kann ich nur gegen einen Teil widersprechen?', a: `Ja. Im Formular können Sie den Widerspruch auf einzelne Posten beschränken, etwa auf überhöhte Inkassokosten oder Zinsen. Für den unbestrittenen Teil kann der Gläubiger dann trotzdem einen Vollstreckungsbescheid beantragen und damit vollstrecken. Zahlen Sie diesen Teil deshalb am besten gleich, dann entstehen dafür keine weiteren Kosten.` },
      { q: 'Was passiert, wenn ich die Frist verpasse?', a: `Dann darf der Gläubiger einen Vollstreckungsbescheid beantragen. Solange das Gericht ihn noch nicht erlassen hat, wirkt Ihr Widerspruch trotzdem. Ist der Vollstreckungsbescheid da, bleibt nur noch der Einspruch innerhalb von zwei Wochen, und der Gläubiger kann schon während dieser Zeit pfänden lassen.` },
      { q: 'Woran erkenne ich einen echten Mahnbescheid?', a: `Er kommt mit förmlicher Zustellung im gelben Umschlag, nennt ein Amtsgericht als Mahngericht und ein Aktenzeichen und liegt mit einem Widerspruchsformular bei. Ein Schreiben per E-Mail oder einfachem Brief, das nur so aussieht, ist kein Mahnbescheid. Im Zweifel rufen Sie das genannte Gericht an.` },
    ],
  },
  en: {
    slug: 'court-payment-order',
    nav: 'Objection deadline',
    card: 'The last day to object to a German court payment order.',
    title: 'Mahnbescheid 2026: deadline to object, worked out to the day',
    description: 'Received a German court payment order (Mahnbescheid)? The calculator gives the last day to object, with weekends and holidays in your state. Object or pay?',
    h1: 'Mahnbescheid: by when must you object?',
    intro: 'In the Mahnbescheid calculator, enter the service date from the yellow envelope and the state of the court. The calculator gives the last day for your objection.',
    resume: (H) => `A court payment order (<em>Mahnbescheid</em>) comes from a local court in a yellow envelope. The court has not checked whether the claim is right; it has only passed on the creditor’s application. From service you have ${H.num(H.P.frist.widerspruch_wochen)} weeks to object (<em>Widerspruch</em>). The period ends on the same weekday two weeks later; if that day is a Saturday, Sunday or a public holiday in the court’s state, it ends on the next working day. <x-ex>Jana was served on ${H.date(ex(H).mahnbescheid_zugestellt)}; her objection must reach the court by ${H.date(jana(H).ende)}.</x-ex> A tick on the enclosed form and your signature are enough; no reasons are needed. An objection still works after the deadline, as long as the court has not issued an enforcement order. Doing nothing risks that order, which lets the creditor have your property seized. If the claim and the fees are right, paying is usually cheaper than objecting; if only the fees are too high, object to that part alone.`,
    body: (H) => `<h2>Mahnbescheid: the deadline</h2>
<p>The two weeks are set by ${H.src('zpo692', 's. 692(1) no. 3 of the Code of Civil Procedure (ZPO)')}. They are counted under ${H.src('bgb187', 's. 187')} and ${H.src('bgb188', 's. 188 BGB')}: the day of service does not count, and the period ends at the end of the day with the same name two weeks on. A weekend or holiday at the end moves it to the next working day under ${H.src('zpo222', 's. 222(2) ZPO')}.</p>
${beispiele(H)}
<p>The calculator counts only holidays that apply across the whole state. A holiday kept only in some municipalities, such as the Assumption in parts of Bavaria, is not counted: your deadline there may be a day longer, never shorter.</p>
<h2>Object or pay?</h2>
<ul><li>The claim is wrong, already paid or ${H.a('verjaehrung-rechnung', 'time-barred')}: object.</li>
<li>Only the fees or interest are too high: object to those items only and pay the rest. Check the ${H.a('inkasso', 'collection fees')}.</li>
<li>The claim is right: pay or offer the creditor instalments. Otherwise an objection leads to a court case with further costs.</li></ul>
<h2>What happens after an objection</h2>
<p>The creditor must now argue the claim in ordinary court proceedings. If it does not, the matter rests. Under ${H.src('zpo694', 's. 694 ZPO')} a late objection still counts as long as no ${H.a('vollstreckungsbescheid', 'enforcement order')} has been issued; under ${H.src('zpo699', 's. 699 ZPO')} the creditor may only apply for one after the deadline. Service of the payment order suspends limitation (${H.src('bgb204', 's. 204 BGB')}).</p>`,
    faqs: (H) => [
      { q: 'Do I have to give reasons for my objection?', a: `No. A tick on the objection form enclosed with the payment order and your signature are enough. You only need reasons if the creditor then starts contested proceedings. Send the objection to the court that issued the order, not to the creditor, and keep proof of sending.` },
      { q: 'Can I object to only part of the order?', a: `Yes. On the form you can limit the objection to particular items, such as excessive collection fees or interest. The creditor can then apply for an enforcement order for the undisputed part. So it is best to pay that part straight away.` },
      { q: 'What happens if I miss the deadline?', a: `The creditor may then apply for an enforcement order. As long as the court has not yet issued it, your objection still works. Once the enforcement order exists, only an appeal within two weeks remains, and the creditor can already have your property seized.` },
      { q: 'How do I recognise a genuine payment order?', a: `It is formally served in a yellow envelope, names a local court as the issuing court and a case number, and comes with an objection form. A message by e-mail or ordinary letter that merely looks like one is not a payment order. If in doubt, call the court it names.` },
    ],
  },
});
