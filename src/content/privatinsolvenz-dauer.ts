import { defineGuide, type Helpers } from '../lib/guide-types';

const ex = (H: Helpers) => H.P.exemple.valeurs;
const i = (H: Helpers) => H.P.insolvenz;
const jana = (H: Helpers) => H.M.insolvenzEnde(ex(H).eroeffnung, false);
const sperren = (H: Helpers) => {
  const de = H.lang === 'de';
  const rows = de
    ? [['Restschuldbefreiung erteilt', `${H.num(i(H).sperre_rsb_jahre)} Jahre`, `danach Abtretungsfrist ${H.num(i(H).abtretung_jahre_zweite)} Jahre`], ['Versagt wegen einer Verurteilung für eine Insolvenzstraftat (§ 297 InsO)', `${H.num(i(H).sperre_297_jahre)} Jahre`, `${H.num(i(H).abtretung_jahre)} Jahre`], ['Versagt wegen verletzter Auskunfts-, Mitwirkungs- oder Erwerbspflichten oder falscher Angaben in den Verzeichnissen (§ 290 Abs. 1 Nr. 5 bis 7, § 296 InsO)', `${H.num(i(H).sperre_290_jahre)} Jahre`, `${H.num(i(H).abtretung_jahre)} Jahre`]]
    : [['Discharge granted', `${H.num(i(H).sperre_rsb_jahre)} years`, `then assignment period ${H.num(i(H).abtretung_jahre_zweite)} years`], [`Refused after a conviction for an insolvency offence (s. ${'297'} InsO)`, `${H.num(i(H).sperre_297_jahre)} years`, `${H.num(i(H).abtretung_jahre)} years`], [`Refused for breach of the duties to inform, cooperate or work, or for false statements in the schedules (s. ${'290'}(1) nos. 5 to 7, s. ${'296'} InsO)`, `${H.num(i(H).sperre_290_jahre)} years`, `${H.num(i(H).abtretung_jahre)} years`]];
  return H.table(de ? ['Frühere Entscheidung', 'Sperrfrist vor neuem Antrag', 'Neue Abtretungsfrist'] : ['Earlier decision', 'Waiting period before a new petition', 'New assignment period'], rows, de ? 'Sperrfristen für eine erneute Restschuldbefreiung' : 'Waiting periods for a further discharge', ['l', 'r', 'r']);
};

