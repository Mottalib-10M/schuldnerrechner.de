import { defineGuide, type Helpers } from '../lib/guide-types';

const ex = (H: Helpers) => H.P.exemple.valeurs;
const von = (H: Helpers) => H.M.addDays(ex(H).faellig, H.P.verzug.zahlungsfrist_tage + 1);
const jana = (H: Helpers) => H.M.verzugszinsen(ex(H).forderung, von(H), ex(H).mahnbescheid_zugestellt, true);
const v = (H: Helpers) => H.P.verzug;
const saetze = (H: Helpers) => {
  const de = H.lang === 'de';
  const rows = H.P.basiszins.filter((b) => b.ab >= '2024-01-01').map((b) => [H.date(b.ab), H.pct(b.satz, 2), H.pct(b.satz + v(H).aufschlag_verbraucher, 2), H.pct(b.satz + v(H).aufschlag_unternehmen, 2)]);
  rows.push([H.date(H.P.basiszins_naechster.ab), de ? 'noch nicht veröffentlicht' : 'not yet published', '–', '–']);
  return H.table(de ? ['Gültig ab', 'Basiszinssatz', 'Verbraucher', 'Unternehmen'] : ['From', 'Base rate', 'Consumer', 'Business'], rows, de ? 'Basiszinssatz der Deutschen Bundesbank und Verzugszinssätze' : 'Deutsche Bundesbank base rate and default interest rates', ['l', 'r', 'r', 'r']);
};

