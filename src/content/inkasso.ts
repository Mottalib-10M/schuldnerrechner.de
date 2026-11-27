import { defineGuide, type Helpers } from '../lib/guide-types';

// Beispiel: Janas Handyrechnung (params.exemple). Zahlen kommen aus params und dem Motor.
const ex = (H: Helpers) => H.P.exemple.valeurs;
const fall = (H: Helpers) => {
  const f = ex(H).forderung;
  return { f, einfach: H.M.inkassoMax(f, 'einfach', false), unbestritten: H.M.inkassoMax(f, 'unbestritten', false), bestritten: H.M.inkassoMax(f, 'bestritten', false) };
};
const tabelle = (H: Helpers) => {
  const de = H.lang === 'de';
  const werte = [ex(H).forderung, H.P.rvg.bis * 2, H.P.rvg.stufen[0][0] * 2.5];
  return H.table(
    de ? ['Forderung', 'Nach erstem Schreiben bezahlt', 'Nicht bestritten', 'Bestritten, schwierig'] : ['Claim', 'Paid after first letter', 'Not disputed', 'Disputed, complex'],
    werte.map((w) => [H.eur(w), H.eur(H.M.inkassoMax(w, 'einfach', false).gesamt, 2), H.eur(H.M.inkassoMax(w, 'unbestritten', false).gesamt, 2), H.eur(H.M.inkassoMax(w, 'bestritten', false).gesamt, 2)]),
    de ? 'Höchstbetrag der Inkassogebühren mit Auslagenpauschale, ohne Umsatzsteuer, gerechnet mit dem Motor dieser Seite' : 'Maximum collection fees including flat-rate expenses, without VAT, computed with this site’s engine',
    ['l', 'r', 'r', 'r'],
  );
};

