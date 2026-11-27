# Test naïf – Testeur 2 – Leon

*Leon, 24 ans, apprenti à Berlin. Une salle de sport réclame 89 €, l'Inkasso ajoute 76,44 € de frais. Entrée Schufa le 15/06/2026, tout payé le 20/08/2026. Ses questions : « ils ont le droit de demander autant ? » et « quand est-ce que ça disparaît de ma Schufa ? »*

## 1. Concept

**Après 5 s (accueil, `01-accueil-1.png`)** : « Schulden: Wo stehen Sie, und was kommt als Nächstes? » + « wählen Sie den letzten Brief… Der Rechner nennt die Frist ». Leon comprend : un calculateur pour les gens qui reçoivent des lettres de relance, qui donne des délais. Ça colle au résultat Google. Mais il pense « Schulden ? Moi j'ai juste une facture de salle de sport » et « Frist ? Moi je veux savoir si 76,44 €, c'est normal ». Le premier écran parle de délais et de Mahnbescheid (exemple pré-rempli : Mahnbescheid, Hamburg, 26.11.2026), pas de frais ni de Schufa. Il voit le bouton « Inkasso » et appuie dessus.

**Après 2 min (pages Inkasso et Schufa)** : c'est clair. C'est une boîte à calculateurs, une page par problème : un champ, un résultat en gros, une étape suivante. C'est fait pour les particuliers qui ont une dette ou une relance en Allemagne. Concrètement, il obtient deux réponses chiffrées à ses deux questions : **55,62 € maximum autorisé, 20,82 € de trop**, et une **suppression Schufa le 20 février 2028**.

Le concept est clair une fois sur la bonne page. Depuis l'accueil, la Schufa n'est pas une porte d'entrée visible.

## 2. « Tout le monde peut-il comprendre ? »

**Verdict : oui pour le résultat, non pour le détail.** Les deux gros chiffres (« Höchstens erlaubt 55,62 € », « Den Mehrbetrag von 20,82 € müssen Sie nicht zahlen », « Gelöscht am 20. Februar 2028 ») se comprennent sans effort. La compréhension décroche à ces endroits :
- les questions dont aucune réponse ne colle à sa situation : « Wie haben Sie auf das Inkasso reagiert? » (il a déjà tout payé, des semaines plus tard) ;
- le jargon : « Hauptforderung », « 0,9 × volle Gebühr », « Erstattungsfähig », « Gläubiger ist eine Privatperson (dann kommt Umsatzsteuer dazu) », « Datenkopie nach Art. 15 DSGVO », « Negativeinträge » ;
- le paragraphe dense sous le résultat Inkasso (« Die Gebühr steigt in Stufen… bis 50 € ohne Streit niedriger »), illisible en lecture rapide ;
- les mentions « Beispiel: … » en petit gris, qui ne disent pas que le calcul utilise une valeur qu'il n'a pas choisie.

## 3. Parcours écran par écran

