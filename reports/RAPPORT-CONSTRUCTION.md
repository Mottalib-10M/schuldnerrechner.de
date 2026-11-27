# Rapport de construction — schuldnerrechner.de (site n° 22), 2026-11-26

Dettes côté débiteur, Allemagne, de + en. Port 6522. Rien acheté, rien déployé, aucun remote.

## Domaine
Préféré : **schuldnerrechner.de** (libre). Autres : schuldenfristen.de, mahnbescheidrechner.de (libres). Détail : `reports/DOMAINES.md`.

## Pages
18 pages du plan × 2 langues = 36 pages de contenu (17 outils + accueil « Wo stehe ich ? »), 40 indexables, 56 pages construites
(service, méthode, 2 pages embed du rechner Inkasso). 18 minis, tous testés dans chaque option et chaque langue.

## Contrôles
- `npm run build` : 0 erreur, check-snippets 40/40 conformes.
- `npx vitest run` : 200/200 (dont moteur 40 tests : délais BGB/ZPO + fériés des Länder, RVG, GKG, GvKostG, Pfändung, Basiszins, InsVV, Schufa).
- `npm run check:statique` : EXIT 0 (journal : `reports/schuldnerrechner-check-statique-2026-11-26.log`), 71 sources, 0 morte.
- Non faits cette vague (consigne) : testeurs naïfs, captures, check:navigateur (dont en-tête à 1 024 px), Keyword Planner. Volumes page par page : non mesuré (fourchettes Google Ads de l'étude seulement).

## Paramètres
Tous dans `src/data/params-2026.json`, chacun avec URL officielle (gesetze-im-internet.de, BGBl, Bundesbank, code de conduite des Auskunfteien, lois des Länder sur les fériés).
2026 et 2027 : Pfändung 1.7.2025 et 1.7.2026 sourcés, 1.7.2027 non publié (null) ; Basiszins jusqu'au 1.7.2026, 1.1.2027 non publié (null).

À relire par un juriste :
1. Fériés : seuls les fériés valables dans tout le Land sont comptés ; les fériés communaux sont ignorés (délai affiché jamais trop long).
2. Schufa : point de départ des délais pour dettes payées (on compte depuis le paiement) ; règle des 18 mois datée de l'entrée en vigueur du code de conduite (25.5.2024), application avant cette date non tranchée.
3. Plafond des frais d'Inkasso dans le Mahnverfahren : l'ancien plafond de 25 € (§ 4 Abs. 4 RDGEG a.F.) n'est plus dans le texte ; le mini plafonne aux frais d'avocat (§ 13f RDG) et le signale.
4. InsBekV (publication des décisions d'insolvabilité) non relue ; estimation des frais de Treuhänder (minimums InsVV).
5. Conditions de signalement § 31 BDSG décrites comme pratique seulement ; pages SCHUFA citées en 404 remplacées par le code de conduite.

## Reste à faire avant la mise en ligne
Testeurs naïfs + captures + check:navigateur (verrou Playwright), achat du domaine (lot de 15), déploiement, GA4/Clarity, Search Console. Relecture juridique des 5 points ci-dessus. Valeurs 2027 au 1.1 et 1.7.2027.

## Défauts de trame
1. `_template/src/components/calc/MiniSim.tsx` : pas de champ date (`MiniInput` sans `date`) ; ajouté localement (`src/lib/mini-types.ts` `date?: boolean`, `DateField.tsx` repris d'arbeitnehmerrechner.de). À remonter dans le gabarit.
2. `src/content/content.test.ts` (gabarit) : la règle « aucun nombre littéral ≥ 100 » vise aussi les numéros d'articles et de postes du barème (KV 1100, § 297…) ; il faut les écrire `${'297'}` pour passer. Exclure les nombres précédés de « § », « KV », « VV », « Nr. ».
3. `check-motcle.py` : en anglais, un titre qui commence par le terme allemand (Mahnbescheid, Inkasso) exige ce mot dans le H1, le 1er paragraphe et un H2 ; ici les titres EN ont été passés au terme anglais sauf Inkasso/Mahnbescheid.

---

# Relecture avant la phase de test — 2026-11-26 (soir)

Sources rouvertes ce jour sur le site officiel (texte extrait gardé dans `reports/relecture-brut/*.txt`). Plan de test : `reports/PLAN-TEST.md`.
Fin de relecture : `npm run build` 56 pages, 0 erreur ; `npx vitest run` 202/202 ; `npm run check:statique` EXIT 0, 77 sources, 0 morte, 1 injoignable (mi.niedersachsen.de, 503 passager, lue à 21 h) ; journal `reports/schuldnerrechner-check-statique-relecture-2026-11-26.log`.

## Confirmé mot pour mot (source, phrase lue)

| Point | Source lue le 2026-11-26 | Ce qui est écrit |
|---|---|---|
| Widerspruch 2 semaines | gesetze-im-internet.de/zpo/__692.html | « innerhalb von zwei Wochen seit der Zustellung des Mahnbescheids » |
| Einspruch 2 semaines, 1 mois à l'étranger | …/zpo/__339.html, __700.html | « Die Einspruchsfrist beträgt zwei Wochen; sie ist eine Notfrist » |
| Report au jour ouvré suivant | …/zpo/__222.html | « Sonntag, einen allgemeinen Feiertag oder einen Sonnabend … nächsten Werktages » |
| Widerspruch tardif | …/zpo/__694.html | « solange der Vollstreckungsbescheid nicht verfügt ist » |
| Pfändung 1.7.2025 et 1.7.2026 (1 555,00 → 1 587,40 ; 585,23 → 597,42 ; 326,04 → 332,83 ; 4 766,99 → 4 866,30) | …/pf_ndfreigrbek_2026/BJNR0500A0026.html et …_2025 ; recht.bund.de/bgbl/1/2026/80/VO.html (titre, 19.3.2026, publié 26.3.2026) | texte de la Bekanntmachung ; le moteur redonne **toutes** les cellules du tableau mensuel 2026 (plus de 3 000 cellules comparées, 0 écart) |
| Basiszinssatz (−0,88 … 1,52 % au 1.7.2026) | bundesbank.de/…/basiszinssatz-607820 | tableau « aktueller Stand / gültig ab » |
| Verzugszinsen 5 et 9 points, 40 € | …/bgb/__288.html, __286.html | « fünf Prozentpunkte », « neun Prozentpunkte », « Pauschale in Höhe von 40 Euro », « 30 Tagen » |
| Prescription 3 ans / 30 ans / reprise / suspension 6 mois | …/bgb/__195, 197, 199, 204, 212, 214, 497 | lus |
| RVG § 13 et Anlage 2, VV 1000, 2300, 3305, 3308, 7002, 7008 | …/rvg/__13.html, anlage_1.html, anlage_2.html | 51,50 € ; paliers ; 31,50 € jusqu'à 50 € ; 0,5 / 0,9 / 1,3 ; « zwei Wochen nach der ersten Zahlungsaufforderung » ; 20 %, 20 € |
| GKG § 34, KV 1100 (0,5, min. 38 €), 2310 (0,5), 2320 (2,5), § 58 | …/gkg_2004/… | lus |
| GvKostG KV 100, 205, 207, 208, 260, 604, 711, 716 | …/gvkostg/anlage.html | 12,00 ; 31,20 ; 19,20 ; 9,60 ; 39,50 ; 18,00 ; 3,25 à 16,25 ; 20 %, 3 à 10 € |
| Vermögensauskunft, Schuldnerverzeichnis | …/zpo/__802b, 802c, 802d, 802f, 882c, 882d, 882e, 882f | 12 mois, 2 semaines, 2 ans, 1 mois, 3 ans « seit dem Tag der Eintragungsanordnung » |
| Insolvenz : 3 ans, 5 ans, 11 / 5 / 3 ans, Stundung, exceptions | …/inso/__4a, 287, 287a, 290, 295, 297, 300, 301, 302, 305 | lus |
| InsVV § 2, 13, 14 | …/insvv/__2, __13, __14 | 40 % de 35 000 ; 1 400 ; +210 / +140 ; 1 120 ; 5 % ; 140 par an ; +70 |
| **Schufa** : 3 ans, 18 mois sous 3 conditions, 100 jours, SV, RSB 6 mois, demandes 1 à 3 ans, entrée en vigueur 25.5.2024 | die-wirtschaftsauskunfteien.de/code-of-conduct (PDF 240517_CoC_DW_FINAL.pdf, section IV) | « Der Dreijahreszeitraum beginnt mit Ersteinmeldung sowie jeweils neu mit jeder nachfolgenden Meldung » ; « endet … bereits nach 18 Monaten, wenn … innerhalb von 100 Tagen nach Einmeldung » ; « treten zum 25. Mai 2024 in Kraft » |
| **InsBekV** | …/insobekv/__3.html | « spätestens sechs Monate nach … Rechtskraft der Entscheidung über die Restschuldbefreiung » |
| **§ 13e, § 13f RDG, § 4 RDGEG** | …/rdg/__13e, __13f ; …/rdgeg/__4.html | « nur bis zur Höhe der Vergütung …, die einem Rechtsanwalt … zustehen würde » ; § 4 RDGEG actuel ne contient plus aucun plafond de 25 € |
| Aufsicht Inkasso = Bundesamt für Justiz | …/rdg/__13h.html | « Das Bundesamt für Justiz übt die Aufsicht … aus » |
| Fériés de Bavière, Brandebourg, Basse-Saxe, Rhénanie-du-Nord-Westphalie, Saxe | gesetze-bayern.de, bravors.brandenburg.de, mi.niedersachsen.de, recht.nrw.de, revosax.sachsen.de | listes lues, conformes au moteur |

## Corrigé selon la source (15)

1. **§ 287a InsO, erreur de fond** : le site disait « 5 ans après refus pour manquement aux Obliegenheiten (§ 297) ». § 297 = condamnation pour infraction d'insolvabilité (5 ans) ; les manquements (§ 290 Abs. 1 Nr. 5 à 7, § 296) = 3 ans. Corrigé dans l'outil (`insdauer`), le tableau de `/de/privatinsolvenz-dauer/`, l'anglais et la méthode.
2. **Seconde procédure : 5 ans seulement si la première libération repose sur une demande déposée après le 30.9.2020** (§ 287 Abs. 2 Satz 2) ; l'outil appliquait 5 ans à toute libération antérieure (exemple par défaut : 2016). Corrigé (moteur `rsbSperre`, test, texte) ; pour une libération de l'ancien droit, l'outil dit que le délai de carence de l'ancienne version s'applique (Art. 103k Abs. 3 EGInsO, lu) au lieu d'affirmer 11 ans.
3. **§ 13 InsVV** : la réduction à 1 120 € ne vise que le montant de § 2 Abs. 2 Satz 1 ; les majorations à partir de 11 créanciers restent dues. Le moteur donnait 1 120 € quel que soit le nombre de créanciers. Corrigé + test (12 créanciers : 1 330 €).
4. **§ 2 Abs. 1 InsVV** : le barème complet (26 %, 7,5 %… au-delà de 35 000 €) est maintenant dans les paramètres ; le moteur s'arrêtait à 40 % de 35 000 €.
5. **§ 14 InsVV, Treuhänder** : la majoration de 70 € ne vaut que si de l'argent a été réparti entre plus de 5 créanciers ; elle était comptée d'office (Jana : 749,70 €). Retirée du calcul (499,80 €), dite en toutes lettres ; libellé « mindestens », détail « estimation, le tribunal fixe ». Total de l'exemple : 2 202,50 € → 1 952,60 €.
6. **Frais d'Inkasso dans le Mahnverfahren** : le texte disait « la loi ne chiffre pas » et citait § 13f ; la règle est § 13e Abs. 1 RDG (plafond = honoraires d'avocat), citée et liée ; l'imputation de moitié de la Geschäftsgebühr (VV Vorbemerkung 3 Abs. 4, lue) est signalée comme non déduite.
7. **§ 13f RDG** : la FAQ disait « vaut pour l'extrajudiciaire jusqu'au procès » ; le texte dit « für alle außergerichtlichen und gerichtlichen Aufträge », avec l'exception du Bestreiten. Corrigé.
8. **VV 2300** : « la Geschäftsgebühr va jusqu'à 1,3 » était faux en général ; reformulé (0,9 pour une créance non contestée, 1,3 au plus dans ce cas ; au-delà seulement si contestée et affaire étendue ou difficile).
9. **§ 197 BGB** : le Vollstreckungsbescheid relève de Abs. 1 Nr. 3 (et non Nr. 4) ; corrigé sur deux pages.
10. **Rechtskraft de l'exemple** : 8.1.2027 → 1.1.2027 (lendemain de la fin du délai d'Einspruch du 31.12.2026).
11. **Schufa, RSB** : « 6 mois à compter de la publication » → « à compter de la Rechtskraft de la décision » (§ 3 Abs. 2 InsBekV).
12. **Schufa, signalement** : la FAQ renvoyait à « l'ancienne règle du BDSG » et à « quelques semaines ». § 31 BDSG est **abrogé** (« weggefallen », lu) ; la règle en vigueur est § 37a Abs. 3 BDSG (lu) : deux rappels écrits, premier rappel vieux d'au moins quatre semaines, information préalable, pas de contestation. FAQ réécrite, source ajoutée.
13. **Wegegeld** : distance à vol d'oiseau depuis l'Amtsgericht (KV 711 Anm. 2), le champ disait « trajet du Gerichtsvollzieher ».
14. **Méthode** : « 5 % au-dessus du Basiszinssatz » → « 5 Prozentpunkte » ; phrase Schufa fausse (« nous comptons depuis le jour que nomme le code ») remplacée.
15. **Nächste Restschuldbefreiung** : + 1 jour (cohérent avec « in den letzten elf Jahren vor dem Antrag »).

## Retiré ou marqué « non vérifié » (6)

1. **Fériés de 11 Länder** (BW, BE, HB, HH, HE, MV, RP, SL, ST, SH, TH) : portails juris en JavaScript, illisibles sans navigateur ; bmi.bund.de refuse la requête. Non retirés du calcul (9 fériés fédéraux + fériés régionaux), mais : la page Méthode dit quelles listes ont été lues et lesquelles non ; quand la fin d'un délai tombe sur un férié, l'outil conseille maintenant de faire arriver le courrier AVANT ce jour, ce qui rend l'erreur éventuelle sans effet. **À relire par un humain dans un navigateur** (11 liens dans la page Méthode).
2. **Schufa, point de départ pour une dette payée** : le code ne le dit pas (confirmé à la lecture). Le calcul depuis le paiement reste, mais c'est dit **dans le résultat** (note visible) et plus seulement dans un repli. Paiement avant le 25.5.2024 : 3 ans, avec la phrase « les règles ne disent pas si les 18 mois valent aussi ».
3. Ancien plafond de 25 € : jamais affiché ; le site dit seulement « un plafond fixe ne figure plus dans la loi ».
4. « Un téléviseur reste en général » (jurisprudence non lue) : retiré.
5. « Des vacances de quelques semaines valent en général excuse » (jurisprudence non lue) : retiré, remplacé par le délai d'un an de § 234 Abs. 3 ZPO (lu).
6. « Übergangsregeln … bis zu sechs Jahren » : le chiffre de six ans n'est pas dans Art. 103k EGInsO ; remplacé par « les délais antérieurs, plus longs » ; « Bürgergeld » (nom peut-être changé) → « Sozialleistungen ».

## Défauts trouvés à la lecture du HTML et corrigés

- Année écrite « 2.022 » (séparateur de milliers) sur `/de/zwangsvollstreckung/` et « 2,022 » en anglais.
- Taux « 0.5 / 0.9 / 1.3 » avec un point dans la page allemande (détails et sources de l'outil Inkasso).
- Tableau des délais : sigles « HH », « NW » → noms des Länder ; en-tête « Land des Gerichts ».
- Tableau Pfändung de `/de/privatinsolvenz/` : lignes dans le désordre (3 640 avant 3 240).
- Outil Verjährung : l'exemple n'affichait aucun résultat (« Geben Sie Ihre eigenen Angaben ein ») ; la date de l'exemple s'affiche maintenant, le verdict « verjährt seit » reste tu sur l'exemple.
- Libellés simplifiés : « Gläubiger ist eine Privatperson (dann kommt Umsatzsteuer dazu) », « Antrag von einem Anwalt oder Inkassobüro gestellt », « Vollstreckungsbescheid schon beantragt », « Unterlagen von Schuldnerberatung oder Anwalt vorbereitet », « Weitere Negativeinträge, Schuldnerverzeichnis oder Insolvenz » (2e condition du code).
- « auf Verlangen des Gläubigers » → « des Gerichtsvollziehers » (§ 802c).
- Aucun reste d'un autre site trouvé (nom, pays, monnaie, mentions légales) sur 18 pages allemandes lues en entier et l'accueil + 6 pages anglaises.

## Reste à relire par un humain

1. Les 11 lois de fériés illisibles sans navigateur (ci-dessus).
2. Schufa : point de départ réel pour une dette payée et sort des paiements antérieurs au 25.5.2024 (pratique de la SCHUFA, non écrite dans le code).
3. Estimation des frais d'insolvabilité : la masse prise pour le Verwalter (patrimoine + 36 mois de part saisissable) est une simplification ; la part du Treuhänder (5 %) n'est pas calculée, seulement dite. Sens de « je 5 Gläubiger » (§ 14 Abs. 3 InsVV) non tranché, donc non calculé.
4. Délai de carence de l'ancien droit (§ 287a a.F.) : non lu, donc non chiffré.
5. Affirmations générales sans chiffre non rouvertes une à une (insaisissabilité § 811 ZPO, Enthaftungserklärung, Nullplan, fiscalité d'une remise de dette, Basiskonto).

## Défauts de factory nouveaux

1. `scripts/check-sources.mjs` parcourt `reports/` : des copies HTML de sources officielles rangées dans `reports/sources-relecture/` ont fait passer le contrôle de 77 à 395 « sources » et l'ont mis en échec (liens internes des pages officielles). Contournement : dossier nommé `relecture-brut` (motif ignoré `…-brut`). Le brief de relecture devrait dire où ranger les copies, ou le contrôle ignorer `reports/`.
2. `BRIEF-RELECTURE.md` étape 4 affirme « les choix sont des `[data-boutons] button` » : faux pour un site dont tous les choix ont une valeur d'exemple (`MiniSim.tsx` ne fait des boutons que pour un champ `choisir`). Ici tout est `<select>` : geste `choisir=`. La règle « 5 options au plus → boutons » n'est donc pas tenue par le gabarit pour les Oui / Non.
3. `H.num()` appliqué à une année met un séparateur de milliers (« 2.022 ») : aucun contrôle statique ne le voit.
4. `content.test.ts` ne vérifie pas le format des nombres dans les `details` des minis (« 0.9 » en allemand).

## Test naïf, tour 01 (2026-11-27, reprise après coupure) — NON VALIDÉ

Version testée f06941d (correctif C porté). Contrôles navigateur à 0 (2e passage, 23:45 ; le 1er était sorti à 1 sur 6 pages /en/ « ne charge pas », sans changement de code entre les deux : serveur instable au 1er passage). 165 captures, de-DE, 0 erreur JS, prises après le correctif de `captures.mjs` (a9fa674). Résultats des cas conformes au PLAN-TEST (17.12.2026, 55,62 €, 20.2.2028, 31.12.2025…).

| Testeur | Clarté | Facilité | Utilité |
|---|---|---|---|
| Markus 45 | 8 | 7 | 7 |
| Leon 24 | 7 | 7 | 8 |
| Renate 61 | 6 | 6 | 8 |
| Moyenne | 7,0 | **6,7** | 7,7 |

`check-test-naif.py` : 1 défaut (Facilité 6,7 < 7). Un seul tour (consigne de l'éditeur) : rien corrigé, décisions « non retenu pour ce tour » avec « à corriger » dans `reports/test-naif-2026-11-26-tour01/synthese.md`.

Reproches principaux : (1) Schuldnerberatung : « Raten zu hoch 170 € » en gros alors que le manque est 220 € (vu par 2 testeurs) ; (2) pas de suite pratique au résultat (aucun total Mahnbescheid + Inkasso, rien pour un trop-payé, pas de formule de Verjährung, Inkasso aveugle au stade Mahnbescheid) ; (3) jargon et justification absente (Satz 0,9, Auslagenpauschale, Hauptforderung ; 18 mois « ja » sans les conditions ; plafond identique 89 € / 480 € sans dire « par paliers »).

Défaut du dispositif vu : les 3 testeurs ont perdu de leur mémoire une partie des captures 01 à 08 (limite d'images, 165 images) ; les avis sur les pages d'exemple sont plus généraux, les cas tapés ont été vus en entier.

---

# Portage du correctif D de la factory (2026-11-27) — commit c304d8f

Fait : fusion trois voies (base `banc-D/_trame` 6bc88c2, trame `_trame` 386eb58) de MiniSim, MiniSimAutonome, kit, NumberField,
mini-etat, mini-types, libelles-trame, format, mini-specs (cache `DEJA`), tests 25/27, scripts D2 (check-charte,
check-reste-autre-site, onglet-neuf, check-* remplacés) ; `check:statique` complété (charte, reste-autre-site, relever-statique).
Conflits résolus à la main : MiniSim (champ date du site gardé sous les boutons), mini-specs (MINIS du site + cache).

Specs (18) : `sansEnsuite` au niveau spec (« étape propre à chaque réponse ») et `ensuite` dans chaque réponse ; `minis.test.ts`
vérifie que chaque réponse non vide de chaque option a une étape suivante. Textes d'étape repris des pages déjà relues
(§ 692, 694, 339, 802b ZPO ; § 212, 214, 288 Abs. 3 BGB ; § 305 InsO ; code de conduite Schufa ; Art. 15 DSGVO).
Reproches du tour 01 traités : T2-7/T3-1 (réponse « Nein: Es fehlen 220 € im Monat »), T1-3/T1-4 (Inkasso : champ
« Schon einen Mahnbescheid? », décisif ; Teilwiderspruch ; total avec les frais du Mahnbescheid, « höchstens »), T1-5
(imputation dite dans la note du Mahnbescheid-Kosten), T1-6 (aide « Antrag von einem Anwalt… »), T1-7/T2-8 (Satz 0,9,
Auslagenpauschale, Hauptforderung glosés), T2-1 (trop payé : § 214 Abs. 2 pour la prescription ; Inkasso : « rechnet dieses
Werkzeug nicht », renvoi Verbraucherzentrale — aucune règle de remboursement sans source lue), T2-2 (paliers RVG dits),
T2-3 (« Wie haben Sie reagiert? »), T2-5 (« ja: bezahlt nach 66 Tagen (höchstens 100) »), T2-6 (action d'abord, réserve
gardée), T3-2 (Stundung d'abord), T3-3 (ligne « Frei von den restlichen Schulden : nach 3 Jahren »), T3-4 (aide date),
T3-5 (« nächste Restschuldbefreiung » en Details), T3-6 (« Ich erhebe die Einrede der Verjährung. »), T3-8 (« etwa 11 Jahren »).
Non traités : T1-1 total en une ligne sur l'accueil, T1-8, T2-4 (menu), T3-7 (6e option à l'accueil casserait les boutons).
Pages : la phrase « Jana » du résumé est balisée `<x-ex>` et montrée dans `<Exemple>` sous l'outil (repliée à la 1re saisie) ;
chapeaux « Terme: … » réécrits (nouveau check-motcle). Réserve « fériés de 11 Länder non relus » : inchangée.

Contrôles : build 56 pages, tsc 0, vitest 237/237, check:statique EXIT 0 (`reports/schuldnerrechner-check-statique-2026-11-27.log`).

Défauts de factory vus au portage :
1. `_template/src/components/Exemple.astro` + `check-seo.py` §21 : sortir l'exemple du bloc citable fait tomber 16 pages sous
   120 mots (premier tiers). Contourné : le Clamp garde le résumé entier (exemple aussi dans <Exemple>, `separerExemple`,
   commentaire `shortcut:`).
2. `_template/tests/trame-2026-11-27.test.ts` §2 n'accepte que `spec.ensuite`/`sansEnsuite` : une spec dont l'étape dépend de
   la réponse (`MiniOut.ensuite`) doit écrire un `sansEnsuite` de façade. Le test devrait accepter `run(defaults).ensuite`.
3. `MiniInput.dateExemple` ne connaît que a/m/j/aaaammjj : un champ date d'un seul nombre (jour depuis 1970, `DateField` du
   site) ne peut pas l'utiliser ; dates d'exemple restées fixes (cohérentes avec les textes de Jana).
4. `check-motcle.py` (D2) refuse « Mahnbescheid-Rechner: … » et « Debts in Germany: … » : 20 chapeaux réécrits ici.

## Test naïf, tour 02 (2026-11-27) — NON VALIDÉ

Version testée ad8d997 (code c304d8f). Captures sous verrou (`check-puis-captures.sh`, port auto) : 2e passage EXIT 0, 0 erreur JS,
contrôles navigateur verts ; le 1er était sorti à 1 (Land re-choisi alors que déjà retenu : geste corrigé). Vu à l'écran : réponse
en gros (« Nein: Es fehlen 220 € im Monat », « Ja, die Rechnung ist verjährt »), « Nächster Schritt » sous chaque résultat tapé,
exemple « Beispiel Jana » replié après saisie, Oui / Non et « Der letzte Brief » en boutons, champ décisif « Schon einen
Mahnbescheid? » hors repli, total 336,55 € et Teilwiderspruch affichés.

| Critère | Tour 01 | Tour 02 |
|---|---|---|
| Clarté | 7,0 | 7,0 (8 · 7 · 6) |
| Facilité | 6,7 | 6,3 (7 · 6 · 6) |
| Utilité | 7,7 | 7,3 (7 · 7 · 8) |

`check-test-naif.py` : 1 défaut (Facilité 6,3 < 7). Aucune correction après le tour (consigne). Décisions dans
`reports/test-naif-2026-11-27-tour02/synthese.md`.
Reproches principaux : (1) Inkasso pour qui a déjà payé (aucune option, étape suivante inadaptée, pas de lien vers la Schufa) ;
(2) entrées introuvables depuis l'accueil (Schufa sous « Auswege », « Reicht mein Geld? ») et délai d'exemple de Jana en gros
sur l'accueil ; (3) jargon et notes trop denses (imputation 0,75, paliers « bis 500 € » montrés pour 1 250 €, frais « vorerst
nicht zahlen » sans suite). À vérifier : Schufa « Gelöscht am 20. Februar 2028 » tombe un dimanche.

---

# Portage des correctifs D3 et D4 de la factory (2026-11-27, soir) — commits 162da5f, a1b4135

Fusion trois voies (base `banc-D/_trame` 6910dfa, trame `_trame` d85355f = banc 3072a6b) : mini-etat, mini-types,
libelles-trame, MiniSim (conflit : import DateField du site gardé), MiniSimAutonome, kit, Exemple.astro, PageLayout,
check-saisie, gen-legal-pages, tests 26c (contournement du site retiré, la trame lit les dates ISO et le Land en lettres),
27 ; nouveaux : exemple-page.ts, tests 27b, 27c.

Allègement (priorité de ce tour) :
- les 17 `sansEnsuite` de façade retirés : l'étape suivante vient de chaque réponse (`MiniOut.ensuite`), et le contrôle
  « une étape par issue » (ensuiteFigee) tourne maintenant sur les 18 specs, vert ;
- Inkasso : option « Später alles bezahlt, auch die Gebühren » → aucun calcul, renvoi Verbraucherzentrale /
  Schuldnerberatung (remboursement non sourcé) ; note réduite à l'hypothèse en une phrase (« … solange Sie die Gebühren
  noch nicht bezahlt haben ») ; paliers, « bis 50 € » (seulement si la créance y est), 1,3 contesté et intérêts dans Details ;
- Mahnbescheid-Kosten : note d'une ligne ; imputation « zur Hälfte, höchstens 0,75 » dans Details ; « Auslagen » seul sans
  TVA ; phrase « wer den Prozess verliert » retirée (§ 91 ZPO reste dans Quellen) ;
- Privatinsolvenz : ligne « Davon Verfahrenskosten 0 € » retirée quand rien n'est pfändbar (l'alerte Stundung le dit) ;
- « Fordert eine Privatperson das Geld? (Firma = Nein) » au lieu de « Gläubiger ist eine Privatperson (dann kommt
  Umsatzsteuer dazu) » ;
- accueil : délai de Jana tu tant que rien n'est saisi (`verdict` sur la branche délai du hub) ; menu : Schufa sous
  « Vollstreckung » (« Gerichtsvollzieher, Schufa ») ; page Schuldnerberatung nommée « Reicht mein Geld? » ;
- `<Exemple>` sous l'outil retiré (doublon) : Jana reste dans le paragraphe citable, étiquetée « Beispiel: » et cachée à la
  1re saisie (`exempleEnLigne`, D4 point 7) ;
- Schufa : « Fällt das Ende auf ein Wochenende … nächsten Arbeitstag » retiré (outil et page) : aucune citation du code de
  conduite lu ne le porte (coc.txt, RAPPORT §sources) ; le 20 février 2028 (dimanche) reste la date calculée.
D4 :
- clés `remember` communes : sr-forderung (inkasso, mahnkosten, zinsen), sr-schulden, sr-glaeubiger, sr-unterhalt (sauf
  vergleich, champ nombre et non liste), sr-mb-zugestellt (widerspruch, stand) ;
- `dateExemple: { joursAvant: 1, partie: 'jours' }` sur les dates de signification (widerspruch, stand, einspruch) ;
  phrases d'exemple « gestern zugestellt ». Les autres dates d'exemple restent fixes (cohérentes avec les textes de Jana).
Réserve « fériés de 11 Länder non relus » : inchangée.

Contrôles : build 56 pages, tsc 0, vitest 259/259, check:statique EXIT 0
(`reports/schuldnerrechner-check-statique-2026-11-27-d34.log`).

Défauts de factory vus :
1. `_trame/_template/tests/trame-2026-11-27.test.ts` l. 84 exige toujours `spec.ensuite` ou `sansEnsuite` : une spec dont
   l'étape vient de chaque réponse échoue. Contourné dans le site (même test) : `run(défauts).ensuite` compte aussi,
   commentaire en place. Le `sansEnsuite` de façade, lui, faisait sauter le contrôle par issue (l. 111).
2. `dateExemple` : la phrase `exemple` de la spec reste fixe ; une date d'exemple qui suit le jour ne peut pas être citée
   dans la mention « Beispiel: … » (contourné : « gestern »).

## Test naïf, tour 03 (2026-11-27) — VALIDÉ

Version testée a1b4135. Captures sous verrou (`check-puis-captures.sh`, port auto, `--sans-statique` relancé car code changé) :
EXIT 0, 0 erreur JS, contrôles navigateur verts. Vu à l'écran : date et Land repris de l'accueil sur la page Widerspruch, 1 250 €
repris sur la page Inkasso, accueil avec délai de Jana tu (« Geben Sie Ihre eigenen Angaben ein »), Inkasso avec 4 boutons dont
« Später alles bezahlt », note d'une ligne et « Nächster Schritt » sous chaque résultat, « Auslagen 20 € » sans TVA, Privatinsolvenz
sans ligne « Davon Verfahrenskosten 0 € ».

| Critère | Tour 02 | Tour 03 |
|---|---|---|
| Clarté | 7,0 | 7,3 (8 · 7 · 7) |
| Facilité | 6,3 | 7,0 (7 · 7 · 7) |
| Utilité | 7,3 | 7,3 (7 · 7 · 8) |

`check-test-naif.py` : 0 défaut. Aucune correction après le tour (consigne). Reproches principaux restants : (1) pas de total
créance + frais et conseils différents d'une page à l'autre (opposer / payer / opposer en partie) ; (2) valeur d'exemple d'un choix
non enfoncée et « (Beispielwerte) » (dessin AVANT-APRES-2 non validé) ; accueil centré sur les lettres du tribunal (« Reicht mein
Geld? » au 3e écran, Schufa sous « Vollstreckung ») ; (3) libellés : « (Firma = Nein) » à double sens, « Schufa löscht die
Befreiung », « Bleibt Ihnen 1.480 € » à côté des 170 €, « vorerst / Stundung ».
