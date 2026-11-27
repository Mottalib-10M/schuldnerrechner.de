import { defineGuide, type Helpers } from '../lib/guide-types';

const ex = (H: Helpers) => H.P.exemple.valeurs;
const jana = (H: Helpers) => H.M.vermoegensauskunft(ex(H).va_abgabe, 'HH');
const folgen = (H: Helpers) => {
  const de = H.lang === 'de';
  const rows = de
    ? [['Nicht zum Termin erschienen oder Auskunft verweigert', 'Eintragungsanordnung sofort; Haftbefehl zur Erzwingung möglich'], ['Auskunft zeigt: Vollstreckung reicht offensichtlich nicht', 'Eintragungsanordnung sofort möglich'], ['Auskunft abgegeben, Zahlung nicht binnen eines Monats nachgewiesen', 'Eintragungsanordnung nach Ablauf des Monats'], ['Festgesetzter Zahlungsplan wird eingehalten', 'keine Eintragung, solange der Plan läuft']]
    : [['Did not attend or refused to give the statement', 'Entry order at once; arrest warrant to compel possible'], ['Statement shows enforcement obviously cannot succeed', 'Entry order possible at once'], ['Statement given, payment not proved within one month', 'Entry order once the month has run'], ['Payment plan set and kept to', 'no entry while the plan runs']];
  return H.table(de ? ['Lage', 'Folge'] : ['Situation', 'Consequence'], rows, de ? 'Wann der Gerichtsvollzieher die Eintragung ins Schuldnerverzeichnis anordnet' : 'When the bailiff orders entry in the debtor register', ['l', 'l']);
};

