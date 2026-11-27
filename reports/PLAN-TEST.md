# Plan de test — schuldnerrechner.de (site n° 22, dettes côté débiteur, DE + EN)

État au 2026-11-26, après relecture ; gestes et attendus mis à jour au portage D (2026-11-27), puis D3/D4 (tour 03). Rien de ce plan n'a été exécuté (pas de navigateur dans ce lot).

## Réglages

- Port : **6522** (`npm run preview` = `astro preview --host 127.0.0.1 --port 6522`).
- Langue du test : `--langue=de-DE` (fuseau Europe/Berlin). Second passage facultatif en anglais : `--langue=en-GB`, chemins `/en/…`.
- Site : `--site=schuldnerrechner.de`.
- Lancement (sous le verrou, contrôles navigateur d'abord) :

```
bash ~/Documents/GitHub/_trame/test-naif/check-puis-captures.sh \
  ~/Documents/GitHub/a-publier/Mottalib-10M/schuldnerrechner.de 6522 \
  ~/Documents/GitHub/a-publier/Mottalib-10M/schuldnerrechner.de/reports/test-naif-2026-11-XX/captures \
  --langue=de-DE --site=schuldnerrechner.de \
  / /de/inkasso/ /de/mahnbescheid/ /de/vollstreckungsbescheid/ /de/schufa-eintrag-loeschen/ /de/privatinsolvenz/ /de/verjaehrung-rechnung/ \
  --neuf '<cas 1 a>' '<cas 1 b>' '<cas 1 c>' --neuf '<cas 2 a>' '<cas 2 b>' --neuf '<cas 3 a>' '<cas 3 b>' '<cas 3 c>' '<cas 3 d>'
```

## Gestes de capture

- **Depuis le portage D (2026-11-27)** : tout choix de 5 options au plus (Oui / Non, « Der letzte Brief », « Art des Eintrags », « Wie haben Sie reagiert? ») est une rangée de boutons `[data-boutons] [data-choix=<valeur>]` : geste `cliquer=[data-mini=<mini>] fieldset:has(legend:has-text("<début du libellé>")) [data-choix=<valeur>]` (ou `cliquer=[data-mini=<mini>] [data-choix=<valeur>]` quand le mini n'a qu'une rangée). Les listes de plus de 5 options restent des `<select>` (Land : 16 ; « Personen, denen Sie Unterhalt zahlen » : 6) : `choisir=#<id>=<valeur>`.
- Champ nombre ou date : `taper=#<id>=<valeur>`. Une date se tape au format ISO `AAAA-MM-JJ` (champ `type="date"`). Un montant à décimales se tape avec la virgule en allemand (`76,44`), avec le point en anglais.
- Identifiant d'un champ : `outil-<mini>-<champ>` sur une page outil, `stand-stand-<champ>` sur l'accueil.
- Land du tribunal (liste de 16) : rang dans l'ordre BW 0, BY 1, BE 2, BB 3, HB 4, HH 5, HE 6, MV 7, NI 8, NW 9, RP 10, SL 11, SN 12, ST 13, SH 14, TH 15. Le Land, le revenu net, la créance, les dettes, les nombres de créanciers et de personnes à charge, la date du Mahnbescheid sont retenus d'une page à l'autre (`sr-land`, `sr-netto`, `sr-forderung`, `sr-schulden`, `sr-glaeubiger`, `sr-unterhalt`, `sr-mb-zugestellt`) : dans un même cas, la page suivante les affiche déjà ; ne pas les re-choisir (« écran inchangé » = anomalie, code 1, tour 02).
- Un champ qui n'apparaît qu'après un choix (Schufa « Vollständig bezahlt am », après « Forderung bezahlt ») se tape APRÈS le `choisir=` qui le fait apparaître.
- Les champs du repli « Weitere Angaben ändern » (nombre de créanciers, Umsatzsteuer) ne sont pas tapés dans les cas ci-dessous : ils gardent la valeur d'exemple. Pour en taper un : `ouvrir=#outil details` d'abord.
- Replis sous le résultat (« Details », « Quellen ») : capturés tout seuls dans l'image « -replis ».
- Ne pas mettre de `|` dans un sélecteur (c'est le séparateur des gestes).

## Cas par persona (valeurs à taper après `--neuf`)

Résultats attendus calculés par le moteur du site le 2026-11-26 (`reports/relecture-brut/cas.txt`). À comparer à la capture : un écart est un défaut.

### 1. Cœur de cible, 45 ans — Markus, magasinier à Dortmund (Rhénanie-du-Nord-Westphalie)

Portrait : 45 ans, salarié, à l'aise avec son téléphone, ne connaît rien au droit, ne lit pas les longs paragraphes. Il a trouvé dans sa boîte, le jeudi 3 décembre 2026, une enveloppe jaune du tribunal (Mahngericht en Rhénanie-du-Nord-Westphalie) : un Mahnbescheid pour un rappel d'électricité de 1 250 €, précédé d'une lettre d'Inkasso qui réclamait 220 € de frais. Sa question : « jusqu'à quand puis-je réagir, et combien cela va-t-il me coûter ? »

```
--neuf '/de/|cliquer=[data-mini=stand] [data-choix="2"]|taper=#stand-stand-zugestellt=2026-12-03|choisir=#stand-stand-land=9'
       '/de/mahnbescheid/'
       '/de/mahnbescheid-kosten/|taper=#outil-mahnkosten-forderung=1250'
       '/de/inkasso/|taper=#outil-inkasso-gefordert=220|cliquer=[data-mini=inkasso] fieldset:has(legend:has-text("Mahnbescheid")) [data-choix="1"]'
```

Attendu :
- accueil : « Widerspruch bis einschließlich » **Donnerstag, 17. Dezember 2026** ; Tage ab Zustellung 14 ; lien « Widerspruch: alles zum Mahnbescheid ».
- `/de/mahnbescheid/` (date et Land repris de l'accueil, rien de tapé) : **Donnerstag, 17. Dezember 2026** ; Zustellung Donnerstag, 3. Dezember 2026 ; Frist 2 Wochen.
- `/de/mahnbescheid-kosten/` : « Kosten, die Sie tragen » **195,50 €** ; Gerichtsgebühr 41 € ; Antrag 134,50 € ; Auslagen 20 € ; Details : « Frühere Geschäftsgebühr … höchstens 0,75 ».
- `/de/inkasso/` (créance 1 250 € reprise de la page précédente ; Mahnbescheid : Ja) : « Höchstens erlaubt » **141,05 €** ; Verlangt 220 € ; Zu viel verlangt 78,95 € ; Gebühr : 0,9 × volle Gebühr 134,50 € = 121,05 € ; Pauschale für Porto und Telefon 20 € ; « Mit den Kosten des Mahnbescheids zusammen höchstens » 336,55 € ; alerte « Den Mehrbetrag von 78,95 € müssen Sie nicht zahlen. » ; étape suivante « Widersprechen Sie nur dem zu hohen Teil (78,95 €)… ».

À dire au testeur : « Les captures NN-… sont le cas de Markus sur un téléphone neuf : Mahnbescheid tapé au 3 décembre 2026, tribunal en Nordrhein-Westfalen, 1 250 € de créance, 220 € de frais d'Inkasso réclamés. »

### 2. Jeune pressé, 24 ans — Leon, apprenti à Berlin

Portrait : 24 ans, très à l'aise avec les apps, ferme la page s'il ne comprend pas en quelques secondes. Une salle de sport lui réclame 89 € ; le bureau d'Inkasso ajoute 76,44 € de frais. L'entrée Schufa date du 15 juin 2026 ; il a tout payé le 20 août 2026. Ses questions : « ils ont le droit de demander autant ? » et « quand est-ce que ça disparaît de ma Schufa ? »

```
--neuf '/de/inkasso/|taper=#outil-inkasso-forderung=89|taper=#outil-inkasso-gefordert=76,44'
       '/de/schufa-eintrag-loeschen/|cliquer=[data-mini=schufa] [data-choix="1"]|taper=#outil-schufa-meldung=2026-06-15|taper=#outil-schufa-bezahlt=2026-08-20'
```

Attendu :
- `/de/inkasso/` : « Höchstens erlaubt » **55,62 €** ; Verlangt 76,44 € ; Zu viel verlangt 20,82 € ; Gebühr : 0,9 × volle Gebühr 51,50 € = 46,35 € ; Pauschale 9,27 € ; note « Gerechnet ist, was das Inkasso höchstens verlangen darf, solange Sie die Gebühren noch nicht bezahlt haben. » ; option « Später alles bezahlt, auch die Gebühren » visible ; étape suivante « Schreiben Sie dem Inkassobüro… ».
- `/de/schufa-eintrag-loeschen/` : « Gelöscht am » **20. Februar 2028** ; Kurze Frist (18 Monate) : « ja: bezahlt nach 66 Tagen (höchstens 100), keine weiteren Einträge » ; note « Prüfen Sie das Datum in Ihrer Datenkopie… » ; étape suivante « Fordern Sie Ihre kostenlose Datenkopie… ».

À dire au testeur : « Les captures NN-… sont le cas de Leon sur un téléphone neuf : 89 € de créance, 76,44 € de frais réclamés ; puis une entrée Schufa payée, signalée le 15 juin 2026 et payée le 20 août 2026. »

### 3. Senior méfiante, 61 ans — Renate, vendeuse à temps partiel à Leipzig (Saxe)

Portrait : 61 ans, téléphone pour WhatsApp et la météo, lit lentement et couramment l'allemand, se méfie de l'e-mail, ne comprend pas les sigles. 1 480 € net par mois, personne à charge, 1 310 € de dépenses fixes, 390 € de mensualités réclamées, 23 000 € de dettes au total. Une vieille facture de vente par correspondance, échue le 10 septembre 2022, est encore réclamée. Ses questions : « est-ce que mon argent suffit ? », « que me resterait-il dans une Privatinsolvenz, et quand serais-je libérée ? », « dois-je encore payer cette vieille facture ? »

```
--neuf '/de/schuldnerberatung/|taper=#outil-haushalt-ein=1480|taper=#outil-haushalt-fix=1310|taper=#outil-haushalt-raten=390|taper=#outil-haushalt-schulden=23000'
       '/de/privatinsolvenz/|choisir=#outil-insolvenzrate-unterhalt=0'
       '/de/privatinsolvenz-dauer/|taper=#outil-insdauer-eroeffnung=2027-03-01'
       '/de/verjaehrung-rechnung/|taper=#outil-verjaehrung-faellig=2022-09-10'
```

Attendu :
- `/de/schuldnerberatung/` : réponse en gros **« Nein: Es fehlen 220 € im Monat »** ; dessous « Frei nach festen Kosten : 170 € » ; Schuldenfrei … in etwa 11 Jahren (136 Monaten) ; alerte « Keine neuen Kredite für alte Raten. » ; étape suivante « Melden Sie sich bei einer kostenlosen Schuldnerberatung… ».
- `/de/privatinsolvenz/` (revenu et dettes repris de la page précédente) : « Bleibt Ihnen im Monat » **1.480 €** ; an den Treuhänder 0 € ; bei den Gläubigern 0 € (0,0 %) ; pas de ligne « Davon Verfahrenskosten » ; Frei von den restlichen Schulden : nach 3 Jahren ab Eröffnung ; alerte « Die Verfahrenskosten von etwa 1.952,60 € müssen Sie vorerst nicht zahlen: Sie beantragen die Stundung… » ; étape suivante « Gehen Sie zu einer anerkannten Schuldnerberatung… » ; note « Pfändungsfrei ab 1. Juli 2026: 1.587,40 €… ».
- `/de/privatinsolvenz-dauer/` : « Abtretungsfrist endet am » **1. März 2030** ; Schufa löscht die Befreiung etwa 1. September 2030 ; « nächste Restschuldbefreiung » passée dans Details ; étape suivante « Bis 1. März 2030 erfüllen Sie Ihre Pflichten… ».
- `/de/verjaehrung-rechnung/` : réponse en gros **« Ja, die Rechnung ist verjährt »** ; dessous « Verjährt seit : 31. Dezember 2025 » ; Frist beginnt 1. Januar 2023 ; étape suivante « Zahlen Sie nicht… „Ich erhebe die Einrede der Verjährung.“… ».

À dire au testeur : « Les captures NN-… sont le cas de Renate sur un téléphone neuf : 1 480 € de revenus, 1 310 € de frais fixes, 390 € de mensualités, 23 000 € de dettes ; ouverture de la procédure tapée au 1er mars 2027 ; facture échue le 10 septembre 2022. »

## À relire sur les captures avant de lancer les testeurs

1. Les trois gros résultats ci-dessus (une image vide ou l'exemple de Jana à la place du cas fausse le test).
2. Accueil, cas 1 : le Land affiché est bien « Nordrhein-Westfalen » et la date le 17 décembre.
3. Schufa, cas 2 : le champ « Vollständig bezahlt am » est apparu et porte le 20.08.2026.
4. En-tête à 1 024 px (jamais contrôlé : `check:navigateur` n'a pas tourné sur ce site).
5. Tableaux à trois colonnes ou plus sur téléphone (Sperrfristen, Pfändungstabelle) : fiches empilées lisibles, les libellés longs de la table des Sperrfristen ne débordent pas.

## Points faibles probables (vus à la lecture du HTML, non corrigés)

- Les choix Oui / Non sont des listes déroulantes, pas des boutons (règle « 5 options au plus → boutons » : le composant de la trame ne fait des boutons que pour un champ sans valeur d'exemple).
- Pages Mahnbescheid et Vollstreckungsbescheid : la liste des 16 Länder est longue ; le libellé dit « Sitz des Gerichts », une personne pressée choisira peut-être son propre Land.
- Mots du métier gardés parce que ce sont ceux du courrier reçu : Mahnbescheid, Vollstreckungsbescheid, Vermögensauskunft, Abtretungsfrist, Restschuldbefreiung. « Abtretungsfrist » est le moins connu.
