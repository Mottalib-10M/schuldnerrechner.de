import { defineGuide, type Helpers } from '../lib/guide-types';

const ex = (H: Helpers) => H.P.exemple.valeurs;
const jana = (H: Helpers) => H.M.insolvenzZahlung(ex(H).netto, ex(H).unterhalt, ex(H).glaeubiger, ex(H).gesamtschulden);
const tabelle = (H: Helpers) => {
  const de = H.lang === 'de';
  const f = H.P.pfaendung['2026'];
  const einkommen = [ex(H).netto, f.grund + f.erste + f.weitere * 2 + f.grund / 2, f.max / 1.5, f.max].sort((a, b) => a - b);
  return H.table(
    de ? ['Netto im Monat', 'Ohne Unterhalt', '1 Person', '2 Personen', '3 Personen'] : ['Net a month', 'No dependants', '1 dependant', '2 dependants', '3 dependants'],
    einkommen.map((n) => { const r = Math.floor(n / 10) * 10; return [H.eur(r), ...[0, 1, 2, 3].map((k) => H.eur(H.M.pfaendbar(r, k), 2))]; }),
    de ? 'Pfändbarer Betrag pro Monat ab 1. Juli 2026: das geht in der Insolvenz an den Treuhänder' : 'Seizable amount per month from 1 July 2026: this goes to the trustee in insolvency',
    ['l', 'r', 'r', 'r', 'r'],
  );
};

