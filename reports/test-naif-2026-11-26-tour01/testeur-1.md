# Test naïf – Testeur 1 – Markus (Dortmund, Mahnbescheid 1 250 € + 220 € d'Inkasso)

Sa question : « Jusqu'à quand puis-je réagir, et combien cela va-t-il me coûter ? »

## 1. Concept

**Après 5 s** (accueil, `09-de-2026-12-03-9-1`) : le titre « Schulden: Wo stehen Sie, und was kommt als Nächstes? » et la phrase « Wählen Sie den letzten Brief, den Sie bekommen haben » reprennent mot pour mot la promesse Google. Markus comprend tout de suite : « je choisis ma lettre, on me donne ma date ». Le formulaire est juste en dessous, sans rien à lire avant. C'est clair.

**Après 2 min** : c'est une boîte à calculateurs pour les gens qui ont des dettes (Inkasso, Mahnbescheid, Schufa, insolvabilité, prescription), avec une page par sujet, beaucoup de texte et des liens « Passende Seiten und Rechner ». « Herausgegeben von Radif Partners, unabhängig: keine Kanzlei, kein Inkasso, keine Provision » le rassure : on ne cherche pas à lui vendre un avocat.

**Pour qui** : les débiteurs particuliers en Allemagne. **Bénéfice concret** : une date limite précise au jour près, et un montant « au maximum autorisé » pour les frais d'Inkasso. Pour Markus, les deux moitiés de sa question ont une réponse, mais sur **trois pages différentes**, et il doit additionner les montants lui-même.

## 2. « Tout le monde peut-il comprendre ? »

**Verdict : la date, oui. Le coût, à moitié.**

- La date : n'importe qui la comprend. « Widerspruch bis einschließlich Donnerstag, 17. Dezember 2026 », en très gros, juste sous les champs.
- Le coût, c'est là que Markus décroche :
  - il voit **195,50 €** (« Kosten, die Sie tragen ») puis **141,05 €** (« Höchstens erlaubt »), sans jamais voir un total de ce qu'il doit payer ;
  - le vocabulaire se durcit : « Hauptforderung », « erstattungsfähig », « Gebühr (Satz 0,9) », « Auslagenpauschale », « Vorsteuer » ;
  - la réponse générale contient une **autre date d'exemple** (« bis zum 10. Dezember 2026 ») qui ressemble à la sienne et peut l'induire en erreur.

## 3. Parcours écran par écran

