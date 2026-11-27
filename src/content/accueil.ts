/**
 * Startseite « Wo stehe ich? »: das Verfahren Schritt für Schritt, rund um den Rechner `stand`.
 * Alle Werte aus params (H.P) oder dem Motor (H.M); Beispiel: Jana (params.exemple).
 */
import type { PageText, Helpers } from '../lib/guide-types';
import type { SourceKey } from '../lib/engine/params';

const ex = (H: Helpers) => H.P.exemple.valeurs;

function zeitstrahl(H: Helpers): string {
  const de = H.lang === 'de';
  const e = ex(H);
  const verzug = H.M.addDays(e.faellig, H.P.verzug.zahlungsfrist_tage + 1);
  const w = H.M.widerspruchsfrist(e.mahnbescheid_zugestellt, 'HH').ende;
  const ei = H.M.einspruchsfrist(e.vb_zugestellt, 'HH').ende;
  const va = H.M.vermoegensauskunft(e.va_abgabe, 'HH');
  const rows: Array<[string, string, string]> = de
    ? [
        [H.date(e.faellig), 'Handyrechnung fällig', H.eur(e.forderung)],
        [H.date(verzug), 'Verzug, Zinsen laufen', H.a('verzugszinsen', 'Verzugszinsen')],
        ['danach', 'Inkasso übernimmt', H.a('inkasso', 'Inkassokosten prüfen')],
        [H.date(e.mahnbescheid_zugestellt), 'Mahnbescheid zugestellt', `Widerspruch bis ${H.date(w)}`],
        [H.date(e.vb_zugestellt), 'Vollstreckungsbescheid zugestellt', `Einspruch bis ${H.date(ei)}`],
        [H.date(e.va_abgabe), 'Vermögensauskunft beim Gerichtsvollzieher', `Zahlung nachweisen bis ${H.date(va.zahlenBis)}`],
        [H.date(e.sv_anordnung), 'Eintragungsanordnung', `gelöscht am ${H.date(H.M.svLoeschung(e.sv_anordnung))}`],
      ]
    : [
        [H.date(e.faellig), 'Phone bill due', H.eur(e.forderung)],
        [H.date(verzug), 'Default, interest runs', H.a('verzugszinsen', 'late-payment interest')],
        ['then', 'Debt collector takes over', H.a('inkasso', 'check collection fees')],
        [H.date(e.mahnbescheid_zugestellt), 'Payment order served', `object by ${H.date(w)}`],
        [H.date(e.vb_zugestellt), 'Enforcement order served', `appeal by ${H.date(ei)}`],
        [H.date(e.va_abgabe), 'Statement of assets to the bailiff', `prove payment by ${H.date(va.zahlenBis)}`],
        [H.date(e.sv_anordnung), 'Entry order', `deleted on ${H.date(H.M.svLoeschung(e.sv_anordnung))}`],
      ];
  return H.table(de ? ['Datum', 'Schritt', 'Ihre Frist oder Ihr Werkzeug'] : ['Date', 'Step', 'Your deadline or tool'], rows, de ? 'Janas Weg von der unbezahlten Rechnung bis zum Schuldnerverzeichnis, mit den Fristen dieser Website (Hamburg)' : 'Jana’s path from the unpaid bill to the debtor register, with this site’s deadlines (Hamburg)', ['l', 'l', 'l']);
}

function zahlen(H: Helpers): string {
  const de = H.lang === 'de';
  const p = H.P.pfaendung;
  const nv = de ? 'noch nicht veröffentlicht' : 'not yet published';
  const bz = H.P.basiszins[H.P.basiszins.length - 1];
  const rows: Array<[string, string, string]> = [
    [de ? 'Pfändungsfreibetrag ohne Unterhalt (Monat)' : 'Garnishment exemption, no dependants (month)', `${H.eur(p['2025'].grund, 2)} → ${H.eur(p['2026'].grund, 2)}`, p['2027'] ? '' : nv],
    [de ? 'Basiszinssatz' : 'Base rate', `${H.pct(bz.satz, 2)} (${de ? 'ab' : 'from'} ${H.date(bz.ab)})`, nv],
    [de ? 'Verzugszins Verbraucher' : 'Default interest, consumers', H.pct(bz.satz + H.P.verzug.aufschlag_verbraucher, 2), nv],
    [de ? 'Anwaltsgebühr 1,0 bis ' + H.eur(H.P.rvg.bis) : 'Lawyer fee 1.0 up to ' + H.eur(H.P.rvg.bis), H.eur(H.P.rvg.basis, 2), de ? 'unverändert, solange nicht geändert' : 'unchanged unless amended'],
    [de ? 'Mindestgebühr Mahnbescheid' : 'Minimum payment-order fee', H.eur(H.P.mahn.gericht_min), de ? 'unverändert' : 'unchanged'],
    [de ? 'Vermögensauskunft (Gerichtsvollzieher)' : 'Statement of assets (bailiff)', H.eur(H.P.gv.va, 2), de ? 'unverändert' : 'unchanged'],
    [de ? 'Abtretungsfrist Privatinsolvenz' : 'Insolvency assignment period', de ? `${H.num(H.P.insolvenz.abtretung_jahre)} Jahre` : `${H.num(H.P.insolvenz.abtretung_jahre)} years`, de ? 'unverändert' : 'unchanged'],
  ];
  return H.table(de ? ['Wert', '2026', '2027'] : ['Value', '2026', '2027'], rows, de ? 'Die wichtigsten Zahlen. Neue Werte 2027 erscheinen zum 1. Januar (Basiszins) und 1. Juli (Pfändung); die Seite zeigt sie, sobald sie veröffentlicht sind.' : 'The key figures. New 2027 values appear on 1 January (base rate) and 1 July (garnishment); this site shows them once published.', ['l', 'r', 'r']);
}

