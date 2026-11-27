# Synthèse — tour 02 (2026-11-27), version testée ad8d997 (code c304d8f, correctif D porté)

| Testeur | Clarté | Facilité | Utilité |
|---|---|---|---|
| 1 Markus (45 ans, Mahnbescheid NRW, 1 250 € + 220 € d'Inkasso) | 8 | 7 | 7 |
| 2 Leon (24 ans, Inkasso 89 € + 76,44 €, Schufa) | 7 | 6 | 7 |
| 3 Renate (61 ans, budget, Privatinsolvenz, Verjährung) | 6 | 6 | 8 |
| Moyenne | 7,0 | 6,3 | 7,3 |

Avant (tour 01) : 7,0 / 6,7 / 7,7. Non validé : Facilité 6,3 (seuil 7). Aucune note sous 6. Consigne : un seul tour, aucune
correction après le tour. Chaque ligne est donc « non retenu pour ce tour » ; la raison dit « à corriger » quand le reproche est fondé.

## Difficultés

- T1-1 Pas de total final « Rechnung + Kosten » sur la page Inkasso (12) : non retenu pour ce tour (à corriger : ligne « Insgesamt höchstens » avec la créance, une fois l'imputation sourcée).
- T1-2 Teilwiderspruch : quoi écrire sur le formulaire (12) : non retenu pour ce tour (à corriger seulement depuis le formulaire officiel lu ; rien n'est sourcé sur ses cases).
- T1-3 Phrase d'imputation « zur Hälfte, höchstens 0,75 » dans le résultat Mahnbescheid-Kosten (11) : non retenu pour ce tour (à corriger : phrase simple dans la note, détail dans Quellen).
- T1-4 Oui / Non non enfoncés, « Beispiel: Ja » peu vu (11) : non retenu pour ce tour (comportement de la trame D, choixPresse ; à remonter à la factory).
- T1-5 « Auslagen und Umsatzsteuer 20 € » alors que TVA « Nein » (11) : non retenu pour ce tour (à corriger : libellé « Auslagen » seul quand la TVA est nulle).
- T1-6 Vollstreckungsbescheid inclus ou non dans 195,50 € (11) : non retenu pour ce tour (à corriger : « ohne Vollstreckungsbescheid » sous le chiffre).
- T1-7 « wer den Prozess verliert » inquiète sans ordre de grandeur (11) : non retenu pour ce tour (aucun chiffre sourcé du coût d'un procès ; rien à ajouter sans source).
- T1-8 Phrase des paliers « bis 500 € » affichée pour 1 250 € (12) : non retenu pour ce tour (à corriger : n'afficher que pour une créance ≤ 500 €).
- T2-1 « Wie haben Sie reagiert? » sans option « tout payé plus tard » (13) : non retenu pour ce tour (à corriger : libellés des options et rappel de l'option supposée sous le résultat).
- T2-2 Étape suivante Inkasso inadaptée à qui a déjà payé, « Schon bezahlt? » noyé (13) : non retenu pour ce tour (à corriger : phrase sortie de la note ; règle de remboursement toujours non sourcée, rien d'affirmé).
- T2-3 Pas de lien Inkasso → Schufa (13) : non retenu pour ce tour (à corriger : lien dans « Passende Seiten » et sous le résultat).
- T2-4 Schufa rangée sous « Auswege » (01, 02) : non retenu pour ce tour (ordre du menu à revoir avec l'éditeur, déjà relevé au tour 01).
- T2-5 « Privatperson (dann kommt Umsatzsteuer dazu) » paraît inversé (13 replis) : non retenu pour ce tour (à corriger : « Fordert eine Privatperson das Geld? (Firma = Nein) »).
- T2-6 Paragraphe sous le résultat Inkasso trop dense (13) : non retenu pour ce tour (à corriger, même cause que T1-8 et T2-2).
- T2-7 Date Schufa fragilisée par la réserve, et le 20 février 2028 est un dimanche (14) : non retenu pour ce tour (à vérifier dans le moteur : la règle « nächster Arbeitstag » des Details n'est pas appliquée au gros chiffre ; à corriger si le code de conduite le dit).
- T2-8 Jargon de formulaire (Art. 15 DSGVO, Negativeinträge, Hauptforderung) (13, 14) : non retenu pour ce tour (à corriger : « Schufa-Auskunft (Datenkopie) »).
- T3-1 L'accueil montre en gros le délai d'exemple de Jana (01) : non retenu pour ce tour (dispositif : verdict d'exemple de l'accueil ; à corriger côté trame, verdict tu sur l'exemple).
- T3-2 « Reicht mein Geld? » introuvable depuis l'accueil (01) : non retenu pour ce tour (à corriger : entrée vers Schuldnerberatung, sans 6e bouton dans « Der letzte Brief »).
- T3-3 Frais « vorerst nicht zahlen » sans suite, contradiction apparente avec « Davon Verfahrenskosten 0 € » (16) : non retenu pour ce tour (à corriger : § 4b InsO lu, raten après la libération si le revenu le permet ; libellé de la ligne).
- T3-4 Date d'ouverture inconnue à saisir (17) : non retenu pour ce tour (aide ajoutée ce tour ; à revoir : date d'exemple depuis aujourd'hui, `dateExemple` inapplicable au champ date du site).
- T3-5 Résultat « 11 Jahre » sans renvoi vers l'insolvabilité (15) : non retenu pour ce tour (à corriger : second lien dans l'étape suivante).
- T3-6 Questions de prescription sans aide ; facture prescrite à rayer de la liste (18) : non retenu pour ce tour (à corriger : aides courtes sur les champs).
- T3-7 Jargon des résultats (Abtretungsfrist, Treuhänder, Stundung, Einrede) ; pas de « 1.480 € < 1.587,40 € » (16, 17) : non retenu pour ce tour (à corriger en partie).
- T3-8 « weitere Restschuldbefreiung … 2041 » vu dans les replis (17) : non retenu pour ce tour (déjà déplacé en Details ; à retirer pour une première procédure).

## Remarques sur le dispositif

- Lots de 65 à 86 images : le testeur 1 n'a pas tout ouvert (suites et replis de 03 à 05 sautés). Les cas tapés ont été vus en entier par les trois.
- 1er passage des captures sorti à 1 : Land re-choisi sur une page où il était déjà retenu (geste corrigé dans le PLAN-TEST, 2e passage EXIT 0 ; images du 1er passage dans `captures-essai1/`).
