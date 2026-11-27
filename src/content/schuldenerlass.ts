import { defineGuide, type Helpers } from '../lib/guide-types';

const ex = (H: Helpers) => H.P.exemple.valeurs;
const quote = (H: Helpers) => ex(H).vergleich_betrag / ex(H).gesamtschulden;
const ins = (H: Helpers) => H.M.insolvenzZahlung(ex(H).netto, ex(H).unterhalt, ex(H).glaeubiger, ex(H).gesamtschulden);
const plan = (H: Helpers) => {
  const de = H.lang === 'de';
  const f = ex(H).forderung, g = ex(H).gesamtschulden;
  const teile = [f, g * 0.25, g * 0.4, g - f - g * 0.25 - g * 0.4];
  const namen = de ? ['Handyanbieter', 'Bank (Dispo)', 'Versandhandel', 'Übrige Gläubiger'] : ['Phone company', 'Bank (overdraft)', 'Mail order', 'Other creditors'];
  const { angebote } = H.M.vergleich(ex(H).vergleich_betrag, teile);
  return H.table(de ? ['Gläubiger', 'Forderung', 'Angebot'] : ['Creditor', 'Claim', 'Offer'], teile.map((t, i) => [namen[i], H.eur(t), H.eur(angebote[i], 2)]), de ? `Janas Vergleichsangebot: ${H.eur(ex(H).vergleich_betrag)} auf alle Gläubiger nach ihrer Quote verteilt` : `Jana’s offer: ${H.eur(ex(H).vergleich_betrag)} split among all creditors pro rata`, ['l', 'r', 'r']);
};