const de: PageText = {
  slug: '',
  nav: 'Wo stehe ich?',
  card: 'Welcher Brief vor Ihnen liegt und was als Nächstes kommt.',
  title: 'Schuldnerrechner 2026: Fristen und Kosten für Schuldner',
  description: 'Mahnung, Inkasso, Mahnbescheid, Gerichtsvollzieher? Wählen Sie den letzten Brief: Der Schuldnerrechner nennt Ihre Frist auf den Tag und den nächsten Schritt.',
  h1: 'Schulden: Wo stehen Sie, und was kommt als Nächstes?',
  intro: 'Im Schuldnerrechner wählen Sie den letzten Brief, den Sie bekommen haben. Der Rechner nennt die Frist, die jetzt läuft, und führt Sie zum passenden Werkzeug.',
  resume: (H) => `Wer eine Rechnung nicht bezahlt, durchläuft in Deutschland fast immer dieselben Stufen: Mahnung, Inkasso, gerichtlicher Mahnbescheid, Vollstreckungsbescheid, Gerichtsvollzieher mit Vermögensauskunft und schließlich Schuldnerverzeichnis und Schufa-Eintrag. Jede Stufe kostet Geld, und zwei davon setzen eine harte Frist: Gegen den Mahnbescheid können Sie innerhalb von ${H.num(H.P.frist.widerspruch_wochen)} Wochen Widerspruch einlegen, gegen den Vollstreckungsbescheid innerhalb von ${H.num(H.P.frist.einspruch_wochen)} Wochen Einspruch. Fällt das Fristende auf ein Wochenende oder einen Feiertag Ihres Landes, verschiebt es sich auf den nächsten Werktag. Diese Website rechnet für jede Stufe die Frist auf den Tag und die Kosten, die man Ihnen höchstens berechnen darf, aus dem Gesetzestext und den Gebührentabellen. <x-ex>Jana aus Hamburg schuldet ${H.eur(ex(H).forderung)} für ihr Handy; ihr Mahnbescheid kam am ${H.date(ex(H).mahnbescheid_zugestellt)}, ihr Widerspruch muss bis ${H.date(H.M.widerspruchsfrist(ex(H).mahnbescheid_zugestellt, 'HH').ende)} beim Gericht sein.</x-ex> Reicht das Geld insgesamt nicht, gibt es Auswege: kostenlose Schuldnerberatung, Vergleich mit den Gläubigern und Privatinsolvenz mit Restschuldbefreiung nach ${H.num(H.P.insolvenz.abtretung_jahre)} Jahren.`,
  body: (H) => `<h2>Schulden: der Weg vom Brief zur Pfändung</h2>
<p>Die Stufen folgen aufeinander, aber nicht jede kommt in jedem Fall. Viele Gläubiger schalten nach der zweiten Mahnung ein Inkassobüro ein, andere gehen direkt zum Mahngericht. Am Beispiel von Jana, die in Hamburg wohnt, ein Kind hat und ${H.eur(ex(H).netto)} netto verdient, sieht der Weg so aus:</p>
${zeitstrahl(H)}
<h2>Stufe 1: Rechnung, Mahnung und Verzug</h2>
<p>Mit der Mahnung oder spätestens ${H.num(H.P.verzug.zahlungsfrist_tage)} Tage nach Fälligkeit und Rechnung, wenn die Rechnung darauf hinweist, sind Sie im Verzug. Ab dann darf der Gläubiger ${H.a('verzugszinsen', 'Verzugszinsen')} verlangen, für Verbraucher ${H.num(H.P.verzug.aufschlag_verbraucher * 100)} Prozentpunkte über dem Basiszinssatz, und die Kosten der Rechtsverfolgung. Prüfen Sie zuerst, ob die Forderung überhaupt besteht und ob sie ${H.a('verjaehrung-rechnung', 'schon verjährt')} ist: Gewöhnliche Rechnungen verjähren nach ${H.num(H.P.verjaehrung.regel_jahre)} Jahren, gerechnet ab dem Ende des Entstehungsjahres.</p>
<h2>Stufe 2: Inkasso</h2>
<p>Ein Inkassobüro ist ein privates Unternehmen ohne hoheitliche Befugnisse. Es darf mahnen, anrufen und mit einem gerichtlichen Verfahren drohen, aber nicht pfänden. Seine Kosten müssen Sie nur bis zur Höhe der Anwaltsvergütung ersetzen; für eine unbestrittene Forderung gilt ein Satz von ${H.num(H.P.inkasso.satz_unbestritten, 1)}, zahlen Sie auf das erste Schreiben, ${H.num(H.P.inkasso.satz_einfach, 1)}. Der Rechner ${H.a('inkasso', 'Inkassokosten prüfen')} zeigt den Höchstbetrag. Zu viel verlangte Gebühren zahlen Sie nicht, die Hauptforderung schon.</p>
<h2>Stufe 3: Mahnbescheid</h2>
<p>Der Mahnbescheid kommt im gelben Umschlag vom Amtsgericht. Das Gericht prüft nicht, ob die Forderung stimmt. Ab Zustellung haben Sie zwei Wochen für den Widerspruch; ein Kreuz auf dem Formular genügt. Berechnen Sie den letzten Tag mit dem ${H.a('mahnbescheid', 'Widerspruchsrechner')}, der die Feiertage Ihres Landes kennt. Was der Bescheid kostet, wenn Sie nicht widersprechen, zeigt ${H.a('mahnbescheid-kosten', 'Kosten des Mahnbescheids')}: mindestens ${H.eur(H.P.mahn.gericht_min)} Gerichtsgebühr, dazu Anwaltsgebühren. Stimmt die Forderung, ist Zahlen meist günstiger als ein Prozess.</p>
<h2>Stufe 4: Vollstreckungsbescheid</h2>
<p>Ohne Widerspruch beantragt der Gläubiger den Vollstreckungsbescheid. Er wirkt wie ein Urteil: Ab Zustellung darf der Gläubiger vollstrecken, auch wenn Sie noch ${H.num(H.P.frist.einspruch_wochen)} Wochen Zeit für den ${H.a('vollstreckungsbescheid', 'Einspruch')} haben. Wird er rechtskräftig, kann daraus ${H.num(H.P.verjaehrung.titel_jahre)} Jahre lang ${H.a('zwangsvollstreckung', 'vollstreckt')} werden, und jede Vollstreckungshandlung lässt diese Frist neu beginnen.</p>
<h2>Stufe 5: Gerichtsvollzieher und Vermögensauskunft</h2>
<p>Der Gerichtsvollzieher stellt zu, versucht eine gütliche Einigung, pfändet Wertgegenstände und nimmt die Vermögensauskunft ab. Jede Tätigkeit hat eine feste Gebühr; die ${H.a('gerichtsvollzieher', 'Kosten des Gerichtsvollziehers')} kommen auf Ihre Schuld. Nach der ${H.a('vermoegensauskunft', 'Vermögensauskunft')} haben Sie einen Monat, um die vollständige Zahlung nachzuweisen; sonst folgt die Eintragung ins ${H.a('schuldnerverzeichnis', 'Schuldnerverzeichnis')}, die drei Jahre bleibt. Ein Ratenplan mit dem Gerichtsvollzieher hält das auf, solange Sie ihn einhalten.</p>
<h2>Stufe 6: Schufa</h2>
<p>Eine offene, unbestrittene Forderung kann der Gläubiger der Schufa melden. Sie bleibt ${H.num(H.P.schufa.offen_jahre)} Jahre gespeichert; bezahlt, unter bestimmten Bedingungen nur ${H.num(H.P.schufa.erledigt_kurz_monate)} Monate. Wann Ihr Eintrag verschwindet, zeigt ${H.a('schufa-eintrag-loeschen', 'Schufa-Eintrag löschen')}. Einen richtigen Eintrag kann niemand gegen Geld entfernen; einen falschen dürfen Sie jederzeit berichtigen lassen.</p>
<h2>Die Auswege</h2>
<p>Reicht Ihr Einkommen auf Dauer nicht für alle Raten, hilft kein neuer Kredit. Prüfen Sie mit dem ${H.a('schuldnerberatung', 'Haushaltsrechner')}, was frei bleibt, und suchen Sie eine kostenlose Schuldnerberatung. Mit einem Einmalbetrag oder festen Raten können Sie allen Gläubigern einen ${H.a('schuldenerlass', 'Vergleich')} mit gleicher Quote anbieten. Scheitert er, steht die ${H.a('privatinsolvenz', 'Privatinsolvenz')} offen: ${H.num(H.P.insolvenz.abtretung_jahre)} Jahre Abtretung des pfändbaren Einkommens, danach die ${H.a('restschuldbefreiung', 'Restschuldbefreiung')}. Kosten und Unterlagen stehen unter ${H.a('privatinsolvenz-beantragen', 'Privatinsolvenz beantragen')}, das Datum, an dem Sie frei sind, unter ${H.a('privatinsolvenz-dauer', 'Dauer der Privatinsolvenz')}.</p>
<h2>Fristen richtig berechnen</h2>
<p>Eine Frist in Wochen endet am gleichen Wochentag wie die Zustellung. Wird ein Mahnbescheid an einem Donnerstag zugestellt, endet die Widerspruchsfrist zwei Wochen später am Donnerstag um Mitternacht. Der Tag der Zustellung zählt nicht mit. Fällt das Ende auf einen Samstag, einen Sonntag oder einen gesetzlichen Feiertag am Ort des Gerichts, läuft die Frist bis zum Ende des nächsten Werktags. Maßgeblich ist das Land, in dem das Gericht sitzt, nicht Ihr Wohnort: Mahnbescheide werden von zentralen Mahngerichten bearbeitet, die oft in einem anderen Land liegen als Ihre Wohnung. Das Land steht im Briefkopf. Entscheidend ist außerdem der Eingang beim Gericht, nicht der Tag, an dem Sie den Brief einwerfen. Schicken Sie Widerspruch oder Einspruch deshalb einige Tage vor Fristende ab, per Einschreiben oder per Fax, und bewahren Sie den Nachweis auf.</p>
<h2>Wenn mehrere Gläubiger vollstrecken</h2>
<p>Haben Sie mehrere Gläubiger, laufen die Verfahren nebeneinander, jedes mit eigenen Fristen und Kosten. Wer zuerst pfändet, wird zuerst bedient; die anderen gehen leer aus, bis der Erste befriedigt ist. Das treibt die Kosten in die Höhe, ohne dass die Schulden schneller sinken. Spätestens dann ist ein Gesamtplan nötig: eine Liste aller Gläubiger mit Forderung, Stand des Verfahrens und Frist, und ein Angebot an alle mit derselben Quote. Kommt keine Einigung zustande, ist die Privatinsolvenz der Weg, auf dem alle Einzelvollstreckungen enden und am Schluss eine Befreiung steht.</p>
<h2>Was bei einer Pfändung geschützt ist</h2>
<p>Vom Lohn bleibt der pfändungsfreie Betrag nach der Pfändungstabelle, der mit jeder Person, der Sie Unterhalt zahlen, steigt. Auf dem Konto schützt ein Pfändungsschutzkonto, das Ihre Bank auf Antrag einrichten muss, den Grundfreibetrag; mit einer Bescheinigung über Kinder oder Sozialleistungen erhöht er sich. Kindergeld und viele Sozialleistungen sind zusätzlich geschützt. Gegenstände, die Sie für ein bescheidenes Leben und Ihre Arbeit brauchen, darf der Gerichtsvollzieher nicht pfänden. Wer pfändbar ist und wie viel, rechnet diese Website nicht im Detail aus; sie zeigt den Freibetrag dort, wo er für eine Frist oder einen Ausweg zählt.</p>
<h2>Unterlagen, die Sie bereithalten</h2>
<ul><li>Jeden Brief des Gläubigers, des Inkassobüros und des Gerichts, mit Umschlag, weil das Zustelldatum darauf steht.</li>
<li>Den Vertrag oder die Rechnung, um die es geht, und Belege über jede Zahlung.</li>
<li>Ihre Lohnabrechnungen und Kontoauszüge der letzten Monate, falls Raten oder eine Beratung anstehen.</li>
<li>Eine kostenlose Datenkopie der Schufa, um zu sehen, welche Forderungen gemeldet sind.</li></ul>
<p>Mit diesen Unterlagen kann eine Beratung in einem einzigen Termin klären, was sonst über Wochen zusammengesucht werden muss. Legen Sie für jeden Gläubiger eine eigene Mappe an, sortiert nach Datum, und notieren Sie auf dem ersten Blatt die Forderung, den Stand des Verfahrens und die nächste Frist. So sehen Sie auf einen Blick, wo es eilt, und können jede Frist mit den Rechnern dieser Website auf den Tag genau prüfen, bevor sie abläuft.</p>
<h2>Ihre Rechte gegenüber Gläubigern und Inkasso</h2>
<p>Sie dürfen jederzeit eine genaue Aufstellung der Forderung verlangen: Hauptforderung, Zinsen mit Zeitraum und Zinssatz, jede einzelne Kostenposition und alle bisherigen Zahlungen. Ein Inkassobüro muss schon im ersten Schreiben angeben, für wen es handelt, worauf die Forderung beruht und wie sich Zinsen und Kosten zusammensetzen. Fehlt das, fragen Sie schriftlich nach, bevor Sie zahlen. Sie dürfen bei jeder Zahlung bestimmen, worauf sie angerechnet wird; ohne Bestimmung geht sie zuerst auf Kosten, dann auf Zinsen und zuletzt auf die Hauptforderung, die dann weiter verzinst wird. Niemand darf Sie bei Ihrem Arbeitgeber, Ihren Nachbarn oder in sozialen Netzwerken bloßstellen, und niemand darf mit Haft drohen, um eine einfache Rechnung einzutreiben. Wer sich nicht daran hält, kann bei der Aufsicht über Inkassodienstleister gemeldet werden, dem Bundesamt für Justiz. Und schließlich: Eine Forderung, die verjährt ist, müssen Sie nicht bezahlen, wenn Sie sich auf die Verjährung berufen; das Gericht prüft sie nicht von selbst, Sie müssen sie ausdrücklich geltend machen.</p>
<h2>Die Zahlen 2026 und 2027</h2>
${zahlen(H)}
<h2>Wie diese Website rechnet</h2>
<p>Jede Zahl stammt aus einer amtlichen Quelle: Gesetzestexte auf gesetze-im-internet.de, Bundesgesetzblatt, Deutsche Bundesbank, Verhaltensregeln der Wirtschaftsauskunfteien. Fristen zählen wir nach den Regeln des Bürgerlichen Gesetzbuchs und der Zivilprozessordnung, mit den Feiertagen, die im ganzen Land gelten. Ein Feiertag, der nur in einzelnen Gemeinden gilt, ist nicht eingerechnet; Ihre Frist kann dort einen Tag länger sein, nie kürzer. Die Einzelheiten stehen unter ${H.a('method', 'Methode und Quellen')}.</p>
<h2>Was Sie nie tun sollten</h2>
<ul><li>Briefe ungeöffnet liegen lassen: Fristen laufen ab Zustellung, nicht ab dem Öffnen.</li>
<li>Einen neuen Kredit aufnehmen, um alte Raten zu zahlen, ohne einen Plan für alle Schulden.</li>
<li>Einer Firma Geld im Voraus zahlen, die eine Schufa-Löschung oder einen Kredit trotz Schufa verspricht.</li>
<li>Einen Gläubiger bevorzugen, wenn eine Insolvenz absehbar ist: Solche Zahlungen kann ein Verwalter zurückfordern.</li>
<li>Eine verjährte Forderung bezahlen, ohne die Einrede zu kennen: Was gezahlt ist, kommt nicht zurück.</li></ul>
<h2>Wann Sie Hilfe holen</h2>
<p>Sobald eine gerichtliche Frist läuft und Sie die Forderung für falsch halten, sobald mehrere Gläubiger vollstrecken oder sobald Ihr Einkommen die festen Kosten nicht mehr deckt. Anerkannte Schuldnerberatungsstellen der Wohlfahrtsverbände und Kommunen helfen kostenlos; Verbraucherzentralen beraten zu einzelnen Forderungen. Diese Website ersetzt keine Beratung im Einzelfall, sie rechnet nur, was das Gesetz vorgibt.</p>`,
  faqs: (H) => [
    { q: 'Woran erkenne ich, auf welcher Stufe ich bin?', a: `Am Absender und am Umschlag. Mahnungen und Inkassoschreiben kommen per normaler Post von einem Unternehmen. Ein Mahnbescheid und ein Vollstreckungsbescheid kommen vom Amtsgericht in einem gelben Umschlag mit Zustelldatum. Der Gerichtsvollzieher schreibt mit Briefkopf des Amtsgerichts und kündigt einen Termin an. Wählen Sie oben den letzten Brief.` },
    { q: 'Welche Fristen sind wirklich gefährlich?', a: `Die zwei Wochen für den Widerspruch gegen einen Mahnbescheid und die zwei Wochen für den Einspruch gegen einen Vollstreckungsbescheid. Verpassen Sie sie, bekommt der Gläubiger einen Titel, aus dem er dreißig Jahre vollstrecken darf. Fristen in Inkassoschreiben sind dagegen keine gesetzlichen Fristen, auch wenn sie so klingen.` },
    { q: 'Darf ein Inkassobüro pfänden?', a: `Nein. Pfänden darf nur der Gerichtsvollzieher oder das Vollstreckungsgericht, und nur mit einem Titel, etwa einem Vollstreckungsbescheid. Ein Inkassobüro kann einen Mahnbescheid beantragen und den Gläubiger im Vollstreckungsverfahren vertreten. Drohungen mit Haft oder sofortiger Pfändung ohne Titel sind unzulässig und ein Grund zur Beschwerde.` },
    { q: 'Wie viel Geld bleibt mir bei einer Pfändung?', a: `Vom Arbeitseinkommen bleibt seit dem 1. Juli 2026 ohne Unterhaltspflicht mindestens ${H.eur(H.M.freibetrag(0), 2)} im Monat frei, mit Unterhaltspflichten mehr. Auf dem Pfändungsschutzkonto ist ein Guthaben in Höhe des Grundfreibetrags geschützt. Die Beträge ändern sich jedes Jahr zum 1. Juli; die Werte ab Juli 2027 sind noch nicht veröffentlicht.` },
    { q: 'Muss ich auf Anrufe des Inkassos reagieren?', a: `Nein. Wichtig ist die schriftliche Antwort: Bestreiten Sie eine falsche Forderung schriftlich, weisen Sie überhöhte Kosten zurück oder bieten Sie Raten an. Am Telefon sollten Sie nichts anerkennen, was Sie nicht prüfen konnten, denn eine Anerkennung lässt die Verjährung neu beginnen.` },
    { q: 'Was kostet mich die Schuld am Ende insgesamt?', a: `Zur Hauptforderung kommen Verzugszinsen, Inkassokosten bis zur Höhe der Anwaltsgebühren, die Kosten des Mahnverfahrens und jeder Auftrag an den Gerichtsvollzieher. Bei kleinen Forderungen können die Kosten die Schuld selbst übersteigen. Je früher Sie zahlen oder widersprechen, desto weniger kommt hinzu.` },
    { q: 'Ist diese Website eine Rechtsberatung?', a: `Nein. Sie rechnet Fristen und Höchstbeträge nach dem Gesetz und erklärt die Regeln. Ob eine Forderung im Einzelfall besteht, ob ein Widerspruch Erfolg hat oder welcher Weg aus den Schulden für Sie richtig ist, klärt eine Schuldnerberatung, eine Verbraucherzentrale oder ein Anwalt.` },
  ],
};

