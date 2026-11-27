import { defineGuide, type Helpers } from '../lib/guide-types';

const ex = (H: Helpers) => H.P.exemple.valeurs;
const arten = (H: Helpers) => {
  const de = H.lang === 'de';
  const rows = de
    ? [['Kredite, Dispo, Kreditkarte', 'erlassen'], ['Miete, Strom, Handy, Versandhandel', 'erlassen'], ['Steuerschulden ohne Verurteilung', 'erlassen'], ['Forderungen von Gläubigern, die nichts angemeldet haben', 'erlassen'], ['Geldstrafen, Bußgelder, Ordnungs- und Zwangsgelder', 'bleiben'], ['Schäden aus vorsätzlicher unerlaubter Handlung, so angemeldet', 'bleiben'], ['Vorsätzlich pflichtwidrig nicht gezahlter Unterhalt, so angemeldet', 'bleiben'], ['Steuerschulden nach Verurteilung wegen Steuerhinterziehung, so angemeldet', 'bleiben'], ['Zinslose Darlehen für die Verfahrenskosten', 'bleiben'], ['Schulden, die nach der Eröffnung entstanden sind', 'bleiben']]
    : [['Loans, overdraft, credit card', 'written off'], ['Rent, energy, phone, mail order', 'written off'], ['Tax debts without a conviction', 'written off'], ['Claims of creditors who filed nothing', 'written off'], ['Criminal fines, administrative fines, coercive penalties', 'remain'], ['Damages for an intentional tort, filed as such', 'remain'], ['Maintenance wilfully left unpaid, filed as such', 'remain'], ['Tax debts after a conviction for tax evasion, filed as such', 'remain'], ['Interest-free loans for the procedure costs', 'remain'], ['Debts incurred after the opening', 'remain']];
  return H.table(de ? ['Schuld', 'Nach der Befreiung'] : ['Debt', 'After discharge'], rows, de ? 'Welche Schulden die Restschuldbefreiung erfasst' : 'Which debts the discharge covers', ['l', 'l']);
};