export default defineGuide({
  id: 'schuldenerlass',
  group: 'auswege',
  order: 120,
  mini: 'vergleich',
  miniHref: 'privatinsolvenz',
  tool: 'mini',
  related: ['schuldnerberatung', 'privatinsolvenz', 'privatinsolvenz-beantragen', 'inkasso'],
  sources: ['inso305', 'zpo850c', 'pfbek2026'],
  de: {
    slug: 'schuldenerlass',
    nav: 'Vergleich anbieten',
    card: 'Wie viel Sie jedem Gläubiger für einen Vergleich anbieten.',
    title: 'Schuldenerlass 2026: Vergleich mit Gläubigern berechnen',
    description: 'Schuldenerlass durch Vergleich: Der Rechner teilt Ihren verfügbaren Betrag nach Quote auf alle Gläubiger auf und vergleicht ihn mit der Privatinsolvenz.',
    h1: 'Schuldenerlass: wie viel jedem Gläubiger anbieten?',
    intro: 'Geben Sie ein, wie viel Sie aufbringen können und wie hoch die Schulden sind. Der Rechner nennt die Quote und das Angebot an jeden Gläubiger.',
    resume: (H) => `Einen Teil der Schulden erlassen bekommen Sie nur mit Zustimmung des Gläubigers, durch einen Vergleich. Üblich ist ein Angebot an alle Gläubiger mit derselben Quote: Der Betrag, den Sie einmalig oder in festen Raten aufbringen können, wird im Verhältnis der Forderungen aufgeteilt. Gläubiger stimmen zu, wenn sie damit mehr bekommen als bei einer Pfändung oder in der Privatinsolvenz, und schneller. <x-ex>Jana kann ${H.eur(ex(H).vergleich_betrag)} aufbringen, etwa mit Hilfe der Familie, bei ${H.eur(ex(H).gesamtschulden)} Schulden. Das ist eine Quote von ${H.pct(quote(H), 1)}; dem Handyanbieter bietet sie ${H.eur(ex(H).forderung * quote(H), 2)} an. In einer Privatinsolvenz bekämen ihre Gläubiger mit ihrem Einkommen voraussichtlich ${H.pct(ins(H).quote, 1)}.</x-ex> Zahlen Sie erst, wenn alle schriftlich zugestimmt haben, und lassen Sie sich den Verzicht auf den Rest bestätigen. Scheitert der Vergleich, ist das zugleich der Einigungsversuch, der vor einer Verbraucherinsolvenz vorgeschrieben ist.`,
    body: (H) => `<h2>Schuldenerlass: so funktioniert der Vergleich</h2>
<p>Ein Erlass ist ein Vertrag: Der Gläubiger verzichtet auf den Rest, wenn Sie den vereinbarten Betrag zahlen. Einseitig gibt es keinen Erlass. Damit kein Gläubiger sich benachteiligt fühlt, bekommt jeder dieselbe Quote.</p>
${plan(H)}
<h2>Wie Sie das Angebot schreiben</h2>
<ul><li>Eine Liste aller Gläubiger mit Forderung und Quote beilegen: Offenheit erhöht die Zustimmung.</li>
<li>Erklären, warum nicht mehr geht: Einkommen, Unterhalt, feste Kosten, und was bei einer Pfändung übrig bliebe.</li>
<li>Eine Frist zur Antwort setzen und schreiben, dass Sie nur zahlen, wenn alle zustimmen.</li>
<li>Die Zustimmung schriftlich mit dem Satz einholen, dass mit der Zahlung alle Ansprüche erledigt sind.</li></ul>
<h2>Was Gläubiger vergleichen</h2>
<p>Was ein Gläubiger bei Lohnpfändung bekäme, folgt aus der Pfändungstabelle (${H.src('zpo850c', '§ 850c ZPO')}, ${H.src('pfbek2026', 'Bekanntmachung 2026')}). Liegt Ihr Einkommen unter dem Freibetrag, ist bei Ihnen nichts zu holen; dann ist auch eine kleine Quote ein gutes Angebot. Ein Nullplan, bei dem Sie nichts zahlen können, ist zulässig, wird aber meist abgelehnt.</p>
<h2>Wenn der Vergleich scheitert</h2>
<p>Eine Verbraucherinsolvenz setzt nach ${H.src('inso305', '§ 305 Abs. 1 Nr. 1 InsO')} einen ernsthaften außergerichtlichen Einigungsversuch auf Grundlage eines Plans voraus, bescheinigt von einer geeigneten Stelle. Lassen Sie den Vergleich deshalb von einer ${H.a('schuldnerberatung', 'Schuldnerberatung')} begleiten. Wie es danach weitergeht, steht unter ${H.a('privatinsolvenz-beantragen', 'Privatinsolvenz beantragen')}.</p>`,
    faqs: (H) => [
      { q: 'Muss ein Gläubiger einem Vergleich zustimmen?', a: `Nein. Außerhalb eines Insolvenzverfahrens kann kein Gläubiger gezwungen werden. Viele stimmen trotzdem zu, wenn die Quote über dem liegt, was eine Pfändung bringen würde, und das Geld sofort fließt. Banken und Inkassounternehmen haben dafür oft feste Regeln; fragen Sie nach.` },
      { q: 'Wie hoch sollte die Quote sein?', a: `Eine feste Untergrenze gibt es nicht. Entscheidend ist der Vergleich mit dem, was der Gläubiger sonst bekäme. Liegt Ihr Einkommen unter dem pfändungsfreien Betrag und haben Sie kein Vermögen, kann schon eine niedrige Quote überzeugen, wenn sie mit einer Einmalzahlung kommt.` },
      { q: 'Was passiert, wenn nur einige Gläubiger zustimmen?', a: `Dann zahlen Sie nicht, wenn Sie den Vergleich von der Zustimmung aller abhängig gemacht haben. Sonst bekommen die Zustimmenden ihr Geld, während die anderen weiter mahnen und vollstrecken können. In einem gerichtlichen Schuldenbereinigungsplan kann das Gericht einzelne Ablehnungen ersetzen, wenn die Mehrheit zustimmt.` },
      { q: 'Muss ich einen Schuldenerlass versteuern?', a: `Als Privatperson in der Regel nicht: Ein Erlass privater Schulden ist kein Einkommen. Anders kann es bei Selbständigen mit betrieblichen Schulden sein, dort entsteht durch den Erlass ein Gewinn. Lassen Sie das in diesem Fall von einem Steuerberater prüfen, bevor Sie zustimmen.` },
    ],
  },
  en: {
    slug: 'debt-settlement-offer',
    nav: 'Settlement offer',
    card: 'How much to offer each creditor in a settlement.',
    title: 'Debt settlement 2026: work out an offer to your creditors',
    description: 'Debt settlement in Germany (Schuldenerlass): the calculator splits what you can pay among all creditors pro rata and compares it with personal insolvency.',
    h1: 'Debt settlement: how much to offer each creditor?',
    intro: 'In the debt settlement calculator, enter how much you can raise and how much you owe. The calculator gives the rate and the offer to each creditor.',
    resume: (H) => `In Germany part of a debt is only written off with the creditor’s consent, through a settlement (<em>Vergleich</em>). The usual approach is an offer to all creditors at the same rate: whatever you can pay as a lump sum or fixed instalments is split in proportion to the claims. Creditors agree when they get more, and sooner, than through garnishment or personal insolvency. <x-ex>Jana can raise ${H.eur(ex(H).vergleich_betrag)}, for example with family help, against ${H.eur(ex(H).gesamtschulden)} of debts. That is a rate of ${H.pct(quote(H), 1)}; she offers the phone company ${H.eur(ex(H).forderung * quote(H), 2)}. In personal insolvency her creditors would probably get ${H.pct(ins(H).quote, 1)} on her income.</x-ex> Pay only once everyone has agreed in writing, and have them confirm they waive the rest. If the settlement fails, it doubles as the out-of-court attempt required before consumer insolvency.`,
    body: (H) => `<h2>Debt settlement: how it works</h2>
<p>A write-off is a contract: the creditor waives the rest when you pay the agreed sum. There is no unilateral write-off. So that no creditor feels short-changed, each gets the same rate.</p>
${plan(H)}
<h2>How to write the offer</h2>
<ul><li>Enclose a list of all creditors with claim and rate: openness wins consent.</li>
<li>Explain why you cannot pay more: income, dependants, fixed costs, and what garnishment would leave.</li>
<li>Set a reply deadline and state you will only pay if everyone agrees.</li>
<li>Get written consent stating that payment settles all claims.</li></ul>
<h2>What creditors compare</h2>
<p>What a creditor would get from wage garnishment follows the garnishment table (${H.src('zpo850c', 's. 850c ZPO')}, ${H.src('pfbek2026', '2026 notice')}). If your income is below the exempt amount, there is nothing to take; then even a small rate is a good offer. A zero plan, where you can pay nothing, is allowed but is usually rejected.</p>
<h2>If the settlement fails</h2>
<p>Consumer insolvency requires under ${H.src('inso305', 's. 305(1) no. 1 InsO')} a genuine out-of-court settlement attempt based on a plan, certified by an approved agency. So have a ${H.a('schuldnerberatung', 'debt-advice service')} handle the settlement. What happens next is under ${H.a('privatinsolvenz-beantragen', 'filing for insolvency')}.</p>`,
    faqs: (H) => [
      { q: 'Does a creditor have to accept a settlement?', a: `No. Outside insolvency proceedings no creditor can be forced. Many still agree when the rate beats what garnishment would bring and the money comes at once. Banks and collection agencies often have set rules for this; ask them before you make the offer.` },
      { q: 'How high should the rate be?', a: `There is no fixed minimum. What matters is the comparison with what the creditor would otherwise get. If your income is below the exempt amount and you have no assets, even a low rate can convince, especially with a lump-sum payment.` },
      { q: 'What if only some creditors agree?', a: `Then you do not pay, if you made the settlement conditional on everyone agreeing. Otherwise those who agree get money while the others keep enforcing. In a court debt-settlement plan, the court can override individual refusals when the majority agrees.` },
      { q: 'Is a debt write-off taxable?', a: `For a private individual, as a rule no: writing off private debts is not income. It can be different for self-employed people with business debts, where a write-off creates a profit. In that case have it checked before you agree.` },
    ],
  },
});