export default defineGuide({
  id: 'verzugszinsen',
  group: 'inkasso',
  order: 30,
  mini: 'zinsen',
  miniHref: 'inkasso',
  tool: 'mini',
  related: ['inkasso', 'verjaehrung-rechnung', 'mahnbescheid-kosten'],
  sources: ['bgb288', 'bgb247', 'bbkbasis', 'bgb286', 'bgb289', 'bgb367'],
  de: {
    slug: 'verzugszinsen',
    nav: 'Verzugszinsen berechnen',
    card: 'Wie viel Zinsen ein Gläubiger für Ihren Zahlungsverzug verlangen darf.',
    title: 'Verzugszinsen 2026 berechnen: Basiszinssatz und Rechner',
    description: 'Verzugszinsen berechnen: Der Rechner rechnet Tag für Tag mit dem gültigen Basiszinssatz plus fünf oder neun Prozentpunkten. Alle Sätze seit 2024, mit Quellen.',
    h1: 'Verzugszinsen: wie viel darf man Ihnen berechnen?',
    intro: 'Um Verzugszinsen zu berechnen, geben Sie Betrag, Verzugsbeginn und Zahltag ein. Der Rechner rechnet die Zinsen Halbjahr für Halbjahr mit dem gültigen Basiszinssatz.',
    resume: (H) => `Wer eine fällige Rechnung nicht bezahlt, kommt in Verzug und schuldet Verzugszinsen. Für Verbraucher liegt der Zinssatz ${H.num(v(H).aufschlag_verbraucher * 100)} Prozentpunkte über dem Basiszinssatz, zwischen Unternehmen ${H.num(v(H).aufschlag_unternehmen * 100)} Punkte darüber. Den Basiszinssatz gibt die Deutsche Bundesbank zum 1. Januar und 1. Juli neu bekannt; seit ${H.date(H.P.basiszins[H.P.basiszins.length - 1].ab)} beträgt er ${H.pct(H.P.basiszins[H.P.basiszins.length - 1].satz, 2)}. Verzug tritt mit einer Mahnung ein, spätestens ${v(H).zahlungsfrist_tage} Tage nach Fälligkeit und Zugang der Rechnung, wenn die Rechnung darauf hinweist. <x-ex>Für Janas Handyrechnung über ${H.eur(ex(H).forderung)}, im Verzug seit ${H.date(von(H))}, sind bis zum ${H.date(ex(H).mahnbescheid_zugestellt)} höchstens ${H.eur(jana(H).zinsen, 2)} Zinsen angefallen.</x-ex> Zinsen auf Zinsen sind verboten, und eine Pauschale für den Verzug gibt es nur unter Unternehmen. Was Sie zahlen, wird zuerst auf Kosten, dann auf Zinsen und zuletzt auf die Hauptforderung angerechnet.`,
    body: (H) => `<h2>Verzugszinsen: der Zinssatz</h2>
<p>Nach ${H.src('bgb288', '§ 288 BGB')} ist eine Geldschuld während des Verzugs zu verzinsen. Der Satz hängt am ${H.src('bgb247', 'Basiszinssatz nach § 247 BGB')}, den die ${H.src('bbkbasis', 'Deutsche Bundesbank')} halbjährlich bekannt gibt.</p>
${saetze(H)}
<h2>Ab wann Sie im Verzug sind</h2>
<p>Nach ${H.src('bgb286', '§ 286 BGB')} kommen Sie in Verzug durch eine Mahnung nach Fälligkeit, ohne Mahnung, wenn ein fester Zahltag im Vertrag steht, und spätestens ${v(H).zahlungsfrist_tage} Tage nach Fälligkeit und Zugang einer Rechnung. Als Verbraucher gilt die letzte Regel nur, wenn die Rechnung auf diese Folge hinweist. Wer unverschuldet nicht zahlen konnte, etwa weil die Rechnung nie ankam, ist nicht im Verzug.</p>
<h2>Was der Gläubiger nicht verlangen darf</h2>
<p>Zinseszinsen sind nach ${H.src('bgb289', '§ 289 BGB')} ausgeschlossen. Eine Pauschale von ${H.eur(v(H).pauschale_unternehmen)} gibt es nur gegenüber Unternehmen. Höhere Zinsen muss der Gläubiger als Schaden beweisen, etwa einen teureren Kredit. Was Sie zahlen, verrechnet er nach ${H.src('bgb367', '§ 367 BGB')} erst mit Kosten, dann mit Zinsen, dann mit der Hauptforderung; bestimmen Sie bei der Zahlung nichts anderes, kann er das so halten.</p>
<h2>So rechnet der Rechner</h2>
<p>Tatsächliche Tage durch ${H.num(v(H).tage_jahr)}, je Halbjahr mit dem dann geltenden Satz, erster und letzter Tag mitgezählt: das ist die Obergrenze. Für Zeiten nach der letzten Veröffentlichung setzt er den letzten bekannten Satz ein und sagt das. Prüfen Sie auch, ob die Forderung ${H.a('verjaehrung-rechnung', 'verjährt')} ist, und ob die ${H.a('inkasso', 'Inkassokosten')} stimmen.</p>`,
    faqs: (H) => [
      { q: 'Wie hoch sind die Verzugszinsen für Verbraucher?', a: `Fünf Prozentpunkte über dem Basiszinssatz. Seit ${H.date(H.P.basiszins[H.P.basiszins.length - 1].ab)} sind das ${H.pct(H.P.basiszins[H.P.basiszins.length - 1].satz + v(H).aufschlag_verbraucher, 2)} im Jahr. Ändert die Bundesbank den Basiszinssatz am 1. Januar oder 1. Juli, ändert sich der Verzugszins für die Zeit danach automatisch mit, auch für eine schon laufende Schuld. Der Rechner teilt den Zeitraum deshalb in Halbjahre.` },
      { q: 'Darf ein Inkassobüro höhere Zinsen verlangen?', a: `Nur, wenn der Gläubiger einen höheren Schaden nachweist, zum Beispiel weil er selbst einen Kredit zu einem höheren Zins aufnehmen musste. Ein pauschaler Zinssatz im Inkassoschreiben ohne jeden Nachweis ist nicht geschuldet. Ein im Vertrag vereinbarter höherer Zins, etwa bei einem Kredit, kann dagegen auch im Verzug weiterlaufen.` },
      { q: 'Sind Mahngebühren dasselbe wie Verzugszinsen?', a: `Nein. Mahngebühren sind ein Ersatz für die Kosten eines Mahnschreibens; die erste Mahnung, die den Verzug erst begründet, darf nichts kosten. Für spätere Mahnungen erkennen Gerichte meist nur wenige Euro für Papier und Porto an. Verzugszinsen laufen daneben für jeden einzelnen Tag des Verzugs weiter.` },
      { q: 'Verjähren Verzugszinsen?', a: `Ja, in drei Jahren ab dem Ende des Jahres, in dem sie angefallen sind, und spätestens mit der Hauptforderung. Zinsen aus einem Urteil, die erst später fällig werden, verjähren ebenfalls in drei Jahren, obwohl die Hauptforderung dreißig Jahre durchsetzbar bleibt.` },
    ],
  },
  en: {
    slug: 'late-payment-interest',
    nav: 'Late-payment interest',
    card: 'How much interest a creditor may charge you for paying late.',
    title: 'Late-payment interest 2026: German default interest tool',
    description: 'Late-payment interest in Germany (Verzugszinsen): a day-by-day calculator with the base rate in force plus five or nine points. All rates since 2024, sourced.',
    h1: 'Late-payment interest: how much can you be charged?',
    intro: 'In the late-payment interest calculator, enter the amount, the start of default and the payment date. The calculator works out the interest half-year by half-year with the base rate in force.',
    resume: (H) => `If you do not pay a bill that is due, you fall into default and owe default interest (<em>Verzugszinsen</em>). For consumers the rate is ${H.num(v(H).aufschlag_verbraucher * 100)} percentage points above the base rate; between businesses it is ${H.num(v(H).aufschlag_unternehmen * 100)} points above. The Deutsche Bundesbank announces the new base rate on 1 January and 1 July; since ${H.date(H.P.basiszins[H.P.basiszins.length - 1].ab)} it has been ${H.pct(H.P.basiszins[H.P.basiszins.length - 1].satz, 2)}. Default starts with a reminder, or at the latest ${v(H).zahlungsfrist_tage} days after the due date and receipt of the bill, if the bill says so. <x-ex>For Jana’s ${H.eur(ex(H).forderung)} phone bill, in default since ${H.date(von(H))}, interest up to ${H.date(ex(H).mahnbescheid_zugestellt)} comes to at most ${H.eur(jana(H).zinsen, 2)}.</x-ex> Interest on interest is prohibited. Whatever you pay goes first to costs, then to interest, and only then to the principal.`,
    body: (H) => `<h2>Late-payment interest: the rate</h2>
<p>Under ${H.src('bgb288', 's. 288 of the Civil Code (BGB)')} a money debt bears interest during default. The rate is tied to the ${H.src('bgb247', 'base rate under s. 247 BGB')}, published every six months by the ${H.src('bbkbasis', 'Deutsche Bundesbank')}.</p>
${saetze(H)}
<h2>When you are in default</h2>
<p>Under ${H.src('bgb286', 's. 286 BGB')} you fall into default with a reminder after the due date, without a reminder if the contract sets a fixed payment date, and at the latest ${v(H).zahlungsfrist_tage} days after the due date and receipt of an invoice. For a consumer the last rule applies only if the invoice points this out. If you could not pay through no fault of your own, for example because the bill never arrived, you are not in default.</p>
<h2>What the creditor may not charge</h2>
<p>Compound interest is excluded by ${H.src('bgb289', 's. 289 BGB')}. The ${H.eur(v(H).pauschale_unternehmen)} flat fee only applies against businesses. Higher interest must be proved as actual loss, such as a dearer loan. Under ${H.src('bgb367', 's. 367 BGB')} payments go first to costs, then interest, then the principal, unless you specify otherwise when paying.</p>
<h2>How the calculator works</h2>
<p>Actual days over ${H.num(v(H).tage_jahr)}, half-year by half-year at the rate then in force, first and last day included: an upper bound. For periods after the latest publication it uses the last known rate and says so. Also check whether the claim is ${H.a('verjaehrung-rechnung', 'time-barred')} and whether the ${H.a('inkasso', 'collection fees')} are right.</p>`,
    faqs: (H) => [
      { q: 'How high is default interest for consumers?', a: `Five percentage points above the base rate. Since ${H.date(H.P.basiszins[H.P.basiszins.length - 1].ab)} that is ${H.pct(H.P.basiszins[H.P.basiszins.length - 1].satz + v(H).aufschlag_verbraucher, 2)} a year. When the Bundesbank changes the base rate on 1 January or 1 July, the default rate for the period after changes automatically too, even for a debt already running.` },
      { q: 'Can a debt collector charge higher interest?', a: `Only if the creditor proves a higher loss, for example because it had to borrow at a higher rate itself. A flat rate in a collection letter without proof is not owed. A higher rate agreed in the contract, on the other hand, can keep running during default.` },
      { q: 'Are reminder fees the same as default interest?', a: `No. Reminder fees compensate the cost of a reminder letter; the first reminder, which is what puts you in default, may not cost anything. For later reminders courts usually accept only a few euros. Default interest runs alongside for every day of default.` },
      { q: 'Does default interest become time-barred?', a: `Yes, three years from the end of the year in which it accrued, and at the latest together with the principal. Interest under a judgment that falls due later also lapses after three years, even though the principal itself stays enforceable for thirty years.` },
    ],
  },
});