export default defineGuide({
  id: 'restschuldbefreiung',
  group: 'insolvenz',
  order: 170,
  mini: 'restschuld',
  miniHref: 'privatinsolvenz-dauer',
  tool: 'mini',
  related: ['privatinsolvenz-dauer', 'privatinsolvenz', 'privatinsolvenz-beantragen', 'schufa-eintrag-loeschen'],
  sources: ['inso302', 'inso290', 'inso295', 'inso300'],
  de: {
    slug: 'restschuldbefreiung',
    nav: 'Restschuldbefreiung',
    card: 'Welche Schulden nach der Restschuldbefreiung bleiben.',
    title: 'Restschuldbefreiung 2026: Welche Schulden bleiben trotzdem?',
    description: 'Restschuldbefreiung: Der Rechner trennt Ihre Schulden in erlassene und bleibende, etwa Geldstrafen, vorsätzliche Delikte und Unterhaltsrückstände. Mit Beispiel.',
    h1: 'Restschuldbefreiung: Welche Schulden bleiben?',
    intro: 'Tragen Sie Ihre Schulden nach Art ein. Der Rechner zeigt, was die Restschuldbefreiung erlässt und was Sie danach noch zahlen müssen.',
    resume: (H) => `Die Restschuldbefreiung ist das Ziel der Privatinsolvenz: Nach der Abtretungsfrist erlässt das Gericht alle Schulden, die bei Eröffnung des Verfahrens bestanden, auch gegenüber Gläubigern, die ihre Forderung nie angemeldet haben. Einige Schulden nimmt das Gesetz aber aus. Geldstrafen, Bußgelder und gleichgestellte Geldzahlungen bleiben immer bestehen. Forderungen aus einer vorsätzlich begangenen unerlaubten Handlung, aus Unterhalt, den Sie vorsätzlich pflichtwidrig nicht gezahlt haben, und Steuerschulden nach einer rechtskräftigen Verurteilung wegen Steuerhinterziehung bleiben nur, wenn der Gläubiger sie mit genau diesem Rechtsgrund angemeldet hat. Auch zinslose Darlehen, die Ihnen für die Verfahrenskosten gegeben wurden, bleiben. <x-ex>Bei Jana sind von ${H.eur(ex(H).gesamtschulden)} Schulden fast alle erlassen; nur ein Bußgeld muss sie weiter zahlen.</x-ex> Bürgen und Mitschuldner werden nicht befreit: Wer für Ihren Kredit gebürgt hat, haftet weiter. Die Befreiung kann versagt werden, wenn Sie Pflichten verletzt oder falsche Angaben gemacht haben.`,
    body: (H) => `<h2>Restschuldbefreiung: was erlassen wird</h2>
${arten(H)}
<p>Die Ausnahmen stehen abschließend in ${H.src('inso302', '§ 302 InsO')}. Für die Fälle der Nr. 1 muss der Gläubiger die Forderung unter Angabe des Rechtsgrundes anmelden. Das Gericht weist Sie darauf hin, und Sie können im Prüfungstermin oder schriftlich widersprechen, wenn der behauptete Grund nicht stimmt; dann muss der Gläubiger ihn gerichtlich feststellen lassen.</p>
<h2>Wann die Befreiung versagt wird</h2>
<p>Auf Antrag eines Gläubigers versagt das Gericht die Befreiung nach ${H.src('inso290', '§ 290 InsO')} unter anderem bei einer Verurteilung wegen einer Insolvenzstraftat, bei falschen Angaben, um einen Kredit zu bekommen, bei unangemessenen neuen Schulden oder Vermögensverschwendung vor dem Antrag und bei vorsätzlich oder grob fahrlässig falschen oder unvollständigen Angaben im Verfahren. Später zählen die Obliegenheiten nach ${H.src('inso295', '§ 295 InsO')}: arbeiten oder sich bemühen, Erbschaften zur Hälfte abgeben, Änderungen melden, keine Sonderzahlungen an einzelne Gläubiger.</p>
<h2>Was die Befreiung bewirkt</h2>
<p>Die erlassenen Forderungen werden nicht mehr durchsetzbar; zahlen Sie trotzdem freiwillig, können Sie das Geld nicht zurückfordern. Wer vor dem Ende der Frist alles bezahlt, wird nach ${H.src('inso300', '§ 300 InsO')} vorzeitig befreit. Wann Ihre Frist endet, berechnet ${H.a('privatinsolvenz-dauer', 'Dauer der Privatinsolvenz')}; die Schufa-Folgen stehen unter ${H.a('schufa-eintrag-loeschen', 'Schufa-Eintrag löschen')}.</p>`,
    faqs: (H) => [
      { q: 'Werden auch Schulden beim Finanzamt erlassen?', a: `Ja, Steuerschulden werden grundsätzlich erlassen. Ausgenommen sind sie nur, wenn Sie im Zusammenhang mit ihnen wegen Steuerhinterziehung, gewerbsmäßigen Schmuggels oder Steuerhehlerei rechtskräftig verurteilt wurden und das Finanzamt die Forderung mit diesem Grund angemeldet hat. Steuern, die nach der Eröffnung entstehen, sind neue Schulden und müssen bezahlt werden.` },
      { q: 'Was ist mit Schulden bei Freunden und Familie?', a: `Sie werden ebenfalls erlassen, wenn sie bei Eröffnung bestanden. Sie müssen sie im Gläubigerverzeichnis vollständig angeben; sie zu verschweigen ist ein Versagungsgrund. Bevorzugen Sie Angehörige nicht durch Zahlungen kurz vor oder während des Verfahrens: Solche Zahlungen kann der Verwalter von ihnen zurückholen.` },
      { q: 'Bleibt eine Bürgschaft meiner Eltern bestehen?', a: `Ja. Die Restschuldbefreiung wirkt nur für Sie. Bürgen, Mitschuldner und Mitkreditnehmer haften weiter in voller Höhe, und der Gläubiger kann sich an sie halten. Haben Ihre Eltern als Bürgen für Sie gezahlt, sind Sie aber auch ihnen gegenüber befreit: Ihren Rückgriff können sie gegen Sie nicht durchsetzen.` },
      { q: 'Kann ein Gläubiger eine Forderung später noch als Delikt geltend machen?', a: `Nur, wenn er sie im Verfahren mit diesem Rechtsgrund angemeldet hat. Hat er das versäumt, wird auch eine Forderung aus vorsätzlicher unerlaubter Handlung von der Restschuldbefreiung erfasst und ist danach nicht mehr durchsetzbar. Widersprechen Sie dem angemeldeten Rechtsgrund rechtzeitig, wenn er nicht stimmt.` },
    ],
  },
  en: {
    slug: 'debt-discharge',
    nav: 'Debt discharge',
    card: 'Which debts remain after discharge.',
    title: 'Debt discharge 2026: which debts survive German insolvency?',
    description: 'Debt discharge in Germany (Restschuldbefreiung): the calculator splits your debts into written off and remaining, such as fines and intentional torts.',
    h1: 'Debt discharge: which debts remain?',
    intro: 'In the debt discharge calculator, enter your debts by type. The calculator shows what the discharge writes off and what you still have to pay afterwards.',
    resume: (H) => `Debt discharge (<em>Restschuldbefreiung</em>) is the goal of German personal insolvency: after the assignment period the court writes off every debt that existed when proceedings opened, including those of creditors who never filed a claim. But the law excludes some debts. Criminal fines, administrative fines and equivalent payments always remain. Claims from an intentional tort, from maintenance you wilfully failed to pay, and tax debts after a final conviction for tax evasion remain only if the creditor filed them on exactly that legal ground. Interest-free loans given to you to pay the procedure costs also remain. <x-ex>Of Jana’s ${H.eur(ex(H).gesamtschulden)} of debts nearly all are written off; only a fine must still be paid.</x-ex> Guarantors and co-debtors are not released: anyone who guaranteed your loan stays liable. Discharge can be refused if you breached your duties or gave false information.`,
    body: (H) => `<h2>Debt discharge: what is written off</h2>
${arten(H)}
<p>The exceptions are listed exhaustively in ${H.src('inso302', 's. 302 InsO')}. For the cases in no. 1 the creditor must file the claim stating the legal ground. The court informs you, and you can object at the verification hearing or in writing if the alleged ground is wrong; the creditor must then have it established in court.</p>
<h2>When discharge is refused</h2>
<p>On a creditor’s application the court refuses discharge under ${H.src('inso290', 's. 290 InsO')}, among other grounds, for a conviction for an insolvency offence, false statements to obtain credit, unreasonable new debts or squandering assets before the petition, and deliberately or grossly negligently false or incomplete information in the proceedings. Later the duties under ${H.src('inso295', 's. 295 InsO')} apply: work or seek work, hand over half of any inheritance, report changes, make no special payments to individual creditors.</p>
<h2>What discharge does</h2>
<p>The written-off claims can no longer be enforced; if you pay anyway voluntarily, you cannot reclaim the money. Anyone who pays everything before the period ends is discharged early under ${H.src('inso300', 's. 300 InsO')}. When your period ends is worked out by ${H.a('privatinsolvenz-dauer', 'insolvency duration')}; the Schufa effects are under ${H.a('schufa-eintrag-loeschen', 'Schufa entry deletion')}.</p>`,
    faqs: (H) => [
      { q: 'Are debts to the tax office written off too?', a: `Yes, tax debts are generally written off. They are excluded only if you were finally convicted of tax evasion, commercial smuggling or handling tax-evaded goods in connection with them and the tax office filed the claim on that ground. Taxes arising after the opening are new debts and must be paid.` },
      { q: 'What about debts to friends and family?', a: `They are written off too if they existed at the opening. You must list them among the creditors; concealing them is a ground for refusal. Do not favour relatives with payments shortly before or during the proceedings; the administrator can claw such payments back.` },
      { q: 'Does my parents’ guarantee remain?', a: `Yes. Discharge only works for you. Guarantors, co-debtors and joint borrowers stay liable in full, and the creditor can turn to them. If your parents paid as guarantors, you are released towards them too: they cannot enforce their recourse claim against you.` },
      { q: 'Can a creditor later claim a debt was a tort?', a: `Only if it filed the claim in the proceedings on that legal ground. If it failed to, even a claim from an intentional tort is covered by the discharge. Object in time to the ground stated in the filing if it is wrong.` },
    ],
  },
});
