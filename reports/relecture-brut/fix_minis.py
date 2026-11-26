def edit(p, pairs):
    s=open(p,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(p,a[:60],s.count(a)); s=s.replace(a,b)
    open(p,'w',encoding='utf-8').write(s)

edit('src/lib/minis/insdauer.ts',[
("{ value: '2', label: T(l, 'Versagt (Obliegenheit)', 'Refused (duties)') }, { value: '3', label: T(l, 'Versagt (Unredlichkeit)', 'Refused (dishonesty)') }",
 "{ value: '2', label: T(l, 'Versagt wegen Insolvenzstraftat', 'Refused: insolvency offence') }, { value: '3', label: T(l, 'Versagt wegen Pflichtverletzung', 'Refused: breach of duties') }"),
("def: J('2016-05-01')","def: J('2024-05-01')"),
("""      alert: T(l, 'Vorher ist der Antrag auf Restschuldbefreiung unzulässig. Das Gericht lässt Sie den Eröffnungsantrag zurücknehmen.', 'Until then the application for discharge is inadmissible. The court lets you withdraw the petition.'),""",
 """      alert: s.altesRecht ? T(l, 'Diese Befreiung fällt unter das alte Recht (Antrag vor dem 1. Oktober 2020): Für sie gilt die Sperrfrist in der früheren Fassung des Gesetzes, nicht die hier gerechneten 11 Jahre. Fragen Sie das Insolvenzgericht oder eine Schuldnerberatung.', 'This discharge falls under the old law (petition before 1 October 2020): the waiting period of the earlier version of the statute applies, not the 11 years computed here. Ask the insolvency court or a debt-advice agency.') : T(l, 'Vorher ist der Antrag auf Restschuldbefreiung unzulässig. Das Gericht lässt Sie den Eröffnungsantrag zurücknehmen.', 'Until then the application for discharge is inadmissible. The court lets you withdraw the petition.'),"""),
("'§ 287a Abs. 2 InsO (11, 5 und 3 Jahre vor dem Eröffnungsantrag). Hier mit dem Eröffnungsdatum gerechnet; maßgeblich ist der Tag des Antrags.', 's. 287a(2) InsO (11, 5 and 3 years before the petition). Computed here with the opening date; the date of the petition is what counts.'",
 "'§ 287a Abs. 2 InsO: 11 Jahre nach erteilter Befreiung, 5 Jahre nach Versagung wegen einer Insolvenzstraftat (§ 297 InsO), 3 Jahre nach Versagung wegen § 290 Abs. 1 Nr. 5, 6 oder 7 oder § 296 InsO, jeweils vor dem Eröffnungsantrag. Hier mit dem Eröffnungsdatum gerechnet; maßgeblich ist der Tag des Antrags. Befreiung nach altem Recht: Art. 103k Abs. 3 EGInsO.', 's. 287a(2) InsO: 11 years after a discharge, 5 years after refusal for an insolvency offence (s. 297 InsO), 3 years after refusal under s. 290(1) nos. 5, 6 or 7 or s. 296 InsO, each counted back from the petition. Computed here with the opening date; the date of the petition is what counts. Discharge under the old law: Art. 103k(3) EGInsO.'"),
("const e = insolvenzEnde(eroef, vorher === 'erteilt');","const e = insolvenzEnde(eroef, s.abtretungJahre === P.insolvenz.abtretung_jahre_zweite);"),
("""      note: T(l, 'Befreit sind Sie mit dem Beschluss""","""      alert: vorher === 'erteilt' && !s.altesRecht ? T(l, `Die ${P.insolvenz.abtretung_jahre_zweite} Jahre gelten nur, wenn die frühere Befreiung auf einem Antrag nach dem 30. September 2020 beruht. Sonst sind es ${P.insolvenz.abtretung_jahre} Jahre.`, `The ${P.insolvenz.abtretung_jahre_zweite} years apply only if the earlier discharge rests on a petition filed after 30 September 2020. Otherwise it is ${P.insolvenz.abtretung_jahre} years.`) : undefined,
      note: T(l, 'Befreit sind Sie mit dem Beschluss"""),
("`Die Schufa-Zeile setzt die Bekanntmachung des Beschlusses am Fristende an; tatsächlich zählen die ${P.schufa.rsb_monate} Monate ab der Veröffentlichung.`, `The Schufa line assumes the decision is published when the period ends; in fact the ${P.schufa.rsb_monate} months run from publication.`",
 "`Die Schufa-Zeile nimmt an, dass der Beschluss am Fristende rechtskräftig wird; tatsächlich laufen die ${P.schufa.rsb_monate} Monate ab der Rechtskraft der Entscheidung, also einige Wochen später.`, `The Schufa line assumes the decision becomes final when the period ends; in fact the ${P.schufa.rsb_monate} months run from the day the decision is final, so a few weeks later.`"),
("Verhaltensregeln der Wirtschaftsauskunfteien, IV Nr. 2 b.`","Verhaltensregeln der Wirtschaftsauskunfteien, IV Nr. 2 b; § 3 Abs. 2 InsBekV (Löschung sechs Monate nach Rechtskraft).`"),
("credit bureaus’ code of conduct, IV no. 2 b.`","credit bureaus’ code of conduct, IV no. 2 b; s. 3(2) InsBekV (deletion six months after the decision is final).`"),
])

edit('src/lib/minis/inskosten.ts',[
("[T(l, `Treuhänder, ${P.insolvenz.abtretung_jahre} Jahre (mit Umsatzsteuer)`, `Trustee, ${P.insolvenz.abtretung_jahre} years (with VAT)`)",
 "[T(l, `Treuhänder, mindestens, ${P.insolvenz.abtretung_jahre} Jahre (mit Umsatzsteuer)`, `Trustee, minimum, ${P.insolvenz.abtretung_jahre} years (with VAT)`)"),
("[T(l, 'Insolvenzverwalter (mit Umsatzsteuer)', 'Insolvency administrator (with VAT)')","[T(l, 'Insolvenzverwalter, geschätzt (mit Umsatzsteuer)', 'Insolvency administrator, estimate (with VAT)')"),
("details: T(l, `Mindestvergütungen gerechnet; bei größerer Masse steigt der Verwalteranteil (${Math.round(P.insolvenz.verwalter_quote * 100)} % der ersten ${euros(P.insolvenz.verwalter_quote_bis, l)}). Treuhänder: Mindestbetrag je Jahr. Ohne Auslagen und öffentliche Bekanntmachungen.`, `Minimum fees used; with a larger estate the administrator’s share rises (${Math.round(P.insolvenz.verwalter_quote * 100)}% of the first ${euros(P.insolvenz.verwalter_quote_bis, l)}). Trustee: minimum per year. Expenses and public notices not included.`),",
 "details: T(l, `Eine Schätzung: Das Gericht setzt die Vergütung fest. Verwalter: Staffel nach der Masse (${Math.round(P.insolvenz.verwalter_quote * 100)} % der ersten ${euros(P.insolvenz.verwalter_quote_bis, l)}, darüber weniger), mindestens ${euros(P.insolvenz.verwalter_min, l)}, mit vorbereitetem Antrag ${euros(P.insolvenz.verwalter_min_stelle, l)}, ab 11 Gläubigern mehr. Treuhänder: Mindestbetrag von ${euros(P.insolvenz.treuhaender_min_jahr, l)} je Jahr, für volle ${P.insolvenz.abtretung_jahre} Jahre gerechnet; er wird erst nach Aufhebung des Verfahrens tätig. Geht Geld bei ihm ein, erhält er ${Math.round(P.insolvenz.treuhaender_quote * 100)} % der ersten ${euros(P.insolvenz.treuhaender_quote_bis, l)}, wenn das mehr ist; verteilt er an mehr als 5 Gläubiger, steigt der Mindestbetrag je 5 Gläubiger um ${euros(P.insolvenz.treuhaender_plus_5, l)}. Ohne Auslagen und öffentliche Bekanntmachungen.`, `An estimate: the court sets the fees. Administrator: sliding scale on the estate (${Math.round(P.insolvenz.verwalter_quote * 100)}% of the first ${euros(P.insolvenz.verwalter_quote_bis, l)}, less above), at least ${euros(P.insolvenz.verwalter_min, l)}, or ${euros(P.insolvenz.verwalter_min_stelle, l)} with a prepared application, more from 11 creditors. Trustee: minimum of ${euros(P.insolvenz.treuhaender_min_jahr, l)} per year, counted for a full ${P.insolvenz.abtretung_jahre} years; the trustee only starts once the proceedings are closed. If money comes in, the trustee gets ${Math.round(P.insolvenz.treuhaender_quote * 100)}% of the first ${euros(P.insolvenz.treuhaender_quote_bis, l)} when that is more; if it is shared among more than 5 creditors, the minimum rises by ${euros(P.insolvenz.treuhaender_plus_5, l)} per 5 creditors. Expenses and public notices not included.`),"),
("§ 2 Abs. 2 und § 13 InsVV (Verwalter)","§ 2 Abs. 1 und 2, § 13 InsVV (Verwalter)"),("s. 2(2) and s. 13 InsVV (administrator)","s. 2(1), (2) and s. 13 InsVV (administrator)"),
("label: T(l, 'Antrag über Schuldnerberatungsstelle oder Anwalt vorbereitet', 'Application prepared by a debt-advice agency or lawyer')","label: T(l, 'Unterlagen von Schuldnerberatung oder Anwalt vorbereitet', 'Papers prepared by a debt-advice agency or lawyer')"),
])

edit('src/lib/minis/mahnkosten.ts',[
("§ 79 Abs. 2 Nr. 4 ZPO (Inkasso im Mahnverfahren), § 91 ZPO (Erstattung). Für Inkassounternehmen im Mahnverfahren ist die Höhe der erstattungsfähigen Vergütung im Gesetz nicht beziffert; hier als Obergrenze die Anwaltsgebühren.`",
 "§ 79 Abs. 2 Nr. 4 ZPO (Inkasso im Mahnverfahren), § 91 ZPO (Erstattung). Inkassounternehmen: nach § 13e Abs. 1 RDG nur bis zur Höhe der Vergütung, die einem Rechtsanwalt zustünde; ein fester Höchstbetrag steht nicht mehr im Gesetz. War schon vor Gericht eine Geschäftsgebühr entstanden, wird sie zur Hälfte, höchstens mit 0,75, angerechnet (RVG VV Vorbemerkung 3 Abs. 4): Das ist hier nicht abgezogen.`"),
("s. 79(2) no. 4 ZPO (collectors in payment-order proceedings), s. 91 ZPO (recovery). The statute sets no figure for a collector’s recoverable fee in these proceedings; lawyer fees are used here as the ceiling.`",
 "s. 79(2) no. 4 ZPO (collectors in payment-order proceedings), s. 91 ZPO (recovery). Collectors: under s. 13e(1) RDG only up to what a lawyer would be paid; the statute no longer sets a fixed cap. Where a pre-court fee already arose, half of it, at most a rate of 0.75, is credited (RVG fee schedule, preliminary note 3(4)): that credit is not deducted here.`"),
("label: T(l, 'Antrag durch Anwalt oder Inkasso', 'Filed by a lawyer or collector')","label: T(l, 'Antrag von einem Anwalt oder Inkassobüro gestellt', 'Filed by a lawyer or a collection agency')"),
("label: T(l, 'Auch Vollstreckungsbescheid', 'Enforcement order too')","label: T(l, 'Vollstreckungsbescheid schon beantragt', 'Enforcement order already applied for')"),
("label: T(l, 'Gläubiger ist Privatperson (Umsatzsteuer)', 'Creditor is a private person (VAT)')","label: T(l, 'Gläubiger ist eine Privatperson (dann kommt Umsatzsteuer dazu)', 'Creditor is a private person (VAT is then added)')"),
])

edit('src/lib/minis/inkasso.ts',[
("label: T(l, 'Gläubiger ist Privatperson (darf Umsatzsteuer verlangen)', 'Creditor is a private person (VAT may be charged)')","label: T(l, 'Gläubiger ist eine Privatperson (dann kommt Umsatzsteuer dazu)', 'Creditor is a private person (VAT is then added)')"),
("{ value: '2', label: T(l, 'Bestritten oder schwierig', 'Disputed or complex') }","{ value: '2', label: T(l, 'Bestritten oder besonders schwierig', 'Disputed or especially complex') }"),
("note: T(l, 'Gilt für Inkasso gegen Verbraucher. Verzugszinsen kommen gesondert hinzu.', 'Applies to collection against consumers. Default interest comes on top separately.'),",
 "note: fall === 'bestritten' ? T(l, 'Haben Sie die Forderung bestritten, ist mehr als dieser Betrag nur erlaubt, wenn die Sache umfangreich oder schwierig war. Verzugszinsen kommen gesondert hinzu.', 'If you disputed the debt, more than this amount is only allowed where the matter was extensive or difficult. Default interest comes on top separately.') : T(l, 'Gilt für Inkasso gegen Verbraucher. Verzugszinsen kommen gesondert hinzu.', 'Applies to collection against consumers. Default interest comes on top separately.'),"),
("[T(l, 'Satz bei Zahlung nach erstem Schreiben', 'Rate if paid after the first letter'), String(P.inkasso.satz_einfach)], [T(l, 'Satz unbestritten', 'Rate if not disputed'), String(P.inkasso.satz_unbestritten)], [T(l, 'Höchstsatz', 'Maximum rate'), String(P.inkasso.satz_max)]]",
 "[T(l, `Satz bei Zahlung binnen ${P.inkasso.einfach_tage} Tagen nach dem ersten Schreiben`, `Rate if paid within ${P.inkasso.einfach_tage} days of the first letter`), satz(P.inkasso.satz_einfach)], [T(l, 'Satz unbestritten', 'Rate if not disputed'), satz(P.inkasso.satz_unbestritten)], [T(l, 'Satz bestritten oder besonders schwierig', 'Rate if disputed or especially complex'), satz(P.inkasso.satz_max)]]"),
("[T(l, `Gebühr (Satz ${String(m.satz).replace('.', l === 'en' ? '.' : ',')})`, `Fee (rate ${m.satz})`), euros(m.gebuehr, l)],","[T(l, `Gebühr (Satz ${satz(m.satz)})`, `Fee (rate ${m.satz})`), euros(m.gebuehr, l)],"),
("    const fall = ([","    const satz = (x: number) => (l === 'en' ? String(x) : String(x).replace('.', ','));\n    const fall = (["),
("VV 2300 Anm. 2 (Sätze ${P.inkasso.satz_einfach} / ${P.inkasso.satz_unbestritten} / ${P.inkasso.satz_max})","VV 2300 Anm. 1 und 2 (Sätze ${satz(P.inkasso.satz_einfach)} / ${satz(P.inkasso.satz_unbestritten)} / ${satz(P.inkasso.satz_max)})"),
("VV 2300 note 2 (rates","VV 2300 notes 1 and 2 (rates"),
("label: T(l, 'Nach erstem Schreiben bezahlt', 'Paid after the first letter')","label: T(l, 'Gleich nach dem ersten Schreiben bezahlt', 'Paid right after the first letter')"),
])

edit('src/lib/minis/gvkosten.ts',[
("label: T(l, 'Weg des Gerichtsvollziehers (einfache Strecke)', 'Bailiff’s trip (one way)')","label: T(l, 'Entfernung vom Amtsgericht zu Ihnen (Luftlinie)', 'Distance from the local court to you (straight line)')"),
("Wegegeld nach Entfernung in Stufen von","Wegegeld nach der Luftlinie vom Amtsgericht oder vom Büro des Gerichtsvollziehers, wenn es näher liegt, in Stufen von"),
("Travel allowance by distance in steps from","Travel allowance by straight-line distance from the local court, or from the bailiff’s office if nearer, in steps from"),
])

edit('src/lib/minis/titel.ts',[
("exemple: T(l, 'Beispiel: Jana, Vollstreckungsbescheid rechtskräftig seit 8. Januar 2027, noch nicht vollstreckt', 'Example: Jana, enforcement order final since 8 January 2027, not yet enforced'),",
 "exemple: T(l, `Beispiel: Jana, Vollstreckungsbescheid rechtskräftig seit ${datum(EX.rechtskraft, 'de')}, noch nicht vollstreckt`, `Example: Jana, enforcement order final since ${datum(EX.rechtskraft, 'en')}, not yet enforced`),"),
("help: T(l, 'Vollstreckungsbescheid: zwei Wochen nach Zustellung, wenn kein Einspruch kam.', 'Enforcement order: two weeks after service if no appeal was made.')","help: T(l, 'Vollstreckungsbescheid: der Tag nach Ablauf der Einspruchsfrist, wenn kein Einspruch kam.', 'Enforcement order: the day after the appeal period ended, if no appeal was made.')"),
("'§ 197 Abs. 1 Nr. 3 und 4, Abs. 2 BGB (30 Jahre; künftig fällige Zinsen nach § 195)","'§ 197 Abs. 1 Nr. 3 und 4, Abs. 2 BGB (30 Jahre für rechtskräftig festgestellte Ansprüche, vollstreckbare Vergleiche und Urkunden; künftig fällige Zinsen nach § 195)"),
])

edit('src/lib/minis/verjaehrung.ts',[
("datum(x.ende, l)], verdict: true,","datum(x.ende, l)], verdict: vj || x.gehemmt, // la date d'un exemple non prescrit se lit sans risque ; « prescrit » reste tu sur l'exemple"),
])

# Schufa : point de départ dit à l'écran, 2e condition dans le libellé
edit('src/lib/minis/schufa.ts',[
("label: T(l, 'Weitere offene Negativeinträge', 'Other negative entries')","label: T(l, 'Weitere Negativeinträge, Schuldnerverzeichnis oder Insolvenz', 'Other negative entries, debtor register or insolvency')"),
("[T(l, 'Bezahlen Sie jetzt', 'If you pay now'), T(l, 'beginnt eine neue Frist ab Zahlung', 'a new period runs from payment')]","[T(l, 'Bezahlen Sie jetzt', 'If you pay now'), T(l, 'gilt die Frist für bezahlte Forderungen', 'the period for paid debts applies')]"),
("""      details: T(l, 'Für bezahlte Forderungen lassen""","""      note: art === 'erledigt' ? T(l, 'Gerechnet ab dem Tag der vollständigen Zahlung. Die Regeln der Auskunfteien nennen den Starttag nicht: Maßgeblich ist das Datum in Ihrer Datenkopie.', 'Counted from the day of full payment. The credit bureaus’ rules do not name the starting day: the date in your data copy is what counts.') : undefined,
      details: T(l, 'Für bezahlte Forderungen lassen"""),
("Wir rechnen ab dem Tag der vollständigen Zahlung; prüfen Sie das Datum in Ihrer Datenkopie.","Wir rechnen ab dem Tag der vollständigen Zahlung; prüfen Sie das Datum in Ihrer Datenkopie. Bei Zahlung vor dem 25. Mai 2024, dem Tag, an dem die Regeln in Kraft traten, rechnen wir mit 3 Jahren: Ob die 18 Monate auch dafür gelten, sagen die Regeln nicht."),
("We count from the day of full payment; check the date in your data copy.","We count from the day of full payment; check the date in your data copy. For a payment before 25 May 2024, the day the rules came into force, we use 3 years: the rules do not say whether the 18 months apply to it."),
("`Die 18 Monate gelten nur, wenn Sie innerhalb von ${P.schufa.kurz_tage} Tagen nach der Meldung bezahlt haben und es keine anderen Negativeinträge gibt.`, `The 18 months apply only if you paid within ${P.schufa.kurz_tage} days of the report and there are no other negative entries.`",
 "`Die 18 Monate gelten nur, wenn Sie innerhalb von ${P.schufa.kurz_tage} Tagen nach der Meldung bezahlt haben, keine weiteren Negativeinträge gemeldet sind und nichts aus Schuldnerverzeichnis oder Insolvenz vorliegt.`, `The 18 months apply only if you paid within ${P.schufa.kurz_tage} days of the report, no other negative entries have been reported and there is nothing from the debtor register or an insolvency.`"),
])

# Délais : conseil prudent quand la fin tombe sur un jour férié (liste des fériés non relue pour 11 Länder)
VOR_DE = " Schicken Sie ihn so ab, dass er schon vor diesem Tag beim Gericht ist: Dann spielt es keine Rolle, ob der Feiertag am Gerichtsort gilt."
VOR_EN = " Send it so that it reaches the court before that day: then it does not matter whether the holiday applies where the court sits."
edit('src/lib/minis/widerspruch.ts',[
("und verschiebt sich auf den nächsten Werktag.`, `The deadline fell on ${datum(f.roh, l, true)} (${f.grund === 'feiertag' ? 'public holiday' : 'weekend'}) and moves to the next working day.`)",
 "und verschiebt sich auf den nächsten Werktag.${f.grund === 'feiertag' ? '" + VOR_DE + "' : ''}`, `The deadline fell on ${datum(f.roh, l, true)} (${f.grund === 'feiertag' ? 'public holiday' : 'weekend'}) and moves to the next working day.${f.grund === 'feiertag' ? '" + VOR_EN + "' : ''}`)"),
("Nur landesweite Feiertage gezählt; ein nur örtlicher Feiertag am Gerichtsort ist nicht berücksichtigt.'","Nur landesweite Feiertage gezählt; ein nur örtlicher Feiertag am Gerichtsort ist nicht berücksichtigt. Maßgeblich ist das Feiertagsgesetz des Landes, in dem das Gericht sitzt.'"),
("Only state-wide holidays are counted; a purely local holiday where the court sits is not.'","Only state-wide holidays are counted; a purely local holiday where the court sits is not. The holiday act of the state where the court sits is what counts.'"),
])
edit('src/lib/minis/einspruch.ts',[
("`Das Fristende fiel auf ${datum(f.roh, l, true)} und verschiebt sich auf den nächsten Werktag.`, `The deadline fell on ${datum(f.roh, l, true)} and moves to the next working day.`",
 "`Das Fristende fiel auf ${datum(f.roh, l, true)} und verschiebt sich auf den nächsten Werktag.${f.grund === 'feiertag' ? '" + VOR_DE + "' : ''}`, `The deadline fell on ${datum(f.roh, l, true)} and moves to the next working day.${f.grund === 'feiertag' ? '" + VOR_EN + "' : ''}`"),
])
edit('src/lib/minis/stand.ts',[
("`Fristende fiel auf ${datum(f.roh, l, true)} und verschiebt sich auf den nächsten Werktag.`, `The deadline fell on ${datum(f.roh, l, true)} and moves to the next working day.`",
 "`Fristende fiel auf ${datum(f.roh, l, true)} und verschiebt sich auf den nächsten Werktag.${f.grund === 'feiertag' ? '" + VOR_DE + "' : ''}`, `The deadline fell on ${datum(f.roh, l, true)} and moves to the next working day.${f.grund === 'feiertag' ? '" + VOR_EN + "' : ''}`"),
])
print('ok')
