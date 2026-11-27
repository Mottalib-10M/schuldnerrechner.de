#!/bin/bash
bash ~/Documents/GitHub/_trame/test-naif/check-puis-captures.sh --sans-statique /Users/mottalib/Documents/GitHub/a-publier/Mottalib-10M/schuldnerrechner.de auto /Users/mottalib/Documents/GitHub/a-publier/Mottalib-10M/schuldnerrechner.de/reports/test-naif-2026-11-27-tour03/captures \
  --langue=de-DE --site=schuldnerrechner.de \
  / /de/inkasso/ /de/mahnbescheid/ /de/vollstreckungsbescheid/ /de/schufa-eintrag-loeschen/ /de/privatinsolvenz/ /de/verjaehrung-rechnung/ \
  --neuf '/de/|cliquer=[data-mini=stand] [data-choix="2"]|taper=#stand-stand-zugestellt=2026-12-03|choisir=#stand-stand-land=9' \
       '/de/mahnbescheid/' \
       '/de/mahnbescheid-kosten/|taper=#outil-mahnkosten-forderung=1250' \
       '/de/inkasso/|taper=#outil-inkasso-gefordert=220|cliquer=[data-mini=inkasso] fieldset:has(legend:has-text("Mahnbescheid")) [data-choix="1"]' \
  --neuf '/de/inkasso/|taper=#outil-inkasso-forderung=89|taper=#outil-inkasso-gefordert=76,44' \
       '/de/schufa-eintrag-loeschen/|cliquer=[data-mini=schufa] [data-choix="1"]|taper=#outil-schufa-meldung=2026-06-15|taper=#outil-schufa-bezahlt=2026-08-20' \
  --neuf '/de/schuldnerberatung/|taper=#outil-haushalt-ein=1480|taper=#outil-haushalt-fix=1310|taper=#outil-haushalt-raten=390|taper=#outil-haushalt-schulden=23000' \
       '/de/privatinsolvenz/|choisir=#outil-insolvenzrate-unterhalt=0' \
       '/de/privatinsolvenz-dauer/|taper=#outil-insdauer-eroeffnung=2027-03-01' \
       '/de/verjaehrung-rechnung/|taper=#outil-verjaehrung-faellig=2022-09-10'