| Écran | Ce que Leon pense / fait | Compris / coince |
|---|---|---|
| `01-accueil-1.png` | « Welcher Brief liegt vor Ihnen? » : il a reçu une lettre d'Inkasso, donc il appuie sur « Inkasso ». Il voit déjà une date et « Hamburg » remplis et se demande si quelqu'un a rempli le formulaire. | Compris pour Inkasso. Rien pour la Schufa. |
| `01-accueil-suite1/2` | Résultat de l'exemple « Jana… Mahnbescheid… Donnerstag, 10. Dezember 2026 ». Il fait défiler, ce n'est pas son cas. | Le bandeau « Beispiel: Jana » est lisible, mais il prend de la place. |
| `01-accueil-suite3/4` | Les blocs de liens : Inkasso → « Inkassokosten prüfen », qui est exactement sa question. « Schufa-Eintrag löschen » est rangé sous **« Auswege »**. | Coince : il ne cherchera pas la Schufa sous « solutions de sortie ». Il la trouve seulement en lisant toute la liste. |
| `02-menu-1 / suite1` | Même organisation : « Auswege – Beratung, Vergleich, Schufa ». | Même problème de rangement. Sinon, le menu est propre. |
| `13-…-1.png` | Titre « Inkasso: Wie viel darf das Inkassobüro verlangen? » : c'est mot pour mot sa question. Il tape 89 et 76,44. | Très bien compris. « (Hauptforderung) » passe grâce à « Offene Rechnung selbst ». |
| `13-…-suite1.png` | « Wie haben Sie auf das Inkasso reagiert? » : il a payé tout, tard. Aucune case ne correspond. Il ne choisit rien. Petit gris « Beispiel: Nicht bezahlt, aber nicht bestritten ». Résultat 55,62 €, 20,82 € de trop. | Le résultat est compris et rassurant. Mais il ne sait pas que le calcul suppose « nicht bezahlt ». S'il a payé dans les 14 jours après la première lettre, le maximum serait plus bas (« Satz bei Zahlung binnen 14 Tagen… 0,5 », visible seulement dans Details). |
| `13-…-replis-suite1` | « Gläubiger ist eine Privatperson (dann kommt Umsatzsteuer dazu) » | Coince : pourquoi la TVA s'ajouterait-elle si le créancier est un particulier ? La logique paraît inversée. Une salle de sport est une entreprise, il laisse « Nein » mais sans comprendre. |
| `13-…-suite2.png` | Détail du calcul (« Gebühr: 0,9 × volle Gebühr 51,50 € », « Pauschale für Porto und Telefon 9,27 € »). Le paragraphe gris contient la phrase qui le concerne : « Schon zu viel bezahlt? Ob Sie den Mehrbetrag zurückbekommen, rechnet dieses Werkzeug nicht ». « Nächster Schritt: … zahlen Sie die offene Rechnung und den erlaubten Betrag. » | Coince : il a **déjà payé**. L'étape suivante ne s'applique pas à lui, et la phrase qui le concerne est noyée au milieu d'un paragraphe. Il repart sans savoir comment récupérer ses 20,82 €. |
| `13-…-replis-suite3` | Details/Quellen : taux 0,5 / 0,9 / 1,3, § 13e RDG, RVG… | Compris en surface. Les sources rassurent sans qu'il les lise. |
| `13-…-suite3/4/5` | FAQ « Muss ich Inkassokosten überhaupt zahlen? », « Was mache ich, wenn das Inkasso zu viel verlangt? ». « Passende Seiten » : Verjährung, Verzugszinsen, Widerspruch, Schuldnerberatung. | Coince : **aucun lien vers la Schufa** depuis la page Inkasso, alors que c'est sa deuxième question. Il doit ouvrir le menu. |
| `14-…-1.png` | « Schufa-Eintrag: Wann wird er gelöscht? » : c'est sa question. « Forderung bezahlt », 15.06.2026, 20.08.2026. | Bien compris. « Gemeldet am (letzte Meldung des Gläubigers) » est clair. La note sur « Art. 15 DSGVO » fait juriste. |
| `14-…-suite1.png` | « Gelöscht am **20. Februar 2028** ». « Kurze Frist (18 Monate) – ja: bezahlt nach 66 Tagen (höchstens 100), keine weiteren Einträge ». | Très bien : il comprend qu'il a droit à la version courte parce qu'il a payé assez vite. La forme « ja: … » sous un intitulé est un peu bancale. La phrase « Prüfen Sie das Datum… weil die Regeln… den Starttag nicht nennen » sème le doute : la date est-elle sûre ou pas ? |
| `14-…-replis-suite2/3` | Details : le point de départ n'est pas précisé par les règles, plus la règle « Fällt das Ende auf ein Wochenende… nächster Arbeitstag ». Texte explicatif : 3 ans en principe, 18 mois sous trois conditions. | Compris. Le texte confirme le résultat. |
| `14-…-suite3/4/5` | FAQ « Kann ich einen richtigen Schufa-Eintrag vorzeitig löschen lassen? », « Wie bekomme ich meine kostenlose Schufa-Auskunft? ». Liens : Schuldnerverzeichnis, Insolvenz, Inkassokosten, Schuldnerberatung. | Utile. Le lien retour vers Inkasso existe. |
| `03`, `04`, `05` (Inkasso exemple, Widerspruch, Einspruch) | Même modèle de page, partout : titre-question, formulaire, exemple de Jana, résultat en gros, « Nächster Schritt », sources. | Cohérent et prévisible. Pas son cas, mais il comprend à quoi elles servent. |

## 4. Chaque fonction