export default defineGuide({
  id: 'inkasso',
  group: 'inkasso',
  order: 10,
  mini: 'inkasso',
  miniHref: 'verjaehrung-rechnung',
  tool: 'mini',
  related: ['verjaehrung-rechnung', 'verzugszinsen', 'mahnbescheid', 'schuldnerberatung'],
  sources: ['rdg13e', 'rdg13a', 'rdg13f', 'rdg13h', 'rvg13', 'rvgvv', 'rvgtab', 'ustg12'],
  de: {
    slug: 'inkasso',
    nav: 'Inkassokosten prüfen',
    card: 'Wie viel ein Inkassobüro Ihnen höchstens berechnen darf.',
    title: 'Inkasso 2026: Sind die Inkassokosten zu hoch? Rechner',
    description: 'Inkassokosten prüfen: Der Rechner zeigt den gesetzlichen Höchstbetrag nach RVG für Ihre Forderung und was Sie zu viel zahlen sollen. Mit Beispiel und Quellen.',
    h1: 'Inkasso: Wie viel darf das Inkassobüro verlangen?',
    intro: 'Im Inkasso-Rechner geben Sie die offene Forderung und die verlangten Gebühren ein. Der Rechner zeigt den Höchstbetrag, den das Gesetz erlaubt, und was darüber liegt.',
    resume: (H) => {
      const x = fall(H);
      return `Ein Inkassobüro darf von Ihnen nicht verlangen, was es will. Erstattungsfähig sind seine Kosten nur bis zu dem Betrag, den ein Rechtsanwalt für dieselbe Arbeit bekäme. Maßgeblich ist die Gebühr nach dem Rechtsanwaltsvergütungsgesetz, berechnet auf die offene Hauptforderung, ohne Zinsen und Kosten. Für ein normales Inkasso ohne Streit liegt der Satz bei ${H.num(H.P.inkasso.satz_unbestritten, 1)}, zahlen Sie schon auf das erste Schreiben, bei ${H.num(H.P.inkasso.satz_einfach, 1)}. Bis ${H.num(H.P.inkasso.satz_max, 1)} geht es nur, wenn der Fall besonders umfangreich oder schwierig war oder Sie die Forderung bestritten haben. Dazu kommt eine Auslagenpauschale von einem Fünftel, höchstens ${H.eur(H.P.inkasso.pauschale_max)}. Umsatzsteuer darf nur ein Gläubiger aufschlagen, der sie nicht als Vorsteuer abzieht. Für Janas Handyrechnung über ${H.eur(x.f)} sind das ${H.eur(x.unbestritten.gesamt, 2)}. Verlangt das Inkasso ${H.eur(ex(H).inkasso_kosten, 2)}, ist der Unterschied nicht geschuldet. Prüfen Sie zuerst, ob die Forderung selbst stimmt und nicht schon verjährt ist.`;
    },
    body: (H) => {
      const x = fall(H);
      return `<h2>Inkasso: woraus sich der Höchstbetrag ergibt</h2>
<p>Die Grenze steht in ${H.src('rdg13e', '§ 13e RDG')}: Der Gläubiger kann die Vergütung des Inkassodienstleisters nur bis zur Höhe der Anwaltsvergütung als Verzugsschaden ersetzt verlangen. Die Anwaltsvergütung richtet sich nach dem Gegenstandswert, also der offenen Hauptforderung, und der ${H.src('rvgtab', 'Gebührentabelle des RVG')}. Die Gebühr 1,0 beträgt für Forderungen bis ${H.eur(H.P.rvg.bis)} genau ${H.eur(H.P.rvg.basis, 2)}; für kleine, unbestrittene Forderungen bis ${H.eur(H.P.rvg.inkasso_klein_bis)} gilt ein eigener Ausgangsbetrag von ${H.eur(H.P.rvg.inkasso_klein_basis, 2)}.</p>
${tabelle(H)}
<h2>Welcher Satz für Ihren Fall gilt</h2>
<p>Die Geschäftsgebühr nach Nummer ${'2300'} des ${H.src('rvgvv', 'Vergütungsverzeichnisses')} ist bei einem Inkasso für eine unbestrittene Forderung auf ${H.num(H.P.inkasso.satz_unbestritten, 1)} begrenzt und beträgt dort höchstens ${H.num(H.P.inkasso.satz_max, 1)}. Zahlen Sie innerhalb von zwei Wochen nach dem ersten Schreiben des Inkassobüros, sind es höchstens ${H.num(H.P.inkasso.satz_einfach, 1)}. Mehr als ${H.num(H.P.inkasso.satz_unbestritten, 1)} darf nur verlangt werden, wenn die Sache besonders schwierig oder besonders umfangreich war; das muss das Inkasso begründen. Ein Standardbrief ist keines von beidem.</p>
<h2>Beispiel: Janas Handyrechnung</h2>
<p>Jana schuldet ${H.eur(x.f)}. Sie bestreitet nichts, zahlt aber nicht auf das erste Schreiben. Höchstens erlaubt sind ${H.eur(x.unbestritten.gebuehr, 2)} Gebühr und ${H.eur(x.unbestritten.pauschale, 2)} Pauschale, zusammen ${H.eur(x.unbestritten.gesamt, 2)}. Hätte sie sofort gezahlt, wären es ${H.eur(x.einfach.gesamt, 2)} gewesen. Verlangt werden ${H.eur(ex(H).inkasso_kosten, 2)}: Den Rest muss sie nicht zahlen.</p>
<h2>Was im Inkassoschreiben stehen muss</h2>
<p>Nach ${H.src('rdg13a', '§ 13a RDG')} muss das erste Schreiben den Gläubiger, den Grund der Forderung, den Vertrag, die Zinsen und die Kosten einzeln nennen. Fehlt etwas, fragen Sie schriftlich nach und zahlen Sie den unstreitigen Teil. Verzugszinsen kommen gesondert hinzu, siehe ${H.a('verzugszinsen', 'Verzugszinsen berechnen')}.</p>
<h2>Was Sie tun</h2>
<ul><li>Forderung prüfen: Gibt es den Vertrag, stimmt der Betrag, ist sie ${H.a('verjaehrung-rechnung', 'schon verjährt')}?</li>
<li>Hauptforderung, erlaubte Kosten und Zinsen zahlen, den Rest schriftlich zurückweisen.</li>
<li>Nicht zahlen können? Ratenzahlung anbieten oder eine ${H.a('schuldnerberatung', 'Schuldnerberatung')} fragen. Eine Ratenvereinbarung kann eine weitere Gebühr auslösen.</li>
<li>Kommt ein ${H.a('mahnbescheid', 'Mahnbescheid')}, läuft eine Frist von zwei Wochen.</li></ul>`;
    },
    faqs: (H) => [
      { q: 'Muss ich Inkassokosten überhaupt zahlen?', a: `Nur wenn Sie mit der Zahlung in Verzug waren, also nach Mahnung oder spätestens 30 Tage nach Fälligkeit und Rechnung, und nur bis zur Höhe der Anwaltsvergütung. Kosten für ein Inkasso, das vor dem Verzug beauftragt wurde, schulden Sie nicht. Der Rechner zeigt den Höchstbetrag für Ihre Forderung.` },
      { q: 'Darf das Inkasso Gebühren für jede Mahnung einzeln berechnen?', a: `Nein. Die Geschäftsgebühr deckt die gesamte außergerichtliche Tätigkeit in derselben Sache ab, egal wie viele Briefe geschrieben werden. Nur für eine Ratenvereinbarung kann eine eigene Einigungsgebühr hinzukommen. Kontoführungsgebühren, Bearbeitungsgebühren oder Adressermittlungskosten als Pauschale sind regelmäßig nicht erstattungsfähig. Streichen Sie solche Posten.` },
      { q: 'Was mache ich, wenn das Inkasso zu viel verlangt?', a: `Schreiben Sie dem Inkassobüro, dass Sie die Hauptforderung und Kosten bis zum gesetzlichen Höchstbetrag zahlen und den Rest zurückweisen. Zahlen Sie den unstreitigen Betrag mit genauem Verwendungszweck. Bei Verstößen können Sie sich bei der Aufsichtsbehörde, dem Bundesamt für Justiz, beschweren.` },
      { q: 'Kommen Anwaltskosten zu den Inkassokosten hinzu?', a: `Nicht doppelt. Beauftragt der Gläubiger erst ein Inkasso und dann für dieselbe Sache einen Anwalt, sind die Kosten zusammen nur bis zu dem Betrag erstattungsfähig, den ein Anwalt allein bekäme. Das gilt für außergerichtliche und gerichtliche Aufträge. Eine Ausnahme gibt es nur, wenn Sie die Forderung erst nach dem Auftrag an das Inkasso bestritten haben und deshalb ein Anwalt nötig wurde.` },
      { q: 'Ist das Inkasso überhaupt seriös?', a: `Echte Inkassodienstleister stehen im Rechtsdienstleistungsregister. Prüfen Sie dort den Namen. Schreiben von unbekannten Firmen ohne Registrierung, mit Drohungen wie Haft oder Schufa-Eintrag ohne Prüfung oder mit fremden Forderungen sind oft Betrug. Zahlen Sie dann nicht, sondern fragen Sie die Verbraucherzentrale.` },
    ],
  },
  en: {
    slug: 'debt-collection-fees',
    nav: 'Collection fees',
    card: 'The most a debt collector may charge you in Germany.',
    title: 'Inkasso fees 2026: is the debt collector overcharging?',
    description: 'Check German debt-collection (Inkasso) fees: the calculator shows the legal maximum under the RVG for your claim and how much is overcharged. With example.',
    h1: 'Inkasso: how much may a German debt collector charge?',
    intro: 'Enter the unpaid claim and the fees asked for. The calculator shows the most the law allows and anything above it.',
    resume: (H) => {
      const x = fall(H);
      return `A German debt collector (<em>Inkasso</em>) cannot charge whatever it likes. Its costs are recoverable from you only up to what a lawyer would get for the same work. That is the fee under the Lawyers’ Fees Act (RVG), worked out on the unpaid principal without interest and costs. For an ordinary undisputed collection the rate is ${H.num(H.P.inkasso.satz_unbestritten, 1)}; if you pay after the first letter, ${H.num(H.P.inkasso.satz_einfach, 1)}. It only goes up to ${H.num(H.P.inkasso.satz_max, 1)} when the case was especially extensive or difficult, or you disputed the debt. A flat-rate expense allowance of one fifth, at most ${H.eur(H.P.inkasso.pauschale_max)}, comes on top. VAT may only be added when the creditor cannot reclaim it. For Jana’s phone bill of ${H.eur(x.f)} the ceiling is ${H.eur(x.unbestritten.gesamt, 2)}. If the collector asks for ${H.eur(ex(H).inkasso_kosten, 2)}, the difference is not owed. First check the claim itself is right and not already time-barred.`;
    },
    body: (H) => {
      const x = fall(H);
      return `<h2>Inkasso: where the ceiling comes from</h2>
<p>The limit is in ${H.src('rdg13e', 's. 13e of the Legal Services Act (RDG)')}: the creditor can recover a collector’s fee from you only up to what a lawyer would be paid. A lawyer’s fee depends on the amount at stake, here the unpaid principal, and the ${H.src('rvgtab', 'RVG fee table')}. A 1.0 fee is ${H.eur(H.P.rvg.basis, 2)} for claims up to ${H.eur(H.P.rvg.bis)}; for small undisputed claims up to ${H.eur(H.P.rvg.inkasso_klein_bis)} the starting amount is ${H.eur(H.P.rvg.inkasso_klein_basis, 2)}.</p>
${tabelle(H)}
<h2>Which rate applies to you</h2>
<p>The business fee under item ${'2300'} of the ${H.src('rvgvv', 'fee schedule')} is capped at ${H.num(H.P.inkasso.satz_unbestritten, 1)} when a collector pursues an undisputed claim, and can never exceed ${H.num(H.P.inkasso.satz_max, 1)} there. If you pay within two weeks of the collector’s first letter, the cap is ${H.num(H.P.inkasso.satz_einfach, 1)}. Anything above ${H.num(H.P.inkasso.satz_unbestritten, 1)} needs an especially complex or especially time-consuming case, which the collector must justify. A standard letter is neither.</p>
<h2>Example: Jana’s phone bill</h2>
<p>Jana owes ${H.eur(x.f)}. She disputes nothing but does not pay after the first letter. The most allowed is a fee of ${H.eur(x.unbestritten.gebuehr, 2)} and ${H.eur(x.unbestritten.pauschale, 2)} expenses, ${H.eur(x.unbestritten.gesamt, 2)} in all. Had she paid at once, it would have been ${H.eur(x.einfach.gesamt, 2)}. The collector asks for ${H.eur(ex(H).inkasso_kosten, 2)}: she does not owe the rest.</p>
<h2>What the collection letter must state</h2>
<p>Under ${H.src('rdg13a', 's. 13a RDG')} the first letter must name the creditor, the reason for the claim, the contract, the interest and each cost item. If anything is missing, ask in writing and pay the part that is not in dispute. Default interest is separate: see ${H.a('verzugszinsen', 'late-payment interest')}.</p>
<h2>What to do</h2>
<ul><li>Check the claim: is there a contract, is the amount right, is it ${H.a('verjaehrung-rechnung', 'already time-barred')}?</li>
<li>Pay the principal, the allowed fees and interest, and reject the rest in writing.</li>
<li>Cannot pay? Offer instalments or ask a ${H.a('schuldnerberatung', 'debt-advice agency')}. An instalment agreement can trigger one more fee.</li>
<li>If a ${H.a('mahnbescheid', 'court payment order')} arrives, a two-week deadline starts.</li></ul>`;
    },
    faqs: (H) => [
      { q: 'Do I have to pay collection fees at all?', a: `Only if you were in default, meaning after a reminder or at the latest 30 days after the due date and invoice, and only up to what a lawyer would be paid. You do not owe the cost of a collector instructed before you were in default. The calculator shows the ceiling for your claim.` },
      { q: 'Can the collector charge a fee for every reminder?', a: `No. The business fee covers all out-of-court work on the same matter, however many letters are sent. Only an instalment agreement can add a separate settlement fee. Account-keeping charges, handling fees or flat address-tracing fees are generally not recoverable from you.` },
      { q: 'What do I do if the collector asks for too much?', a: `Write to the collector that you will pay the principal and fees up to the legal maximum and reject the rest. Pay the undisputed amount with a clear payment reference. You can complain about breaches to the supervisory authority, the Federal Office of Justice.` },
      { q: 'Can lawyer fees be added to the collection fees?', a: `Not twice. If the creditor first uses a collector and then a lawyer on the same matter, the combined out-of-court costs are recoverable only up to what one lawyer alone would get. That applies to the work done before any court case.` },
      { q: 'How do I know the collector is genuine?', a: `Genuine collectors are listed in the German legal services register. Check the name there. Letters from unknown firms with no registration, threats of prison or of a Schufa entry without checks, or claims you have never heard of are often scams. Do not pay; ask a consumer advice centre.` },
    ],
  },
});