export default defineGuide({
  id: 'privatinsolvenz-dauer',
  group: 'insolvenz',
  order: 160,
  mini: 'insdauer',
  miniHref: 'restschuldbefreiung',
  tool: 'mini',
  related: ['restschuldbefreiung', 'privatinsolvenz', 'privatinsolvenz-beantragen', 'schufa-eintrag-loeschen'],
  sources: ['inso287', 'inso287a', 'inso290', 'inso300', 'eginso103k', 'insbekv3', 'cocdw'],
  de: {
    slug: 'privatinsolvenz-dauer',
    nav: 'Dauer der Insolvenz',
    card: 'An welchem Tag Sie schuldenfrei sind.',
    title: 'Privatinsolvenz Dauer 2026: Wann bin ich schuldenfrei?',
    description: 'Privatinsolvenz Dauer: Der Rechner nennt das Ende der Abtretungsfrist, die Löschung bei der Schufa und wann ein neuer Antrag zulässig ist. Mit Sperrfristen.',
    h1: 'Privatinsolvenz: An welchem Tag sind Sie schuldenfrei?',
    intro: 'Um die Privatinsolvenz Dauer zu berechnen, geben Sie den Tag der Eröffnung ein und ob Sie schon einmal ein Insolvenzverfahren hatten. Der Rechner nennt das Ende der Abtretungsfrist.',
    resume: (H) => `Seit der Reform von 2020 dauert die Abtretungsfrist in der Privatinsolvenz ${H.num(i(H).abtretung_jahre)} Jahre ab der Eröffnung des Verfahrens. Danach entscheidet das Gericht über die Restschuldbefreiung; haben Sie Ihre Pflichten erfüllt und beantragt kein Gläubiger erfolgreich die Versagung, sind die übrigen Schulden erlassen. Wer nach neuem Recht schon einmal eine Restschuldbefreiung bekommen hat, muss nach einer zweiten Eröffnung ${H.num(i(H).abtretung_jahre_zweite)} Jahre warten, und einen neuen Antrag darf er frühestens ${H.num(i(H).sperre_rsb_jahre)} Jahre nach der ersten Befreiung stellen. <x-ex>Jana plant die Eröffnung zum ${H.date(ex(H).eroeffnung)}; ihre Abtretungsfrist endet am ${H.date(jana(H).ende)}. Die Schufa speichert die Information über die erteilte Befreiung ${H.num(H.P.schufa.rsb_monate)} Monate ab der Rechtskraft der Entscheidung, bei Jana also etwa bis ${H.date(jana(H).schufaBis)}.</x-ex> Früher frei werden Sie nur, wenn alle Gläubiger, die Forderungen angemeldet haben, und die Verfahrenskosten vollständig bezahlt sind, oder wenn kein Gläubiger eine Forderung angemeldet hat.`,
    body: (H) => `<h2>Privatinsolvenz Dauer: die Abtretungsfrist</h2>
<p>Nach ${H.src('inso287', '§ 287 Abs. 2 InsO')} beträgt die Abtretungsfrist ${H.num(i(H).abtretung_jahre)} Jahre ab Eröffnung. Wurde Ihnen auf einen Antrag nach dem 30. September 2020 schon einmal Restschuldbefreiung erteilt, beträgt sie ${H.num(i(H).abtretung_jahre_zweite)} Jahre. Die Frist läuft auch, wenn das Verfahren selbst früher aufgehoben wird; dann übernimmt der Treuhänder.</p>
<h2>Sperrfristen für einen neuen Antrag</h2>
${sperren(H)}
<p>Die Sperrfristen stehen in ${H.src('inso287a', '§ 287a Abs. 2 InsO')}. Sie zählen bis zum Tag des neuen Eröffnungsantrags. Liegt ein Sperrgrund vor, gibt das Gericht Ihnen Gelegenheit, den Antrag zurückzunehmen. Für eine Befreiung nach altem Recht (Antrag vor dem 1. Oktober 2020) gilt nach ${H.src('eginso103k', 'Art. 103k Abs. 3 EGInsO')} die Sperrfrist in der früheren Fassung.</p>
<h2>Vorzeitige Restschuldbefreiung</h2>
<p>Nach ${H.src('inso300', '§ 300 InsO')} entscheidet das Gericht schon vor Fristende, wenn kein Gläubiger eine Forderung angemeldet hat, oder wenn alle angemeldeten Forderungen und die Kosten des Verfahrens und die sonstigen Masseverbindlichkeiten bezahlt sind. In der Praxis gelingt das meist nur mit einer Erbschaft oder mit Hilfe der Familie.</p>
<h2>Nach dem Ende</h2>
<p>Die Befreiung wird öffentlich bekannt gemacht. Die Bekanntmachung im Internet wird nach ${H.src('insbekv3', '§ 3 InsBekV')} spätestens sechs Monate nach der Rechtskraft der Entscheidung gelöscht. Auskunfteien speichern sie nach ihren ${H.src('cocdw', 'Verhaltensregeln')} nicht länger als die Bekanntmachung, und mit ihr enden auch die Einträge der vom Verfahren umfassten Forderungen; siehe ${H.a('schufa-eintrag-loeschen', 'Schufa-Eintrag löschen')}. Welche Schulden trotzdem bleiben, steht unter ${H.a('restschuldbefreiung', 'Restschuldbefreiung')}.</p>`,
    faqs: (H) => [
      { q: 'Gilt die Frist von drei Jahren für alle Verfahren?', a: `Für alle Insolvenzverfahren, die ab dem 1. Oktober 2020 beantragt wurden. Für Anträge davor gelten die früheren, längeren Fristen weiter, mit einer Staffel für Anträge ab dem 17. Dezember 2019. Wer heute einen Antrag stellt, hat eine Abtretungsfrist von drei Jahren, bei einer erneuten Restschuldbefreiung von fünf Jahren. Maßgeblich ist der Tag des Antrags.` },
      { q: 'Ab wann zählen die drei Jahre?', a: `Ab der Eröffnung des Insolvenzverfahrens durch das Gericht, nicht ab dem Antrag. Zwischen Antrag und Eröffnung können einige Wochen bis Monate liegen, je nach Gericht und Vollständigkeit der Unterlagen. Ein vollständiger Antrag mit allen Formularen und der Bescheinigung spart deshalb wertvolle Zeit.` },
      { q: 'Bin ich am letzten Tag der Frist automatisch schuldenfrei?', a: `Nicht automatisch. Nach Ablauf der Frist hört das Gericht die Gläubiger an und entscheidet durch Beschluss. Gläubiger können in dieser Zeit die Versagung beantragen, wenn Sie Pflichten verletzt haben. Wird die Befreiung erteilt, wirkt sie gegen alle Insolvenzgläubiger, auch gegen die, die nichts angemeldet haben.` },
      { q: 'Wann kann ich nach der Privatinsolvenz wieder einen Kredit bekommen?', a: `Rechtlich sofort. Praktisch hängt es an der Schufa: Die Befreiung bleibt dort sechs Monate ab der Rechtskraft der Entscheidung sichtbar, danach verschwinden auch die alten Forderungen. Banken prüfen danach Einkommen und neue Zahlungserfahrung. Ein Girokonto steht Ihnen jederzeit zu, mindestens als Basiskonto.` },
    ],
  },
  en: {
    slug: 'insolvency-duration',
    nav: 'Insolvency duration',
    card: 'The day you will be free of debt.',
    title: 'Insolvency duration 2026: when will I be free of my debts?',
    description: 'Duration of personal insolvency in Germany: the calculator gives the end of the assignment period, the Schufa deletion and when a new petition is allowed.',
    h1: 'Insolvency duration: on which day are you debt-free?',
    intro: 'In the insolvency duration calculator, enter the opening date and whether you have been through insolvency before. The calculator gives the end of the assignment period.',
    resume: (H) => `Since the 2020 reform the assignment period in German personal insolvency lasts ${H.num(i(H).abtretung_jahre)} years from the opening of proceedings. The court then decides on debt discharge; if you met your duties and no creditor successfully applies for refusal, the remaining debts are written off. Anyone who has had a discharge under the new law before must wait ${H.num(i(H).abtretung_jahre_zweite)} years after a second opening, and may only file again ${H.num(i(H).sperre_rsb_jahre)} years after the first discharge. <x-ex>Jana plans for proceedings to open on ${H.date(ex(H).eroeffnung)}; her assignment period ends on ${H.date(jana(H).ende)}. Schufa stores the information about the granted discharge for ${H.num(H.P.schufa.rsb_monate)} months from the day the decision is final, so for Jana until about ${H.date(jana(H).schufaBis)}.</x-ex> You are only released earlier if all creditors who filed claims and the procedure costs are paid in full, or if no creditor filed a claim at all.`,
    body: (H) => `<h2>Insolvency duration: the assignment period</h2>
<p>Under ${H.src('inso287', 's. 287(2) InsO')} the assignment period is ${H.num(i(H).abtretung_jahre)} years from opening. If you were already granted discharge on a petition filed after 30 September 2020, it is ${H.num(i(H).abtretung_jahre_zweite)} years. The period keeps running even if the proceedings themselves end earlier; the trustee then takes over.</p>
<h2>Waiting periods for a new petition</h2>
${sperren(H)}
<p>The waiting periods are in ${H.src('inso287a', 's. 287a(2) InsO')}. They count up to the day of the new petition. If a bar applies, the court gives you the chance to withdraw the petition. For a discharge under the old law (petition before 1 October 2020), ${H.src('eginso103k', 'Art. 103k(3) EGInsO')} keeps the waiting period of the earlier version.</p>
<h2>Early discharge</h2>
<p>Under ${H.src('inso300', 's. 300 InsO')} the court decides before the period ends if no creditor filed a claim, or if all filed claims, the procedure costs and other estate liabilities are paid. In practice that usually takes an inheritance or family help.</p>
<h2>After the end</h2>
<p>The discharge is publicly notified. Under ${H.src('insbekv3', 's. 3 InsBekV')} the online notice is deleted at the latest six months after the decision is final. Under their ${H.src('cocdw', 'code of conduct')} credit bureaus keep it no longer than the notice, and with it the entries for debts covered by the procedure end too; see ${H.a('schufa-eintrag-loeschen', 'Schufa entry deletion')}. Which debts remain anyway is under ${H.a('restschuldbefreiung', 'debt discharge')}.</p>`,
    faqs: (H) => [
      { q: 'Does the three-year period apply to every case?', a: `To every insolvency petition filed from 1 October 2020. Earlier petitions keep the former, longer periods, with a sliding scale for petitions from 17 December 2019. Anyone filing today has an assignment period of three years, or five years for a repeat discharge. The date of the petition is what counts.` },
      { q: 'When do the three years start?', a: `From the court’s opening of insolvency proceedings, not from the petition. Between petition and opening there can be a few weeks to months, depending on the court and how complete your documents are. A complete petition with every form and the certificate therefore saves valuable time.` },
      { q: 'Am I automatically debt-free on the last day?', a: `Not automatically. After the period ends the court hears the creditors and decides by order. Creditors can apply for refusal in that time if you breached your duties. Once granted, the discharge applies against all insolvency creditors, including those who filed nothing.` },
      { q: 'When can I get credit again after insolvency?', a: `Legally at once. In practice it depends on Schufa: the discharge stays visible there for six months from the day the decision is final, after which the old debts disappear too. Banks then look at income and new payment history. You are always entitled to a current account, at least a basic account.` },
    ],
  },
});