| Fonction | Trouvée ? | Comprise ? | Utile pour Leon ? | Évidence /5 |
|---|---|---|---|---|
| Choix « Welcher Brief » (accueil) | Oui | Oui | Moyennement : il amène vers Inkasso, pas vers la Schufa | 4 |
| Calculateur Inkassokosten | Oui (bouton accueil, liens, menu) | Résultat oui, questions intermédiaires non | Oui : répond à « ont-ils le droit ? » | 4 |
| Question « Wie haben Sie reagiert? » | Oui | Non : aucune option pour « déjà tout payé » | Elle change le résultat sans qu'il le sache | 2 |
| Repli « Weitere Angaben… (Beispielwerte) » / Privatperson-USt | Oui | Non (logique inversée en apparence) | Faible | 2 |
| « Nächster Schritt » Inkasso | Oui | Oui | Non : ne s'applique pas à quelqu'un qui a déjà payé | 2 |
| Calculateur Schufa | Seulement via le menu ou le bas de l'accueil, sous « Auswege » | Oui | Oui : date précise et raison | 3 |
| « Nächster Schritt » Schufa (Datenkopie) | Oui | À moitié (« Art. 15 DSGVO ») | Moyen | 3 |
| Details / Quellen | Oui | En surface | Ça rassure | 3 |
| FAQ repliables | Oui | Oui | Oui (« Was mache ich, wenn das Inkasso zu viel verlangt? ») | 4 |
| Passende Seiten | Oui | Oui | Il manque Schufa sur la page Inkasso | 3 |
| Menu ☰ | Oui | Oui | Oui, mais la rubrique « Auswege » est mal nommée pour la Schufa | 3 |

## 5. Enchaînement et navigation

- Toutes les pages suivent le même modèle : titre-question, formulaire, résultat, étape suivante. Leon l'apprend en une page. Le fil d'Ariane (« Start / Inkassokosten prüfen ») est clair.
- Le résultat apparaît juste sous les champs. Pas de bouton « Calculer », pas d'étapes : c'est rapide.
- Il manque un passage de la page Inkasso vers la page Schufa. C'est le parcours naturel de quelqu'un qui a eu un Inkasso puis une entrée Schufa. Aujourd'hui il passe par le menu, où la Schufa est rangée sous « Auswege ».
- L'accueil ne propose aucune entrée « Schufa » dans « Welcher Brief liegt vor Ihnen? ». C'est logique, ce n'est pas une lettre, mais il n'y a pas non plus d'entrée « Ich habe schon bezahlt / Schufa-Eintrag ».
- Les exemples pré-remplis (Jana, Hamburg) sont bien signalés en haut du résultat. Une fois ses valeurs tapées, le bandeau « Beispiel » disparaît (`13-…-suite1`). Mais les petites mentions « Beispiel: Nein » / « Beispiel: Nicht bezahlt… » restent sous les boutons, et on ne comprend pas que le calcul les utilise.
- Point de cohérence à vérifier, que Leon ne verrait qu'avec un calendrier : le résultat indique « 20. Februar 2028 » sans jour de la semaine (les pages Mahnbescheid, elles, écrivent « Donnerstag, … »). Or le 20 février 2028 est un dimanche, et les Details disent « Fällt das Ende auf ein Wochenende… wird am nächsten Arbeitstag gelöscht ».

## 6. Difficultés classées

1. **Le calcul Inkasso repose sur une réponse qu'il n'a pas donnée** (`13-…-suite1.png`). Aucune des trois options ne correspond à « j'ai tout payé plus tard ». Le calcul prend « Nicht bezahlt, aber nicht bestritten » en silence, alors que le taux passe de 0,9 à 0,5 en cas de paiement rapide.
   → Ajouter une option et rendre la valeur supposée visible dans le résultat.
   Texte des boutons : « Innerhalb von 14 Tagen nach dem ersten Inkasso-Brief bezahlt » / « Später bezahlt oder noch offen, nicht bestritten » / « Forderung bestritten ».
   Sous le résultat : « Gerechnet mit: später bezahlt oder offen, nicht bestritten. Andere Antwort oben wählen. »
2. **L'étape suivante ne vaut pas pour quelqu'un qui a déjà payé** (`13-…-suite2.png`). « …zahlen Sie die offene Rechnung… » alors que Leon a tout réglé. La phrase qui le concerne est enterrée dans un paragraphe.
   → Mettre un deuxième encadré, ou une variante, dans le résultat : « **Schon alles bezahlt?** Fordern Sie die 20,82 € schriftlich vom Inkassobüro zurück. Hilfe beim Rückfordern: Verbraucherzentrale oder Schuldnerberatung. »