| Écran | Ce que Markus comprend | Où ça coince |
|---|---|---|
| `01-accueil-*` | Le site sert à trouver où il en est avec ses dettes. Le formulaire « Welcher Brief liegt vor Ihnen? » est visible tout de suite. | La page est très longue (12 écrans) : blocs de liens par étape, texte, FAQ. Il n'en a pas besoin, mais elle fait « encyclopédie ». |
| `02-menu-*` | Le menu liste toutes les rubriques, en accord avec les blocs de l'accueil. | Beaucoup d'entrées, avec des mots qu'il ne connaît pas (Vermögensauskunft, Titel, Restschuldbefreiung…). Il n'en a pas besoin. |
| `03` à `08` (pages avec valeurs d'exemple) | Même schéma partout : titre-question, calculateur, gros résultat, texte, FAQ, liens. Il se repère vite d'une page à l'autre. | Les exemples tournent autour de « Jana » (Handyrechnung 480 €, Mahnbescheid du 26. November…). Pour lui, ce prénom sort de nulle part. |
| `09-de-2026-12-03-9-1 / suite1` | Il choisit « Mahnbescheid », tape le 03.12.2026 et choisit Nordrhein-Westfalen. La réponse tombe : « Donnerstag, 17. Dezember 2026 », « Tage ab Zustellung 14 », « Danach: Vollstreckungsbescheid möglich », « Maßgeblich ist der Eingang beim Gericht, nicht der Poststempel ». **La première moitié de sa question est réglée en moins d'une minute.** | Rien sur le coût ici. Il doit deviner qu'il faut cliquer « Widerspruch: alles zum Mahnbescheid » pour en savoir plus. |
| `10-de-mahnbescheid-2026-12-03-1 / suite1` | Mêmes données, reprises automatiquement (le Land est retenu), même date. Mode d'emploi très concret : « Kreuz auf dem beiliegenden Formular, unterschreiben, an das Mahngericht schicken. Eine Begründung ist nicht nötig. » Il sait **quoi faire**. | La page dit « Frist: 2 Wochen » alors que l'accueil disait « Tage ab Zustellung: 14 ». Ce n'est pas grave, mais ce n'est pas la même formulation. Pour le coût, le lien discret « Was kostet der Mahnbescheid? » est en bas de la carte. |
| `10-…-replis-suite2/3` | Le texte confirme les 2 semaines, le report si la date tombe un week-end ou un jour férié, et le mécanisme du Vollstreckungsbescheid. | **Piège** : « Jana bekam ihren Mahnbescheid am 26. November 2026; ihr Widerspruch muss bis zum 10. Dezember 2026 beim Gericht sein. » Une personne pressée qui lit en diagonale retient « 10. Dezember ». Autre point : « Stimmt die Forderung, ist Zahlen meist billiger als Widersprechen » le fait hésiter, puisque sa facture est juste mais que les frais d'Inkasso sont trop élevés. |
| `11-de-mahnbescheid-kosten-1250-*` | Il tape 1 250 et lit « Kosten, die Sie tragen 195,50 € » : Gerichtsgebühr 41 €, Anwalt oder Inkasso 134,50 €, Auslagen und Umsatzsteuer 20 €. Il comprend que le Mahnbescheid lui coûte déjà environ 200 € de plus. | 1) La case « Antrag von einem Anwalt oder Inkassobüro gestellt » est réglée sur « Ja » par défaut, et il ne sait pas quoi répondre. 2) « Hinzu kommen Hauptforderung, Zinsen und die vorgerichtlichen Inkassokosten » : donc combien au total ? Le site ne le dit pas. 3) Dans « Quellen », en petits caractères : « War schon vor Gericht eine Geschäftsgebühr entstanden, wird sie … angerechnet: Das ist hier nicht abgezogen. » C'est exactement son cas, et il ne le lira jamais. Le 195,50 € est peut-être surestimé pour lui. |
| `12-de-inkasso-1250-220-*` | Il tape 1 250 et 220 et lit « Höchstens erlaubt 141,05 € » puis, en gras, « Den Mehrbetrag von 78,95 € müssen Sie nicht zahlen ». **C'est le moment fort** : il a la preuve qu'on lui réclame trop. | 1) Le champ demande les frais « ohne Mahnbescheid », alors que ses 220 € figurent justement **dans** le Mahnbescheid. Il hésite sur ce qu'il doit taper. 2) Le conseil « Zahlen Sie die Hauptforderung und den erlaubten Betrag » ne tient pas compte du fait qu'il est déjà au stade du tribunal. Doit-il payer 1 391,05 € ? Faire opposition seulement sur 78,95 € ? Payer aussi les 195,50 € ? Rien sur l'écran ne relie ce résultat à sa date du 17 décembre. 3) « Ihre Lage: Nicht bestritten » : il ne sait pas s'il « conteste », puisqu'il veut justement contester les frais. |
| `13` à `18` (autres cas) | Les calculateurs Schufa, Schuldnerberatung, Privatinsolvenz et Verjährung marchent pareil et donnent un gros résultat lisible (« 20. Februar 2028 », « Raten zu hoch 170 € », « 1. März 2030 », « Verjährt seit 31. Dezember 2025 »). | Ce n'est pas son sujet. Le titre « Raten zu hoch: 170 € » sur `15` est trompeur : 170 € est ce qui reste de libre, il manque 220 €. |

## 4. Chaque fonction

| Fonction | Trouvée ? | Comprise ? | Utile pour Markus ? | Évidence /5 |
|---|---|---|---|---|
| Aiguillage de l'accueil (« letzter Brief » + date + Land) | Oui, tout de suite | Oui | Très : c'est sa date | 5 |
| Délai Widerspruch (page Mahnbescheid) | Oui, via le lien de l'accueil | Oui, mode d'emploi compris | Oui | 5 |
| Coût du Mahnbescheid | Seulement via un petit lien en bas de la carte | En partie (« Ja/Nein Anwalt ? ») | Oui, mais sans total | 3 |
| Contrôle des frais d'Inkasso | Via « Passende Seiten » ou le menu | Résultat clair, champ ambigu | Très : 78,95 € à ne pas payer | 3 |
| Mémoire des saisies (« Ihre Wahl bleibt nur auf diesem Gerät ») | Oui | Oui, rassurant | Évite de retaper | 4 |
| Replis Details / Quellen / Ausführlich | Oui | Les sources : non (§, VV, RDG) | Faible, alors qu'il y a une info clé pour lui | 2 |
| FAQ (« Was mache ich, wenn das Inkasso zu viel verlangt? ») | Oui | Oui (titres) | Oui, mais placée loin, après le texte | 3 |

## 5. Enchaînement et navigation

- **Bon** : l'accueil mène à la page Mahnbescheid, qui mène au coût (« Was kostet der Mahnbescheid? »). Le Land est retenu d'une page à l'autre. Les fils d'Ariane (« Start / Widerspruch: Frist ») sont clairs. La mise en page est identique sur toutes les pages, donc on s'y retrouve.
- **Mauvais** :
  - le chemin du Mahnbescheid vers le contrôle de l'Inkasso n'est pas guidé, alors que c'est **le** problème de Markus (Inkasso, puis Mahnbescheid). L'accueil ne demande pas « Le Mahnbescheid contient-il des frais d'Inkasso ? » ;
  - aucun écran ne fait la synthèse « à payer au total / à contester / avant le 17.12. » ;
  - les liens de la carte (« Bis wann Widerspruch? », « Ist die Forderung schon verjährt? ») sont en petit texte couleur moutarde. On les rate facilement.

