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
