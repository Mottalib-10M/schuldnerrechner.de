def edit(p, pairs):
    s=open(p,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(p,a[:70],s.count(a)); s=s.replace(a,b)
    open(p,'w',encoding='utf-8').write(s)
C='src/content/'

edit(C+'inkasso.ts',[
("sources: ['rdg13e', 'rdg13a', 'rvg13', 'rvgvv', 'rvgtab', 'ustg12'],","sources: ['rdg13e', 'rdg13a', 'rdg13f', 'rdg13h', 'rvg13', 'rvgvv', 'rvgtab', 'ustg12'],"),
("Den Höchstsatz von ${H.num(H.P.inkasso.satz_max, 1)} gibt es nur bei schwierigen oder bestrittenen Fällen.","Bis ${H.num(H.P.inkasso.satz_max, 1)} geht es nur, wenn der Fall besonders umfangreich oder schwierig war oder Sie die Forderung bestritten haben."),
("The top rate of ${H.num(H.P.inkasso.satz_max, 1)} is only for complex or disputed cases.","It only goes up to ${H.num(H.P.inkasso.satz_max, 1)} when the case was especially extensive or difficult, or you disputed the debt."),
("reicht bis ${H.num(H.P.inkasso.satz_max, 1)}. Für eine unbestrittene Forderung ist sie auf ${H.num(H.P.inkasso.satz_unbestritten, 1)} begrenzt.","ist bei einem Inkasso für eine unbestrittene Forderung auf ${H.num(H.P.inkasso.satz_unbestritten, 1)} begrenzt und beträgt dort höchstens ${H.num(H.P.inkasso.satz_max, 1)}."),
("darf nur verlangt werden, wenn die Sache schwierig oder umfangreich war;","darf nur verlangt werden, wenn die Sache besonders schwierig oder besonders umfangreich war;"),
("goes up to ${H.num(H.P.inkasso.satz_max, 1)}. For an undisputed claim it is capped at ${H.num(H.P.inkasso.satz_unbestritten, 1)}.","is capped at ${H.num(H.P.inkasso.satz_unbestritten, 1)} when a collector pursues an undisputed claim, and can never exceed ${H.num(H.P.inkasso.satz_max, 1)} there."),
("needs a complex or time-consuming case, which the collector must justify.","needs an especially complex or especially time-consuming case, which the collector must justify."),
("Das gilt für die außergerichtliche Tätigkeit bis zu einem Gerichtsverfahren.","Das gilt für außergerichtliche und gerichtliche Aufträge. Eine Ausnahme gibt es nur, wenn Sie die Forderung erst nach dem Auftrag an das Inkasso bestritten haben und deshalb ein Anwalt nötig wurde."),
])

edit(C+'mahnbescheid.ts',[
("return [H.date(d), l, `${H.date(f.ende)}","return [H.date(d), l === 'HH' ? 'Hamburg' : de ? 'Nordrhein-Westfalen' : 'North Rhine-Westphalia', `${H.date(f.ende)}"),
("['Zugestellt am', 'Land', 'Widerspruch bis']","['Zugestellt am', 'Land des Gerichts', 'Widerspruch bis']"),
("['Served on', 'State', 'Object by']","['Served on', 'State of the court', 'Object by']"),
])

edit(C+'mahnbescheid-kosten.ts',[
("sources: ['gkgkv', 'gkg34', 'rvgvv', 'rvg13', 'rvgtab', 'rdg13f'],","sources: ['gkgkv', 'gkg34', 'rvgvv', 'rvg13', 'rvgtab', 'rdg13e', 'rdg13f'],"),
("Das Gesetz nennt für ihre erstattungsfähige Vergütung in diesem Abschnitt keinen eigenen Betrag; der Rechner setzt deshalb die Anwaltsgebühren als Obergrenze an.","Nach ${H.src('rdg13e', '§ 13e Abs. 1 RDG')} kann der Gläubiger ihre Kosten nur bis zur Höhe der Vergütung ersetzt verlangen, die einem Rechtsanwalt für diese Tätigkeit zustünde; einen festen Höchstbetrag nennt das Gesetz nicht mehr. Der Rechner setzt deshalb die Anwaltsgebühren als Obergrenze an."),
("The statute gives no separate figure for their recoverable fee at this stage, so the calculator uses lawyer fees as the ceiling.","Under ${H.src('rdg13e', 's. 13e(1) RDG')} the creditor can recover their costs only up to what a lawyer would be paid for the same work; the statute no longer names a fixed cap. The calculator therefore uses lawyer fees as the ceiling."),
])

edit(C+'vollstreckungsbescheid.ts',[
("'§ 197 Abs. 1 Nr. 4 BGB'","'§ 197 Abs. 1 Nr. 3 BGB'"),("'s. 197(1) no. 4 BGB'","'s. 197(1) no. 3 BGB'"),
("Ein gewöhnlicher Urlaub von wenigen Wochen gilt meist als Entschuldigung, längere Abwesenheit ohne Vorsorge nicht.","Ob Ihre Abwesenheit als Entschuldigung gilt, entscheidet das Gericht im Einzelfall. Später als ein Jahr nach dem Ende der versäumten Frist ist der Antrag nicht mehr möglich."),
("An ordinary holiday of a few weeks is usually accepted as an excuse; a long absence with no arrangements for your post usually is not.","Whether your absence counts as an excuse is for the court to decide in each case. More than one year after the missed deadline, the application is no longer possible."),
])

edit(C+'zwangsvollstreckung.ts',[
("sind Zinsjahre bis einschließlich ${H.num(jana(H).zinsenVerjaehrtBis)} verjährt","sind Zinsjahre bis einschließlich ${String(jana(H).zinsenVerjaehrtBis)} verjährt"),
("interest years up to and including ${H.num(jana(H).zinsenVerjaehrtBis)} are","interest years up to and including ${String(jana(H).zinsenVerjaehrtBis)} are"),
("verjähren rechtskräftig festgestellte Ansprüche und Ansprüche aus Vollstreckungsbescheiden in","verjähren rechtskräftig festgestellte Ansprüche, dazu gehört der rechtskräftige Vollstreckungsbescheid, und Ansprüche aus vollstreckbaren Vergleichen oder Urkunden in"),
("claims established by final judgment and claims under enforcement orders become","claims established by a final decision, which includes a final enforcement order, and claims under enforceable settlements or deeds become"),
])

edit(C+'gerichtsvollzieher.ts',[
(" Auch ein Fernseher bleibt meist."," Was genau dazu gehört, entscheidet der Gerichtsvollzieher nach Ihren Lebensumständen."),
(" A television usually stays too."," What exactly that covers is for the bailiff to decide in light of your circumstances."),
])

edit(C+'vermoegensauskunft.ts',[
("sources: ['zpo802c', 'zpo802d', 'zpo882c', 'zpo882e', 'zpo802b', 'gvkostg'],","sources: ['zpo802c', 'zpo802d', 'zpo882c', 'zpo882d', 'zpo882e', 'zpo802b', 'gvkostg'],"),
("müssen Sie auf Verlangen des Gläubigers Auskunft","müssen Sie auf Verlangen des Gerichtsvollziehers Auskunft"),
("you must disclose your assets at the creditor’s request:","you must disclose your assets when the bailiff requires it:"),
])

edit(C+'schufa-eintrag-loeschen.ts',[
("sources: ['cocdw', 'zpo882e'],","sources: ['cocdw', 'bdsg37a', 'zpo882e'],"),
("a: `In der Praxis, nach der früheren Regel des Bundesdatenschutzgesetzes: bei einer fälligen, unbestrittenen Forderung, wenn Sie nach Fälligkeit mindestens zweimal schriftlich gemahnt wurden, zwischen erster Mahnung und Meldung einige Wochen lagen und Sie vorher über die mögliche Meldung unterrichtet wurden, oder wenn die Forderung tituliert ist. Haben Sie vorher bestritten, ist die Meldung unzulässig.`",
 "a: `Das Bundesdatenschutzgesetz (§ 37a Abs. 3) lässt Auskunfteien für die Bewertung Ihrer Zahlungsfähigkeit nur bestimmte offene Forderungen berücksichtigen: titulierte, ausdrücklich anerkannte, oder solche, bei denen Sie nach Fälligkeit mindestens zweimal schriftlich gemahnt wurden, die erste Mahnung mindestens vier Wochen zurückliegt, Sie vorher auf die mögliche Meldung hingewiesen wurden und Sie nicht bestritten haben. Haben Sie bestritten, verlangen Sie die Löschung.`"),
("a: `In practice, following the former Federal Data Protection Act rule: for a debt that is due and undisputed, if you received at least two written reminders after it fell due, some weeks passed between the first reminder and the report, and you were told beforehand that it might be reported, or if the debt is backed by a court title. If you disputed it first, the report is not allowed.`",
 "a: `The Federal Data Protection Act (s. 37a(3) BDSG) lets credit bureaus use only certain unpaid debts when rating your ability to pay: debts backed by a court title, debts you expressly acknowledged, or debts where you received at least two written reminders after the due date, the first reminder is at least four weeks old, you were told beforehand that it might be reported and you did not dispute it. If you disputed it, ask for deletion.`"),
])

edit(C+'schuldnerberatung.ts',[
("vorrangig für Menschen mit Bürgergeld oder geringem Einkommen.","vorrangig für Menschen mit Sozialleistungen oder geringem Einkommen."),
])

edit(C+'privatinsolvenz.ts',[
("const einkommen = [ex(H).netto, f.grund + f.erste + f.weitere * 2 + f.grund / 2, f.max / 1.5, f.max];","const einkommen = [ex(H).netto, f.grund + f.erste + f.weitere * 2 + f.grund / 2, f.max / 1.5, f.max].sort((a, b) => a - b);"),
("Ohne Insolvenz bleiben die Schulden dagegen bis zu dreißig Jahre durchsetzbar.","Ohne Insolvenz bleiben Schulden mit einem Titel dagegen bis zu dreißig Jahre durchsetzbar."),
("Without insolvency, the debts remain enforceable for up to thirty years.","Without insolvency, debts backed by a court title remain enforceable for up to thirty years."),
])

edit(C+'privatinsolvenz-beantragen.ts',[
("de ? ['Gläubiger', 'Verwalter, mit Stelle', 'Verwalter, ohne Stelle', 'Treuhänder je Jahr'] : ['Creditors', 'Administrator, with agency', 'Administrator, without', 'Trustee per year'],","de ? ['Gläubiger', 'Verwalter, mit Stelle', 'Verwalter, ohne Stelle', 'Treuhänder je Jahr, mindestens'] : ['Creditors', 'Administrator, with agency', 'Administrator, without', 'Trustee per year, minimum'],"),
("H.eur(i(H).treuhaender_min_jahr + (n > 5 ? Math.ceil((n - 5) / 5) * i(H).treuhaender_plus_5 : 0))]),","H.eur(i(H).treuhaender_min_jahr)]),"),
("Der Treuhänder erhält eine Mindestvergütung je Jahr.","Der Treuhänder erhält eine Mindestvergütung je Jahr, oder einen Anteil des Geldes, das bei ihm eingeht, wenn das mehr ist."),
("The trustee gets a minimum fee per year.","The trustee gets a minimum fee per year, or a share of the money received if that is more."),
("nach ${H.src('insvv13', '§ 13 InsVV')} nur ${H.eur(i(H).verwalter_min_stelle)}, wenn eine geeignete Stelle die Unterlagen erstellt hat. Den Treuhänder regelt ${H.src('insvv14', '§ 14 InsVV')},",
 "nach ${H.src('insvv13', '§ 13 InsVV')} sinkt dieser Mindestbetrag auf ${H.eur(i(H).verwalter_min_stelle)}, wenn eine geeignete Stelle die Unterlagen erstellt hat. Ab 11 Gläubigern steigt er in beiden Fällen. Den Treuhänder regelt ${H.src('insvv14', '§ 14 InsVV')}: mindestens ${H.eur(i(H).treuhaender_min_jahr)} je Jahr seiner Tätigkeit, sonst ${H.pct(i(H).treuhaender_quote, 0)} der ersten ${H.eur(i(H).treuhaender_quote_bis)}, die bei ihm eingehen; verteilt er Geld an mehr als 5 Gläubiger, erhöht sich der Mindestbetrag je 5 Gläubiger um ${H.eur(i(H).treuhaender_plus_5)}. Die Umsatzsteuer regelt"),
("die Umsatzsteuer ${H.src('insvv7', '§ 7 InsVV')}.</p>"," ${H.src('insvv7', '§ 7 InsVV')}.</p>"),
("under ${H.src('insvv13', 's. 13 InsVV')} only ${H.eur(i(H).verwalter_min_stelle)} if an approved agency prepared the papers. The trustee is covered by ${H.src('insvv14', 's. 14 InsVV')}, VAT by",
 "under ${H.src('insvv13', 's. 13 InsVV')} that minimum drops to ${H.eur(i(H).verwalter_min_stelle)} if an approved agency prepared the papers. From 11 creditors it rises in both cases. The trustee is covered by ${H.src('insvv14', 's. 14 InsVV')}: at least ${H.eur(i(H).treuhaender_min_jahr)} per year of work, otherwise ${H.pct(i(H).treuhaender_quote, 0)} of the first ${H.eur(i(H).treuhaender_quote_bis)} received; if money is shared among more than 5 creditors, the minimum rises by ${H.eur(i(H).treuhaender_plus_5)} per 5 creditors. VAT is covered by"),
])

edit(C+'privatinsolvenz-dauer.ts',[
("sources: ['inso287', 'inso287a', 'inso300', 'cocdw'],","sources: ['inso287', 'inso287a', 'inso290', 'inso300', 'eginso103k', 'insbekv3', 'cocdw'],"),
("['Versagt wegen Verletzung der Obliegenheiten (§ 297)', `${H.num(i(H).sperre_297_jahre)} Jahre`, `${H.num(i(H).abtretung_jahre)} Jahre`], ['Versagt wegen falscher Angaben oder Pflichtverstößen im Verfahren',",
 "['Versagt wegen einer Verurteilung für eine Insolvenzstraftat (§ 297 InsO)', `${H.num(i(H).sperre_297_jahre)} Jahre`, `${H.num(i(H).abtretung_jahre)} Jahre`], ['Versagt wegen verletzter Auskunfts-, Mitwirkungs- oder Erwerbspflichten oder falscher Angaben in den Verzeichnissen (§ 290 Abs. 1 Nr. 5 bis 7, § 296 InsO)',"),
("[`Refused for breach of duties (s. ${'297'})`, `${H.num(i(H).sperre_297_jahre)} years`, `${H.num(i(H).abtretung_jahre)} years`], ['Refused for false statements or breaches in the procedure',",
 "[`Refused after a conviction for an insolvency offence (s. ${'297'} InsO)`, `${H.num(i(H).sperre_297_jahre)} years`, `${H.num(i(H).abtretung_jahre)} years`], [`Refused for breach of the duties to inform, cooperate or work, or for false statements in the schedules (s. ${'290'}(1) nos. 5 to 7, s. ${'296'} InsO)`,"),
("Wer schon einmal eine Restschuldbefreiung bekommen hat, muss nach einer zweiten Eröffnung ${H.num(i(H).abtretung_jahre_zweite)} Jahre warten,","Wer nach neuem Recht schon einmal eine Restschuldbefreiung bekommen hat, muss nach einer zweiten Eröffnung ${H.num(i(H).abtretung_jahre_zweite)} Jahre warten,"),
("Anyone who has had a discharge before must wait","Anyone who has had a discharge under the new law before must wait"),
("Monate ab der öffentlichen Bekanntmachung, bei Jana also etwa bis","Monate ab der Rechtskraft der Entscheidung, bei Jana also etwa bis"),
("months from the public notice, so for Jana until about","months from the day the decision is final, so for Jana until about"),
("Wurde Ihnen schon einmal Restschuldbefreiung erteilt, beträgt sie ${H.num(i(H).abtretung_jahre_zweite)} Jahre.","Wurde Ihnen auf einen Antrag nach dem 30. September 2020 schon einmal Restschuldbefreiung erteilt, beträgt sie ${H.num(i(H).abtretung_jahre_zweite)} Jahre."),
("If you have been granted discharge before, it is ${H.num(i(H).abtretung_jahre_zweite)} years.","If you were already granted discharge on a petition filed after 30 September 2020, it is ${H.num(i(H).abtretung_jahre_zweite)} years."),
("Liegt ein Sperrgrund vor, gibt das Gericht Ihnen Gelegenheit, den Antrag zurückzunehmen.</p>","Liegt ein Sperrgrund vor, gibt das Gericht Ihnen Gelegenheit, den Antrag zurückzunehmen. Für eine Befreiung nach altem Recht (Antrag vor dem 1. Oktober 2020) gilt nach ${H.src('eginso103k', 'Art. 103k Abs. 3 EGInsO')} die Sperrfrist in der früheren Fassung.</p>"),
("If a bar applies, the court gives you the chance to withdraw the petition.</p>","If a bar applies, the court gives you the chance to withdraw the petition. For a discharge under the old law (petition before 1 October 2020), ${H.src('eginso103k', 'Art. 103k(3) EGInsO')} keeps the waiting period of the earlier version.</p>"),
("Auskunfteien speichern sie nach ihren ${H.src('cocdw', 'Verhaltensregeln')} nicht länger als die Bekanntmachung,","Die Bekanntmachung im Internet wird nach ${H.src('insbekv3', '§ 3 InsBekV')} spätestens sechs Monate nach der Rechtskraft der Entscheidung gelöscht. Auskunfteien speichern sie nach ihren ${H.src('cocdw', 'Verhaltensregeln')} nicht länger als die Bekanntmachung,"),
("Under their ${H.src('cocdw', 'code of conduct')} credit bureaus keep it no longer than the notice,","Under ${H.src('insbekv3', 's. 3 InsBekV')} the online notice is deleted at the latest six months after the decision is final. Under their ${H.src('cocdw', 'code of conduct')} credit bureaus keep it no longer than the notice,"),
("Für Anträge davor gelten Übergangsregeln mit längeren Fristen von bis zu sechs Jahren.","Für Anträge davor gelten die früheren, längeren Fristen weiter, mit einer Staffel für Anträge ab dem 17. Dezember 2019."),
("Earlier petitions follow transitional rules with longer periods of up to six years.","Earlier petitions keep the former, longer periods, with a sliding scale for petitions from 17 December 2019."),
("Die Befreiung bleibt dort sechs Monate ab der Bekanntmachung sichtbar,","Die Befreiung bleibt dort sechs Monate ab der Rechtskraft der Entscheidung sichtbar,"),
("the discharge stays visible there for six months from the notice,","the discharge stays visible there for six months from the day the decision is final,"),
])

edit(C+'verzugszinsen.ts',[
("Den Basiszinssatz legt die Deutsche Bundesbank zum 1. Januar und 1. Juli neu fest;","Den Basiszinssatz gibt die Deutsche Bundesbank zum 1. Januar und 1. Juli neu bekannt;"),
("The Deutsche Bundesbank resets the base rate on 1 January and 1 July;","The Deutsche Bundesbank announces the new base rate on 1 January and 1 July;"),
])
print('ok')