3. **Aucun lien Schufa depuis la page Inkasso** (`13-…-suite4/5`).
   → Ajouter dans « Passende Seiten » : « Schufa-Eintrag: wann wird er gelöscht? – Der Tag, an dem Ihr Eintrag verschwindet. » Et sous le résultat Inkasso : « Inkasso schon bezahlt? Wann Ihr Schufa-Eintrag gelöscht wird → ».
4. **Schufa rangée sous « Auswege »** (`01-accueil-suite4`, `02-menu`). Pour Leon, la Schufa n'est pas une « sortie ».
   → Renommer la rubrique ou déplacer la page : rubrique « Schufa & Verzeichnisse – Schufa-Eintrag löschen, Schuldnerverzeichnis », ou bien « Auswege » → « Danach: Schufa, Beratung, Vergleich ».
5. **« Gläubiger ist eine Privatperson (dann kommt Umsatzsteuer dazu) »** (`13-…-replis-suite1`) : la logique paraît inversée et le terme est flou.
   → « Fordert eine Privatperson oder ein Kleinunternehmer das Geld? (Fitnessstudio, Handyfirma usw. = Nein) ».
6. **Le paragraphe gris sous le résultat Inkasso** (« Die Gebühr steigt in Stufen… bis 50 € ohne Streit niedriger… ») est trop dense, et la seule info utile pour lui est cachée au milieu.
   → Le couper en deux phrases courtes et sortir « Schon bezahlt? » (voir point 2). Remplacement : « Bis 500 € Forderung ist die Höchstgebühr immer gleich. Unter 50 € und unbestritten ist sie niedriger. »
7. **Doute sur la date Schufa** (`14-…-suite1.png`) : « Wir rechnen ab dem Tag der vollständigen Zahlung, weil die Regeln der Auskunfteien den Starttag nicht nennen » fragilise la grosse date. Il manque aussi le jour de la semaine (voir le point de cohérence du dimanche 20/02/2028, section 5).
   → « Gelöscht spätestens am Montag, 21. Februar 2028 » (à vérifier) + « Gerechnet ab Ihrer Zahlung am 20.08.2026. Steht in Ihrer Schufa-Auskunft ein anderes Datum, gilt dieses. »
8. **Jargon de formulaire** : « Steht in Ihrer kostenlosen Datenkopie nach Art. 15 DSGVO », « Weitere Negativeinträge », « Hauptforderung ».
   → « Steht in Ihrer kostenlosen Schufa-Auskunft (meineschufa.de, Datenkopie) » ; « Andere offene Schulden bei der Schufa, Schuldnerverzeichnis oder Insolvenz? ».

## 7. À garder

- Les titres de pages qui reprennent la question telle que l'utilisateur se la pose : « Inkasso: Wie viel darf das Inkassobüro verlangen? », « Schufa-Eintrag: Wann wird er gelöscht? ».
- Le résultat en très gros avec la phrase qui tranche : « Den Mehrbetrag von 20,82 € müssen Sie nicht zahlen. » C'est exactement le « ont-ils le droit ? » de Leon.
- L'explication du « pourquoi » Schufa : « Kurze Frist (18 Monate) – bezahlt nach 66 Tagen (höchstens 100), keine weiteren Einträge ». Il comprend qu'il a bien fait de payer vite.
- Le calcul qui se met à jour seul, sans bouton ni étapes.
- Le même modèle de page partout (formulaire → résultat → Nächster Schritt → Details/Quellen → FAQ → pages liées).
- « Am Telefon nichts anerkennen », un conseil concret qui rassure.
- Les mentions d'indépendance (« keine Kanzlei, kein Inkasso, keine Provision ») et « Werte geprüft am 26. November 2026 ».

## 8. Notes

Clarté : 7/10
Facilité : 6/10
Utilité : 7/10

*Justification : la clarté est immédiate sur les pages outils, plus floue depuis l'accueil, centré sur les délais et le Mahnbescheid. Pour la facilité, il obtient son chiffre Inkasso en moins d'une minute, mais il hésite sur la question de réaction et doit chercher la Schufa dans le menu sous « Auswege ». Pour l'utilité, ses deux réponses sont là (20,82 € de trop, suppression le 20/02/2028), mais le montant Inkasso est calculé sur une hypothèse qu'il n'a pas choisie, et rien ne lui dit quoi faire puisqu'il a déjà payé.*