## 6. Difficultés classées

1. **Pas de total, pas de synthèse « mon cas »** (`11`, `12`)
   - *Vécu* : « 195,50 €, 141,05 €, 1 250 €… je dois combien, au final ? »
   - *Reco* : sur la page des coûts, afficher une ligne de total. Texte : « **Insgesamt, wenn Sie jetzt zahlen: ca. 1.586,55 €** (1.250 € Forderung + höchstens 141,05 € Inkasso + 195,50 € Mahnverfahren, ohne Zinsen) ».

2. **Date d'exemple de « Jana » confondable avec la sienne** (`10-…-replis-suite3`)
   - *Vécu* : « bis zum 10. Dezember 2026 », c'est mon délai ? J'ai perdu une semaine ?
   - *Reco* : quand l'utilisateur a saisi sa date, remplacer l'exemple par sa propre date. Sinon, utiliser un exemple très éloigné (autre mois, autre année). Texte : « Beispiel: Zugestellt am 5. März → Widerspruch bis 19. März. »

3. **Le contrôle d'Inkasso ignore le stade Mahnbescheid** (`12`)
   - *Vécu* : « Ohne Mahnbescheid ? Mais mes 220 € sont dedans. Et je paie maintenant, ou je fais opposition ? »
   - *Reco* : changer le libellé du champ et ajouter une phrase si un Mahnbescheid a été reçu. Libellé : « Inkassogebühren aus der Inkasso-Mahnung (stehen oft auch im Mahnbescheid) ». Phrase : « Sie haben schon einen Mahnbescheid? Dann können Sie bis zum 17.12. nur gegen die 78,95 € Widerspruch einlegen (Teilwiderspruch) und den Rest zahlen. »

4. **Conseil « Zahlen ist meist billiger » ambigu** (`10`)
   - *Vécu* : « Ma facture est juste, mais les frais non. Je paie tout ? »
   - *Reco* : « Stimmt die Forderung, aber nicht die Kosten? Widersprechen Sie nur den zu hohen Kosten. »

5. **Une info qui change son montant est cachée dans « Quellen »** (`11-…-replis-suite2`)
   - *Vécu* : il ne la voit pas.
   - *Reco* : sortir la phrase de l'encadré des sources et l'écrire en clair sous le résultat. Texte : « Hat ein Inkassobüro schon vorher Gebühren verlangt, wird ein Teil davon angerechnet: Ihre Kosten sind dann niedriger. »

6. **Question « Antrag von einem Anwalt oder Inkassobüro gestellt » sans aide** (`11`)
   - *Vécu* : « Ja ? Nein ? Je n'en sais rien. »
   - *Reco* : ajouter une aide sous la question. Texte : « Steht im Mahnbescheid unter „Prozessbevollmächtigter“ ein Name? Dann: Ja. »

7. **Jargon dans les résultats** (`11`, `12`)
   - Les mots « Gebühr (Satz 0,9) », « Auslagenpauschale », « erstattungsfähig », « Hauptforderung » et « Vorsteuer » le bloquent.
   - *Reco* : « Gebühr (Satz 0,9) » → « Gebühr des Inkassobüros » ; « Auslagenpauschale » → « Pauschale für Porto usw. » ; « Hauptforderung » → « Ihre eigentliche Rechnung (ohne Zinsen und Gebühren) ».

8. **Lien vers le coût trop discret depuis l'accueil** (`09-…-suite1`)
   - *Vécu* : l'accueil donne la date mais pas le prix. Le lien « Widerspruch: alles zum Mahnbescheid » ne parle pas d'argent.
   - *Reco* : dans la carte de résultat de l'accueil, ajouter un second lien visible : « **Was kostet mich der Mahnbescheid?** ».

## 7. À garder

- L'aiguillage de l'accueil, fidèle à la promesse Google : choisir sa lettre, donner sa date, obtenir son délai.
- La date en très gros, avec le jour de la semaine (« Donnerstag, 17. Dezember 2026 »), juste sous les champs.
- « Maßgeblich ist der Eingang beim Gericht, nicht der Poststempel » : une phrase courte qui lui évite une erreur.
- Le mode d'emploi en une ligne : « Kreuz … unterschreiben … an das Mahngericht schicken. Eine Begründung ist nicht nötig. »
- « Den Mehrbetrag von 78,95 € müssen Sie nicht zahlen » : une phrase en gras, actionnable, qui lui donne du pouvoir.
- Le Land retenu d'une page à l'autre, et la mention « wird nie gesendet ».
- La mention d'indépendance (« keine Kanzlei, kein Inkasso, keine Provision ») et la date « Werte geprüft am 26. November 2026 ».

## 8. Notes

Clarté : 8/10
Facilité : 7/10
Utilité : 7/10
