import { defineGuide, type Helpers } from '../lib/guide-types';

const ex = (H: Helpers) => H.P.exemple.valeurs;
const i = (H: Helpers) => H.P.insolvenz;
const jana = (H: Helpers) => H.M.insolvenzKosten(0, ex(H).glaeubiger, true, i(H).abtretung_jahre);
const tabelle = (H: Helpers) => {
  const de = H.lang === 'de';
  const glaeubiger = [ex(H).glaeubiger, 12, 25, 40];
  return H.table(
    de ? ['Gläubiger', 'Verwalter, mit Stelle', 'Verwalter, ohne Stelle', 'Treuhänder je Jahr, mindestens'] : ['Creditors', 'Administrator, with agency', 'Administrator, without', 'Trustee per year, minimum'],
    glaeubiger.map((n) => [String(n), H.eur(H.M.verwalterMin(n, true)), H.eur(H.M.verwalterMin(n, false)), H.eur(i(H).treuhaender_min_jahr)]),
    de ? 'Mindestvergütungen ohne Umsatzsteuer; mit Stelle = Unterlagen von einer Beratungsstelle oder einem Anwalt vorbereitet' : 'Minimum fees without VAT; with agency = papers prepared by a debt-advice agency or lawyer',
    ['l', 'r', 'r', 'r'],
  );
};