export default defineGuide({
  id: 'privatinsolvenz',
  group: 'insolvenz',
  order: 140,
  mini: 'insolvenzrate',
  miniHref: 'privatinsolvenz-beantragen',
  tool: 'mini',
  related: ['privatinsolvenz-beantragen', 'privatinsolvenz-dauer', 'restschuldbefreiung', 'schuldenerlass'],
  sources: ['zpo850c', 'pfbek2026', 'inso287', 'inso295', 'inso305', 'inso36'],
  de: {
    slug: 'privatinsolvenz',
    nav: 'Privatinsolvenz: was bleibt',
    card: 'Was Ihnen in der Privatinsolvenz bleibt und was die Gläubiger bekommen.',
    title: 'Privatinsolvenz 2026: Was bleibt mir? Rechner und Ablauf',
    description: 'Privatinsolvenz: Der Rechner zeigt, was Ihnen im Monat bleibt, was an den Treuhänder geht und welche Quote Ihre Gläubiger in drei Jahren erhalten. Mit Ablauf.',
    h1: 'Privatinsolvenz: Was bleibt Ihnen, was bekommen die Gläubiger?',
    intro: 'Im Privatinsolvenz-Rechner geben Sie Ihr Nettoeinkommen, die Zahl der Unterhaltsberechtigten und Ihre Schulden ein. Der Rechner zeigt, was Ihnen bleibt und was die Gläubiger erhalten.',
    resume: (H) => `In der Privatinsolvenz, genauer der Verbraucherinsolvenz, treten Sie für ${H.num(H.P.insolvenz.abtretung_jahre)} Jahre den pfändbaren Teil Ihres Einkommens an einen Treuhänder ab. Was darüber hinaus bleibt, gehört Ihnen. Der pfändungsfreie Betrag richtet sich nach der Pfändungstabelle: Ab dem 1. Juli 2026 bleiben ohne Unterhaltspflicht mindestens ${H.eur(H.M.freibetrag(0), 2)} im Monat frei, mit einem Kind ${H.eur(H.M.freibetrag(1), 2)}. Aus dem abgetretenen Geld werden zuerst die Verfahrenskosten bezahlt, der Rest wird an die Gläubiger verteilt. <x-ex>Jana verdient ${H.eur(ex(H).netto)} netto und hat ein Kind; bei ihr ist nichts pfändbar, sie behält ihr ganzes Einkommen, und ihre Gläubiger erhalten aus dem Einkommen nichts. Die Kosten werden gestundet.</x-ex> Nach Ablauf der Frist erteilt das Gericht die Restschuldbefreiung, wenn Sie Ihre Pflichten erfüllt haben: arbeiten oder sich um Arbeit bemühen, jeden Umzug und Arbeitswechsel melden, Erbschaften zur Hälfte abgeben. Vor dem Antrag steht ein ernsthafter Versuch, sich mit allen Gläubigern außergerichtlich zu einigen.`,
    body: (H) => `<h2>Privatinsolvenz: was Ihnen bleibt</h2>
<p>Der Treuhänder erhält nur den pfändbaren Teil des Einkommens nach ${H.src('zpo850c', '§ 850c ZPO')} und der ${H.src('pfbek2026', 'Bekanntmachung 2026')}. Die Freibeträge ändern sich jedes Jahr zum 1. Juli; die Werte ab 1. Juli 2027 sind noch nicht veröffentlicht. Unpfändbare Gegenstände bleiben nach ${H.src('inso36', '§ 36 InsO')} ebenfalls bei Ihnen.</p>
${tabelle(H)}
<p>Für Jana: pfändbar sind ${H.eur(jana(H).monat, 2)} im Monat, in ${H.num(jana(H).monate)} Monaten ${H.eur(jana(H).masse, 2)}. Die Verfahrenskosten von etwa ${H.eur(jana(H).kosten, 2)} werden gestundet.</p>
<h2>Der Ablauf in fünf Schritten</h2>
<ol><li>Außergerichtlicher Einigungsversuch mit allen Gläubigern auf Grundlage eines Plans, bescheinigt nach ${H.src('inso305', '§ 305 InsO')}. Siehe ${H.a('schuldenerlass', 'Vergleich anbieten')}.</li>
<li>Antrag beim Insolvenzgericht mit Vermögensübersicht, Gläubigerliste und Antrag auf Restschuldbefreiung: ${H.a('privatinsolvenz-beantragen', 'Privatinsolvenz beantragen')}.</li>
<li>Eröffnung des Verfahrens; ab jetzt dürfen einzelne Gläubiger nicht mehr vollstrecken.</li>
<li>Abtretungsfrist von ${H.num(H.P.insolvenz.abtretung_jahre)} Jahren ab Eröffnung (${H.src('inso287', '§ 287 Abs. 2 InsO')}).</li>
<li>${H.a('restschuldbefreiung', 'Restschuldbefreiung')}: Die übrigen Schulden sind erlassen, mit wenigen Ausnahmen.</li></ol>
<h2>Ihre Pflichten</h2>
<p>Die Obliegenheiten stehen in ${H.src('inso295', '§ 295 InsO')}: eine angemessene Arbeit ausüben oder sich darum bemühen, keine zumutbare Arbeit ablehnen, Erbschaften zur Hälfte herausgeben, jeden Wechsel von Wohnort oder Arbeit melden, keine Zahlungen an einzelne Gläubiger leisten. Wer dagegen verstößt, riskiert die Versagung.</p>`,
    faqs: (H) => [
      { q: 'Lohnt sich die Privatinsolvenz, wenn bei mir nichts zu pfänden ist?', a: `Gerade dann. Liegt Ihr Einkommen unter dem pfändungsfreien Betrag, zahlen Sie in der Insolvenz nichts an die Gläubiger, und die Kosten werden gestundet. Nach drei Jahren sind Sie die Schulden trotzdem los, wenn Sie Ihre Pflichten erfüllen. Ohne Insolvenz bleiben Schulden mit einem Titel dagegen bis zu dreißig Jahre durchsetzbar.` },
      { q: 'Darf ich während der Privatinsolvenz ein Konto haben?', a: `Ja. Sie behalten Ihr Girokonto, das als Pfändungsschutzkonto geführt werden sollte. Das Guthaben bis zum Freibetrag steht Ihnen zu. Neue Kredite oder einen Dispo werden Sie in dieser Zeit kaum bekommen, und neue Schulden fallen nicht unter die Restschuldbefreiung. Machen Sie deshalb keine neuen Schulden.` },
      { q: 'Was passiert mit meiner Wohnung und meinem Auto?', a: `Eine Mietwohnung behalten Sie; der Treuhänder kann aber erklären, dass Mietschulden nach einer Frist nicht mehr aus der Masse bezahlt werden. Ein Auto, das Sie für die Arbeit brauchen und das keinen hohen Wert hat, bleibt meist bei Ihnen. Ein wertvolles Auto kann verwertet werden.` },
      { q: 'Muss ich Lohnerhöhungen abgeben?', a: `Nur den Teil, der über dem pfändungsfreien Betrag liegt, und davon nur den gesetzlichen Anteil. Steigt Ihr Einkommen, steigt auch der Betrag an den Treuhänder. Melden Sie jede Änderung von Einkommen, Arbeit und Unterhaltspflichten, denn das Verschweigen kann die Restschuldbefreiung kosten.` },
    ],
  },
  en: {
    slug: 'personal-insolvency',
    nav: 'Insolvency: what you keep',
    card: 'What you keep in personal insolvency and what creditors get.',
    title: 'Personal insolvency 2026: what you keep, step by step',
    description: 'Personal insolvency in Germany: the calculator shows what you keep each month, what goes to the trustee and what share creditors get over three years.',
    h1: 'Personal insolvency: what do you keep, what do creditors get?',
    intro: 'In the personal insolvency calculator, enter your net income, the number of people you support and your debts. The calculator shows what you keep and what the creditors receive.',
    resume: (H) => `In German personal insolvency (<em>Privatinsolvenz</em>, formally consumer insolvency) you assign the seizable part of your income to a trustee for ${H.num(H.P.insolvenz.abtretung_jahre)} years. Everything above that stays yours. The exempt amount follows the garnishment table: from 1 July 2026 at least ${H.eur(H.M.freibetrag(0), 2)} a month stays free with no dependants, and ${H.eur(H.M.freibetrag(1), 2)} with one child. The assigned money first pays the procedure costs; the rest is shared among the creditors. <x-ex>Jana earns ${H.eur(ex(H).netto)} net and has one child; nothing of hers is seizable, she keeps her whole income, and her creditors get nothing from it. The costs are deferred.</x-ex> When the period ends the court grants debt discharge if you have met your duties: work or seek work, report every move and job change, hand over half of any inheritance. Before applying, you must seriously try to reach an out-of-court settlement with all creditors.`,
    body: (H) => `<h2>Personal insolvency: what you keep</h2>
<p>The trustee only receives the seizable part of income under ${H.src('zpo850c', 's. 850c ZPO')} and the ${H.src('pfbek2026', '2026 notice')}. The exempt amounts change every 1 July; the values from 1 July 2027 are not yet published. Exempt belongings also stay with you under ${H.src('inso36', 's. 36 InsO')}.</p>
${tabelle(H)}
<p>For Jana: ${H.eur(jana(H).monat, 2)} a month is seizable, ${H.eur(jana(H).masse, 2)} over ${H.num(jana(H).monate)} months. The procedure costs of about ${H.eur(jana(H).kosten, 2)} are deferred.</p>
<h2>The procedure in five steps</h2>
<ol><li>An out-of-court settlement attempt with all creditors based on a plan, certified under ${H.src('inso305', 's. 305 InsO')}. See ${H.a('schuldenerlass', 'settlement offer')}.</li>
<li>Petition to the insolvency court with a statement of assets, list of creditors and application for discharge: ${H.a('privatinsolvenz-beantragen', 'filing for insolvency')}.</li>
<li>Opening of proceedings; from now on individual creditors may no longer enforce.</li>
<li>Assignment period of ${H.num(H.P.insolvenz.abtretung_jahre)} years from opening (${H.src('inso287', 's. 287(2) InsO')}).</li>
<li>${H.a('restschuldbefreiung', 'Debt discharge')}: the remaining debts are written off, with few exceptions.</li></ol>
<h2>Your duties</h2>
<p>The duties are in ${H.src('inso295', 's. 295 InsO')}: hold suitable work or try to find it, not turn down reasonable work, hand over half of any inheritance, report every change of address or job, and make no payments to individual creditors. Breaches risk refusal of discharge.</p>`,
    faqs: (H) => [
      { q: 'Is personal insolvency worth it if nothing of mine can be seized?', a: `Especially then. If your income is below the exempt amount, you pay creditors nothing during insolvency and the costs are deferred. After three years you are still free of the debts if you meet your duties. Without insolvency, debts backed by a court title remain enforceable for up to thirty years.` },
      { q: 'May I keep a bank account during insolvency?', a: `Yes. You keep your current account, which should be run as a garnishment-protected account. The balance up to the exempt amount is yours. You will hardly get new loans or an overdraft in this time, and new debts are not covered by the discharge.` },
      { q: 'What happens to my flat and my car?', a: `You keep a rented flat; the trustee can, however, declare that rent arrears after a notice period will not be paid from the estate. A car you need for work and that is not worth much usually stays with you. A valuable car can be sold.` },
      { q: 'Do I have to hand over pay rises?', a: `Only the part above the exempt amount, and only the statutory share of that. If your income rises, so does the amount going to the trustee. Report every change of income, job and dependants, because concealing it can cost you the discharge.` },
    ],
  },
});