export default defineGuide({
  id: 'vermoegensauskunft',
  group: 'vollstreckung',
  order: 90,
  mini: 'va',
  miniHref: 'schuldnerverzeichnis',
  tool: 'mini',
  related: ['schuldnerverzeichnis', 'gerichtsvollzieher', 'schufa-eintrag-loeschen', 'zwangsvollstreckung'],
  sources: ['zpo802c', 'zpo802d', 'zpo882c', 'zpo882d', 'zpo882e', 'zpo802b', 'gvkostg'],
  de: {
    slug: 'vermoegensauskunft',
    nav: 'Vermögensauskunft',
    card: 'Bis wann Sie nach der Vermögensauskunft zahlen müssen, um den Eintrag zu vermeiden.',
    title: 'Vermögensauskunft 2026: Zahlungsfrist, Kosten und Eintrag',
    description: 'Vermögensauskunft abgegeben? Der Rechner nennt den Tag, bis zu dem Sie die Zahlung nachweisen müssen, die Sperrfrist von zwei Jahren und die Gebühr. Mit Folgen.',
    h1: 'Vermögensauskunft: bis wann zahlen, um den Eintrag zu vermeiden?',
    intro: 'Geben Sie den Tag ein, an dem Sie die Vermögensauskunft abgegeben haben. Der Rechner nennt die Frist für die Zahlung, die Sperrfrist und die Gebühr.',
    resume: (H) => `Bei der Vermögensauskunft legen Sie dem Gerichtsvollzieher alle Einnahmen, Konten, Forderungen und Wertgegenstände offen und versichern die Richtigkeit an Eides statt. Der Gläubiger bekommt eine Abschrift und weiß dann, wo eine Pfändung lohnt. Die Gebühr des Gerichtsvollziehers beträgt ${H.eur(H.P.gv.va, 2)}, und sie kommt auf Ihre Schuld. Nach der Abgabe haben Sie einen Monat, um dem Gerichtsvollzieher nachzuweisen, dass der Gläubiger vollständig bezahlt ist; sonst ordnet er die Eintragung ins Schuldnerverzeichnis an. Zeigt Ihre Auskunft, dass eine Vollstreckung offensichtlich nicht zur vollen Befriedigung führt, darf er die Eintragung sogar sofort anordnen. <x-ex>Jana hat ihre Auskunft am ${H.date(ex(H).va_abgabe)} abgegeben; der Nachweis muss bis ${H.date(jana(H).zahlenBis)} vorliegen. Eine neue Vermögensauskunft kann für ${H.num(H.P.frist.va_sperre_jahre)} Jahre nicht verlangt werden, bis ${H.date(jana(H).sperreBis)}, außer Ihre Verhältnisse haben sich wesentlich geändert.</x-ex> Ein Ratenplan mit dem Gerichtsvollzieher, den Sie einhalten, verhindert die Eintragung.`,
    body: (H) => `<h2>Vermögensauskunft: Pflicht und Inhalt</h2>
<p>Nach ${H.src('zpo802c', '§ 802c ZPO')} müssen Sie auf Verlangen des Gerichtsvollziehers Auskunft über Ihr Vermögen geben: Arbeitgeber, Konten, Versicherungen, Fahrzeuge, Forderungen gegen Dritte, auch Schenkungen der letzten Jahre. Falsche Angaben sind strafbar. Wer zum Termin nicht erscheint, riskiert einen Haftbefehl zur Erzwingung der Auskunft.</p>
<h2>Die Frist von einem Monat</h2>
${folgen(H)}
<p>Die Regeln stehen in ${H.src('zpo882c', '§ 882c Abs. 1 ZPO')}. Der Nachweis geht an den Gerichtsvollzieher, am besten mit einer schriftlichen Bestätigung des Gläubigers. Gelöscht wird ein Eintrag nach ${H.src('zpo882e', '§ 882e ZPO')} drei Jahre nach der Eintragungsanordnung, siehe ${H.a('schuldnerverzeichnis', 'Löschung im Schuldnerverzeichnis')}.</p>
<h2>Zwei Jahre Ruhe, mit Ausnahmen</h2>
<p>Nach ${H.src('zpo802d', '§ 802d Abs. 1 ZPO')} müssen Sie innerhalb von ${H.num(H.P.frist.va_sperre_jahre)} Jahren keine neue Auskunft geben, es sei denn, ein Gläubiger macht glaubhaft, dass sich Ihre Vermögensverhältnisse wesentlich geändert haben, etwa durch eine neue Arbeit. Andere Gläubiger bekommen in dieser Zeit eine Abschrift der vorhandenen Auskunft.</p>
<h2>Ratenplan statt Eintrag</h2>
<p>Ein vom Gerichtsvollzieher festgesetzter Zahlungsplan nach ${H.src('zpo802b', '§ 802b ZPO')} hält die Eintragung auf, solange er nicht hinfällig wird. Bieten Sie realistische Raten an. Die Gebühr steht im ${H.src('gvkostg', 'Kostenverzeichnis des GvKostG')}.</p>`,
    faqs: (H) => [
      { q: 'Was passiert, wenn ich die Vermögensauskunft verweigere?', a: `Der Gerichtsvollzieher ordnet dann sofort die Eintragung ins Schuldnerverzeichnis an, und der Gläubiger kann beim Amtsgericht einen Haftbefehl beantragen. Die Haft dient nur dazu, die Auskunft zu erzwingen, und endet, sobald Sie sie abgeben. Verweigern bringt also keinen Vorteil, nur mehr Kosten und den Eintrag.` },
      { q: 'Erfährt mein Arbeitgeber von der Vermögensauskunft?', a: `Nicht direkt durch die Auskunft. Der Gläubiger erfährt aber, wo Sie arbeiten, und kann danach Ihren Lohn pfänden lassen. Dann bekommt Ihr Arbeitgeber einen Pfändungsbeschluss und muss den pfändbaren Teil abführen. Ein Ratenplan vor der Lohnpfändung erspart Ihnen das oft.` },
      { q: 'Muss ich auch Vermögen meines Partners angeben?', a: `Nein, nur Ihr eigenes. Gemeinsame Konten und Gegenstände, die Ihnen gemeinsam gehören, gehören aber dazu. Unterhalt, den Sie bekommen oder zahlen, und die Personen, denen Sie Unterhalt leisten, geben Sie an, weil sie für den pfändungsfreien Betrag bei einer späteren Lohnpfändung zählen und ihn erhöhen.` },
      { q: 'Kann ich nach der Auskunft noch etwas gegen den Eintrag tun?', a: `Ja. Zahlen Sie innerhalb eines Monats vollständig und weisen Sie das dem Gerichtsvollzieher nach, oder vereinbaren Sie einen Zahlungsplan. Gegen eine Eintragungsanordnung, die zu Unrecht ergeht, können Sie innerhalb von zwei Wochen nach ihrer Bekanntgabe Widerspruch beim zuständigen Vollstreckungsgericht einlegen.` },
    ],
  },
  en: {
    slug: 'statement-of-assets',
    nav: 'Statement of assets',
    card: 'By when to pay after the statement of assets to avoid the register.',
    title: 'Statement of assets 2026: deadline, cost and register entry',
    description: 'Gave a statement of assets (Vermögensauskunft)? The calculator gives the day by which to prove payment, the two-year bar and the bailiff’s fee, and what next.',
    h1: 'Statement of assets: pay by when to avoid the register?',
    intro: 'In the statement of assets calculator, enter the day you gave the statement of assets. The calculator gives the payment deadline, the two-year bar and the bailiff’s fee, and what next.',
    resume: (H) => `With a statement of assets (<em>Vermögensauskunft</em>) you disclose to the bailiff all income, accounts, claims and valuables and confirm it in lieu of an oath. The creditor receives a copy and then knows where seizure is worthwhile. The bailiff’s fee is ${H.eur(H.P.gv.va, 2)}, and it is added to your debt. After giving it you have one month to prove to the bailiff that the creditor has been paid in full; otherwise the bailiff orders entry in the debtor register. If your statement shows that enforcement obviously cannot pay the creditor in full, the entry can even be ordered at once. <x-ex>Jana gave her statement on ${H.date(ex(H).va_abgabe)}; proof must be in by ${H.date(jana(H).zahlenBis)}. A new statement cannot be demanded for ${H.num(H.P.frist.va_sperre_jahre)} years, until ${H.date(jana(H).sperreBis)}, unless your situation has changed substantially.</x-ex> A payment plan with the bailiff that you keep to prevents the entry.`,
    body: (H) => `<h2>Statement of assets: duty and content</h2>
<p>Under ${H.src('zpo802c', 's. 802c ZPO')} you must disclose your assets when the bailiff requires it: employer, accounts, insurance, vehicles, claims against others, and gifts made in recent years. False statements are a criminal offence. Failing to attend risks an arrest warrant to compel the statement.</p>
<h2>The one-month period</h2>
${folgen(H)}
<p>The rules are in ${H.src('zpo882c', 's. 882c(1) ZPO')}. Proof goes to the bailiff, ideally with written confirmation from the creditor. An entry is deleted under ${H.src('zpo882e', 's. 882e ZPO')} three years after the entry order: see ${H.a('schuldnerverzeichnis', 'deletion from the debtor register')}.</p>
<h2>Two years’ peace, with exceptions</h2>
<p>Under ${H.src('zpo802d', 's. 802d(1) ZPO')} you need not give a new statement within ${H.num(H.P.frist.va_sperre_jahre)} years, unless a creditor shows your circumstances have changed substantially, such as a new job. Other creditors receive a copy of the existing statement in that time.</p>
<h2>Payment plan instead of an entry</h2>
<p>A payment plan set by the bailiff under ${H.src('zpo802b', 's. 802b ZPO')} holds back the entry as long as it does not lapse. Offer realistic instalments. The fee is in the ${H.src('gvkostg', 'GvKostG schedule')}.</p>`,
    faqs: (H) => [
      { q: 'What happens if I refuse to give the statement?', a: `The bailiff then orders entry in the debtor register at once, and the creditor can apply to the local court for an arrest warrant. Detention only serves to compel the statement and ends as soon as you give it. Refusing therefore brings no advantage, only more costs and the entry.` },
      { q: 'Will my employer learn about the statement?', a: `Not directly from the statement. But the creditor learns where you work and can then have your wages garnished. Your employer then receives a garnishment order and must pay over the seizable part. A payment plan before wage garnishment often spares you this.` },
      { q: 'Must I declare my partner’s assets?', a: `No, only your own. Joint accounts and items you own jointly are included, though. You also declare maintenance you receive or pay and the people you support, because they count towards, and raise, the amount exempt from any later wage garnishment.` },
      { q: 'Can I still do anything about the entry after the statement?', a: `Yes. Pay in full within one month and prove it to the bailiff, or agree a payment plan. Against an entry order made wrongly you can lodge an objection with the competent enforcement court within two weeks of being notified of it.` },
    ],
  },
});