export default defineGuide({
  id: 'privatinsolvenz-beantragen',
  group: 'insolvenz',
  order: 150,
  mini: 'inskosten',
  miniHref: 'privatinsolvenz-dauer',
  tool: 'mini',
  related: ['privatinsolvenz', 'privatinsolvenz-dauer', 'schuldnerberatung', 'schuldenerlass'],
  sources: ['inso305', 'inso4a', 'gkg58', 'gkgkv', 'insvv2', 'insvv13', 'insvv14', 'insvv7'],
  de: {
    slug: 'privatinsolvenz-beantragen',
    nav: 'Antrag und Kosten',
    card: 'Was das Insolvenzverfahren kostet und wie Sie den Antrag stellen.',
    title: 'Privatinsolvenz beantragen 2026: Kosten und Unterlagen',
    description: 'Privatinsolvenz beantragen: Der Rechner nennt Gerichtskosten, Verwalter und Treuhänder und ob Sie die Stundung brauchen. Dazu alle Unterlagen für den Antrag.',
    h1: 'Privatinsolvenz beantragen: Was kostet das Verfahren?',
    intro: 'Bevor Sie Privatinsolvenz beantragen, geben Sie die Zahl der Gläubiger und Ihr Einkommen ein. Der Rechner nennt die Kosten des Verfahrens und ob Sie sie stunden lassen müssen.',
    resume: (H) => `Das Verbraucherinsolvenzverfahren kostet Gerichtsgebühren und die Vergütung des Insolvenzverwalters und später des Treuhänders. Die Gerichtsgebühren richten sich nach dem Wert der Insolvenzmasse; bei kleiner Masse gelten die Mindestwerte. Der Verwalter bekommt einen Anteil der Masse, mindestens aber eine feste Vergütung, die mit der Zahl der Gläubiger steigt und sinkt, wenn eine Beratungsstelle oder ein Anwalt die Unterlagen vorbereitet hat. Der Treuhänder erhält eine Mindestvergütung je Jahr, oder einen Anteil des Geldes, das bei ihm eingeht, wenn das mehr ist. Auf beide kommt Umsatzsteuer. <x-ex>Für Jana mit ${H.num(ex(H).glaeubiger)} Gläubigern und ohne pfändbares Einkommen sind das zusammen etwa ${H.eur(jana(H).gesamt, 2)}.</x-ex> Zahlen müssen Sie das nicht sofort: Wer Restschuldbefreiung beantragt und die Kosten nicht aus seinem Vermögen decken kann, bekommt sie bis zur Befreiung gestundet. Danach kann das Gericht Raten verlangen, wenn das Einkommen reicht. Den Antrag stellen Sie beim Insolvenzgericht am Amtsgericht Ihres Wohnorts, mit amtlichem Formular, Bescheinigung über den gescheiterten Einigungsversuch, Vermögensübersicht und Gläubigerverzeichnis.`,
    body: (H) => `<h2>Privatinsolvenz beantragen: die Kosten</h2>
<p>Die Gerichtsgebühren bemessen sich nach ${H.src('gkg58', '§ 58 GKG')} am Wert der Masse; das ${H.src('gkgkv', 'Kostenverzeichnis')} sieht für den Antrag einen Satz von ${H.num(i(H).gericht_antrag, 1)} und für die Durchführung ${H.num(i(H).gericht_durchfuehrung, 1)} vor. Der Verwalter erhält nach ${H.src('insvv2', '§ 2 InsVV')} ${H.pct(i(H).verwalter_quote, 0)} der ersten ${H.eur(i(H).verwalter_quote_bis)} der Masse, mindestens ${H.eur(i(H).verwalter_min)}; nach ${H.src('insvv13', '§ 13 InsVV')} sinkt dieser Mindestbetrag auf ${H.eur(i(H).verwalter_min_stelle)}, wenn eine geeignete Stelle die Unterlagen erstellt hat. Ab 11 Gläubigern steigt er in beiden Fällen. Den Treuhänder regelt ${H.src('insvv14', '§ 14 InsVV')}: mindestens ${H.eur(i(H).treuhaender_min_jahr)} je Jahr seiner Tätigkeit, sonst ${H.pct(i(H).treuhaender_quote, 0)} der ersten ${H.eur(i(H).treuhaender_quote_bis)}, die bei ihm eingehen; verteilt er Geld an mehr als 5 Gläubiger, erhöht sich der Mindestbetrag je 5 Gläubiger um ${H.eur(i(H).treuhaender_plus_5)}. Die Umsatzsteuer regelt  ${H.src('insvv7', '§ 7 InsVV')}.</p>
${tabelle(H)}
<h2>Stundung der Kosten</h2>
<p>Nach ${H.src('inso4a', '§ 4a InsO')} werden die Kosten auf Antrag bis zur Erteilung der Restschuldbefreiung gestundet, wenn Ihr Vermögen voraussichtlich nicht reicht. Sie müssen erklären, dass kein Versagungsgrund wegen einer Verurteilung für eine Insolvenzstraftat vorliegt. Auf Antrag wird Ihnen auch ein Anwalt beigeordnet, wenn das erforderlich erscheint.</p>
<h2>Die Unterlagen</h2>
<p>${H.src('inso305', '§ 305 Abs. 1 InsO')} verlangt mit dem Antrag:</p>
<ul><li>die Bescheinigung einer geeigneten Person oder Stelle, dass ein Einigungsversuch in den letzten ${H.num(i(H).bescheinigung_monate)} Monaten vor dem Antrag erfolglos war;</li>
<li>den Antrag auf Restschuldbefreiung oder die Erklärung, dass Sie keine wollen;</li>
<li>ein Vermögensverzeichnis, eine Vermögensübersicht, ein Verzeichnis der Gläubiger und Forderungen;</li>
<li>einen Schuldenbereinigungsplan.</li></ul>
<p>Die amtlichen Formulare bekommen Sie bei der ${H.a('schuldnerberatung', 'Schuldnerberatung')} oder beim Amtsgericht. Zuständig ist das Insolvenzgericht, in dessen Bezirk Sie wohnen. Wie lange es dauert, zeigt ${H.a('privatinsolvenz-dauer', 'Dauer der Privatinsolvenz')}.</p>`,
    faqs: (H) => [
      { q: 'Kann ich die Privatinsolvenz ohne Geld beantragen?', a: `Ja. Mit dem Antrag auf Restschuldbefreiung beantragen Sie die Stundung der Verfahrenskosten. Das Gericht prüft, ob Ihr Vermögen reicht; reicht es nicht, zahlen Sie während des Verfahrens nichts. Nach der Befreiung kann das Gericht die gestundeten Kosten in Raten verlangen, wenn Ihr Einkommen das zulässt.` },
      { q: 'Brauche ich einen Anwalt für den Antrag?', a: `Nein. Eine anerkannte Schuldnerberatungsstelle kann den Einigungsversuch begleiten, die Bescheinigung ausstellen und beim Ausfüllen der Formulare helfen, kostenlos. Ein Anwalt ist sinnvoll bei Selbständigkeit, Immobilien oder Streit über einzelne Forderungen. Seine Kosten fallen dann zusätzlich neben den Verfahrenskosten an, wenn er nicht beigeordnet wird.` },
      { q: 'Wie alt darf die Bescheinigung über den Einigungsversuch sein?', a: `Der Einigungsversuch muss innerhalb der letzten sechs Monate vor dem Antrag gescheitert sein. Ist die Bescheinigung älter, müssen Sie einen neuen Versuch unternehmen. Planen Sie deshalb den Antrag zeitnah nach dem Scheitern und lassen Sie sich die Unterlagen gleich vollständig vorbereiten.` },
      { q: 'Was passiert, wenn ich einen Gläubiger vergesse?', a: `Ein Gläubiger, der nicht im Verzeichnis steht, kann seine Forderung trotzdem anmelden, und auch ohne Anmeldung wird sie in der Regel von der Restschuldbefreiung erfasst. Vorsätzlich oder grob fahrlässig unvollständige Angaben sind aber ein Versagungsgrund. Sammeln Sie deshalb alle Briefe und fordern Sie eine Schufa-Datenkopie an.` },
    ],
  },
  en: {
    slug: 'filing-for-insolvency',
    nav: 'Filing and costs',
    card: 'What the insolvency procedure costs and how to file.',
    title: 'Filing for insolvency 2026: costs and documents in Germany',
    description: 'Filing for personal insolvency in Germany: the calculator gives court, administrator and trustee costs and whether you need a deferral, plus the documents.',
    h1: 'Filing for insolvency: what does the procedure cost?',
    intro: 'In the filing for insolvency calculator, enter the number of creditors and your income. The calculator gives the procedure costs and whether you need to have them deferred.',
    resume: (H) => `Consumer insolvency proceedings in Germany cost court fees and the fees of the insolvency administrator and later the trustee. Court fees depend on the value of the estate; with a small estate the minimums apply. The administrator gets a share of the estate, but at least a fixed fee that rises with the number of creditors and is lower when a debt-advice agency or lawyer prepared the papers. The trustee gets a minimum fee per year, or a share of the money received if that is more. VAT is added to both. <x-ex>For Jana, with ${H.num(ex(H).glaeubiger)} creditors and no seizable income, that comes to about ${H.eur(jana(H).gesamt, 2)} in all.</x-ex> You need not pay it now: anyone applying for discharge who cannot cover the costs from their assets has them deferred until discharge. Afterwards the court can ask for instalments if income allows. You file with the insolvency court at the local court where you live, using the official form, the certificate of the failed settlement attempt, a statement of assets and a list of creditors.`,
    body: (H) => `<h2>Filing for insolvency: the costs</h2>
<p>Court fees are based on the value of the estate under ${H.src('gkg58', 's. 58 GKG')}; the ${H.src('gkgkv', 'fee schedule')} sets a rate of ${H.num(i(H).gericht_antrag, 1)} for the petition and ${H.num(i(H).gericht_durchfuehrung, 1)} for conducting the proceedings. The administrator receives under ${H.src('insvv2', 's. 2 InsVV')} ${H.pct(i(H).verwalter_quote, 0)} of the first ${H.eur(i(H).verwalter_quote_bis)} of the estate, at least ${H.eur(i(H).verwalter_min)}; under ${H.src('insvv13', 's. 13 InsVV')} that minimum drops to ${H.eur(i(H).verwalter_min_stelle)} if an approved agency prepared the papers. From 11 creditors it rises in both cases. The trustee is covered by ${H.src('insvv14', 's. 14 InsVV')}: at least ${H.eur(i(H).treuhaender_min_jahr)} per year of work, otherwise ${H.pct(i(H).treuhaender_quote, 0)} of the first ${H.eur(i(H).treuhaender_quote_bis)} received; if money is shared among more than 5 creditors, the minimum rises by ${H.eur(i(H).treuhaender_plus_5)} per 5 creditors. VAT is covered by ${H.src('insvv7', 's. 7 InsVV')}.</p>
${tabelle(H)}
<h2>Deferral of costs</h2>
<p>Under ${H.src('inso4a', 's. 4a InsO')} the costs are deferred on application until discharge is granted, if your assets are unlikely to cover them. You must declare that there is no ground for refusal based on a conviction for an insolvency offence. On application, a lawyer can also be assigned to you if that appears necessary.</p>
<h2>The documents</h2>
<p>${H.src('inso305', 's. 305(1) InsO')} requires with the petition:</p>
<ul><li>a certificate from an approved person or agency that a settlement attempt failed within the ${H.num(i(H).bescheinigung_monate)} months before the petition;</li>
<li>the application for discharge, or a statement that you do not want one;</li>
<li>a list of assets, a summary of assets, and a list of creditors and claims;</li>
<li>a debt-settlement plan.</li></ul>
<p>The official forms are available from ${H.a('schuldnerberatung', 'debt-advice services')} or the local court. The insolvency court for the district where you live is competent. How long it lasts is under ${H.a('privatinsolvenz-dauer', 'insolvency duration')}.</p>`,
    faqs: (H) => [
      { q: 'Can I file for insolvency with no money?', a: `Yes. With the application for discharge you apply to have the procedure costs deferred. The court checks whether your assets are enough; if not, you pay nothing during the proceedings. After discharge the court can ask for the deferred costs in instalments if your income allows.` },
      { q: 'Do I need a lawyer to file?', a: `No. An approved debt-advice agency can handle the settlement attempt, issue the certificate and help fill in the forms, free of charge. A lawyer makes sense with self-employment, property or disputes over particular claims. The lawyer’s fees then come on top of the procedure costs.` },
      { q: 'How old may the certificate of the settlement attempt be?', a: `The settlement attempt must have failed within the six months before the petition. If the certificate is older, you must make a new attempt. So plan to file soon after the failure and have the documents prepared in full straight away.` },
      { q: 'What if I forget a creditor?', a: `A creditor not on the list can still file its claim, and even without filing the claim is normally covered by the discharge. But deliberately or grossly negligently incomplete information is a ground for refusal. So collect every letter and request a Schufa data copy.` },
    ],
  },
});