const en: PageText = {
  slug: '',
  nav: 'Where do I stand?',
  card: 'Which letter you have and what comes next.',
  title: 'Debts in Germany 2026: deadlines, costs and the next step',
  description: 'Reminder, debt collector, court payment order or bailiff? Choose your latest letter: the calculator gives your deadline to the day and your next step.',
  h1: 'Debts in Germany: where do you stand, and what comes next?',
  intro: 'For debts in Germany, choose the latest letter you have received. The calculator gives the deadline now running and takes you to the right tool.',
  resume: (H) => `Anyone in Germany who leaves a bill unpaid nearly always goes through the same stages: reminder, debt collector (<em>Inkasso</em>), court payment order (<em>Mahnbescheid</em>), enforcement order (<em>Vollstreckungsbescheid</em>), bailiff with a statement of assets, and finally the debtor register and a Schufa entry. Each stage costs money, and two set a hard deadline: you can object to a payment order within ${H.num(H.P.frist.widerspruch_wochen)} weeks and appeal against an enforcement order within ${H.num(H.P.frist.einspruch_wochen)} weeks. If the deadline falls on a weekend or a public holiday in your state, it moves to the next working day. This site works out each deadline to the day and the most anyone may charge you, from the statute and the fee tables. <x-ex>Jana from Hamburg owes ${H.eur(ex(H).forderung)} for her phone; her payment order arrived on ${H.date(ex(H).mahnbescheid_zugestellt)} and her objection must reach the court by ${H.date(H.M.widerspruchsfrist(ex(H).mahnbescheid_zugestellt, 'HH').ende)}.</x-ex> If your money is not enough overall, there are ways out: free debt advice, a settlement with creditors, and personal insolvency with discharge after ${H.num(H.P.insolvenz.abtretung_jahre)} years.`,
  body: (H) => `<h2>Debts in Germany: from the first letter to seizure</h2>
<p>The stages follow one another, but not every case goes through all of them. Many creditors hand the claim to a collector after the second reminder; others go straight to the court. Taking Jana, who lives in Hamburg, has one child and earns ${H.eur(ex(H).netto)} net, the path looks like this:</p>
${zeitstrahl(H)}
<h2>Stage 1: bill, reminder and default</h2>
<p>With a reminder, or at the latest ${H.num(H.P.verzug.zahlungsfrist_tage)} days after the due date and invoice if the invoice says so, you are in default. From then the creditor may claim ${H.a('verzugszinsen', 'late-payment interest')}, for consumers ${H.num(H.P.verzug.aufschlag_verbraucher * 100)} points above the base rate, and the cost of pursuing the claim. First check that the claim exists at all and whether it is ${H.a('verjaehrung-rechnung', 'already time-barred')}: ordinary bills become time-barred after ${H.num(H.P.verjaehrung.regel_jahre)} years, counted from the end of the year they arose.</p>
<h2>Stage 2: debt collector</h2>
<p>A collection agency is a private business with no official powers. It may send reminders, call and threaten court action, but it cannot seize anything. You only have to reimburse its costs up to what a lawyer would get; for an undisputed claim the rate is ${H.num(H.P.inkasso.satz_unbestritten, 1)}, or ${H.num(H.P.inkasso.satz_einfach, 1)} if you pay on the first letter. The ${H.a('inkasso', 'collection-fee calculator')} shows the ceiling. You do not pay fees above it; you do pay the principal.</p>
<h2>Stage 3: court payment order</h2>
<p>The payment order comes from the local court in a yellow envelope. The court does not check whether the claim is right. From service you have two weeks to object; a tick on the form is enough. Work out the last day with the ${H.a('mahnbescheid', 'objection calculator')}, which knows your state’s holidays. What the order costs if you do not object is shown under ${H.a('mahnbescheid-kosten', 'payment-order costs')}: a court fee of at least ${H.eur(H.P.mahn.gericht_min)} plus lawyer fees. If the claim is right, paying is usually cheaper than a trial.</p>
<h2>Stage 4: enforcement order</h2>
<p>Without an objection the creditor applies for the enforcement order. It works like a judgment: from service the creditor may enforce, even while you still have ${H.num(H.P.frist.einspruch_wochen)} weeks to ${H.a('vollstreckungsbescheid', 'appeal')}. Once final it can be ${H.a('zwangsvollstreckung', 'enforced')} for ${H.num(H.P.verjaehrung.titel_jahre)} years, and each enforcement step restarts that period.</p>
<h2>Stage 5: bailiff and statement of assets</h2>
<p>The bailiff serves documents, tries for an amicable settlement, seizes valuables and takes the statement of assets. Each task has a fixed fee; the ${H.a('gerichtsvollzieher', 'bailiff costs')} are added to your debt. After the ${H.a('vermoegensauskunft', 'statement of assets')} you have one month to prove full payment; otherwise you are entered in the ${H.a('schuldnerverzeichnis', 'debtor register')}, where the entry stays three years. A payment plan with the bailiff holds this back as long as you keep to it.</p>
<h2>Stage 6: Schufa</h2>
<p>A creditor can report an unpaid, undisputed debt to Schufa. It stays stored for ${H.num(H.P.schufa.offen_jahre)} years; once paid, under certain conditions only ${H.num(H.P.schufa.erledigt_kurz_monate)} months. When your entry disappears is shown under ${H.a('schufa-eintrag-loeschen', 'Schufa entry deletion')}. Nobody can remove a correct entry for money; a wrong one you can have corrected at any time.</p>
<h2>The ways out</h2>
<p>If your income cannot cover all repayments in the long run, a new loan will not help. Check what is left with the ${H.a('schuldnerberatung', 'budget calculator')} and find free debt advice. With a lump sum or fixed instalments you can offer all creditors a ${H.a('schuldenerlass', 'settlement')} at the same rate. If it fails, ${H.a('privatinsolvenz', 'personal insolvency')} is open: ${H.num(H.P.insolvenz.abtretung_jahre)} years of assigning your seizable income, then ${H.a('restschuldbefreiung', 'debt discharge')}. Costs and documents are under ${H.a('privatinsolvenz-beantragen', 'filing for insolvency')}, the date you are free under ${H.a('privatinsolvenz-dauer', 'insolvency duration')}.</p>
<h2>Counting deadlines correctly</h2>
<p>A period in weeks ends on the same weekday as service. If a payment order is served on a Thursday, the objection period ends two weeks later on Thursday at midnight. The day of service does not count. If the end falls on a Saturday, Sunday or public holiday where the court sits, the period runs to the end of the next working day. What counts is the state where the court sits, not where you live: payment orders are handled by central courts that are often in a different state from your home. The state is shown in the letterhead. What also counts is receipt by the court, not the day you post the letter. So send your objection or appeal a few days before the deadline, by registered post or fax, and keep proof.</p>
<h2>When several creditors enforce</h2>
<p>With several creditors the proceedings run side by side, each with its own deadlines and costs. Whoever seizes first is paid first; the others get nothing until the first is satisfied. That drives costs up without the debts falling any faster. At that point an overall plan is needed: a list of all creditors with claim, stage and deadline, and an offer to all at the same rate. If no agreement is reached, personal insolvency is the route that ends all individual enforcement and leads to discharge.</p>
<h2>What is protected from seizure</h2>
<p>From wages, the exempt amount under the garnishment table stays with you, rising with each person you support. On a bank account, a garnishment-protected account, which your bank must set up on request, shields the basic exempt amount; a certificate for children or benefits raises it. Child benefit and many social benefits are protected as well. Items you need for a modest life and your work cannot be seized by the bailiff. This site does not work out garnishment in detail; it shows the exempt amount where it matters for a deadline or a way out.</p>
<h2>Papers to keep ready</h2>
<ul><li>Every letter from the creditor, the collector and the court, with the envelope, because it shows the service date.</li>
<li>The contract or bill in question and proof of every payment.</li>
<li>Your recent payslips and bank statements, in case instalments or advice are needed.</li>
<li>A free Schufa data copy, to see which debts have been reported.</li></ul>
<h2>Your rights towards creditors and collectors</h2>
<p>You may always ask for an exact statement of the claim: principal, interest with period and rate, each cost item and all payments so far. A collector must state in its first letter whom it acts for, what the claim is based on and how interest and costs are made up. If that is missing, ask in writing before you pay. Nobody may shame you in front of your employer, neighbours or on social media, or threaten prison over an ordinary bill. Breaches can be reported to the Federal Office of Justice, which supervises collectors.</p>
<h2>The figures for 2026 and 2027</h2>
${zahlen(H)}
<h2>How this site calculates</h2>
<p>Every figure comes from an official source: statutes on gesetze-im-internet.de, the Federal Law Gazette, the Deutsche Bundesbank and the credit bureaus’ code of conduct. We count deadlines under the rules of the Civil Code and the Code of Civil Procedure, with the holidays that apply across the whole state. A holiday kept only in some municipalities is not counted; your deadline there may be a day longer, never shorter. The details are under ${H.a('method', 'method and sources')}.</p>
<h2>What you should never do</h2>
<ul><li>Leave letters unopened: deadlines run from service, not from when you open them.</li>
<li>Take a new loan to pay old instalments without a plan for all debts.</li>
<li>Pay a firm in advance that promises a Schufa deletion or a loan despite Schufa.</li>
<li>Favour one creditor when insolvency is in sight: an administrator can claw such payments back.</li>
<li>Pay a time-barred claim without knowing the defence: what is paid does not come back.</li></ul>
<h2>When to get help</h2>
<p>As soon as a court deadline is running and you think the claim is wrong, as soon as several creditors are enforcing, or as soon as your income no longer covers your fixed costs. Approved debt-advice services run by charities and local councils help free of charge; consumer advice centres advise on individual claims. This site does not replace individual advice; it only calculates what the law sets.</p>`,
  faqs: (H) => [
    { q: 'How do I know which stage I am at?', a: `From the sender and the envelope. Reminders and collection letters come by ordinary post from a company. A payment order and an enforcement order come from the local court in a yellow envelope with a service date. The bailiff writes on court letterhead and announces an appointment. Choose your latest letter above.` },
    { q: 'Which deadlines are really dangerous?', a: `The two weeks to object to a payment order and the two weeks to appeal against an enforcement order. Miss them and the creditor gets a title it can enforce for thirty years. Deadlines in collection letters are not statutory deadlines, even if they sound like it.` },
    { q: 'Can a debt collector seize my property?', a: `No. Only the bailiff or the enforcement court can seize, and only with a title such as an enforcement order. A collector can apply for a payment order and represent the creditor in enforcement. Threats of prison or immediate seizure without a title are not allowed.` },
    { q: 'How much money do I keep under garnishment?', a: `Since 1 July 2026 at least ${H.eur(H.M.freibetrag(0), 2)} a month of earned income stays free with no dependants, more with dependants. On a garnishment-protected account a balance up to the basic exempt amount is protected. The amounts change every 1 July.` },
    { q: 'Do I have to respond to calls from the collector?', a: `No. What matters is a written reply: dispute a wrong claim in writing, reject excessive fees or offer instalments. On the phone, acknowledge nothing you have not been able to check, because an acknowledgement restarts the limitation period from that day.` },
    { q: 'What will the debt cost me in the end?', a: `On top of the principal come default interest, collection fees up to lawyer rates, the cost of the payment-order procedure and every bailiff instruction. With small debts the costs can exceed the debt itself. The sooner you pay or object, the less is added.` },
    { q: 'Is this site legal advice?', a: `No. It calculates deadlines and maximum amounts under the law and explains the rules. Whether a claim exists in your case, whether an objection will succeed or which way out of debt is right for you is a matter for debt advice, a consumer advice centre or a lawyer.` },
  ],
};

export const HOME: { de: PageText; en: PageText; sources: SourceKey[] } = {
  de, en,
  sources: ['zpo692', 'zpo700', 'zpo339', 'zpo222', 'bgb288', 'bbkbasis', 'rdg13e', 'rvgtab', 'gkgkv', 'gvkostg', 'zpo882e', 'cocdw', 'pfbek2026', 'inso287'],
};
