import { gvKosten, P } from '../engine';
import { T, euros, jaNein, pfad, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Was kostet der Besuch des Gerichtsvollziehers?', 'What does the bailiff’s visit cost?'),
  cta: T(l, 'Vermögensauskunft: bis wann zahlen?', 'Statement of assets: pay by when?'),
  exemple: T(l, 'Beispiel: Jana, Zustellung, Einigungsversuch und Vermögensauskunft, 15 km Weg', 'Example: Jana, service, settlement attempt and statement of assets, 15 km trip'),
  sansEnsuite: 'étape suivante propre à chaque réponse (MiniOut.ensuite, dans run)',
  inputs: [
    { id: 'guetlich', label: T(l, 'Versuch einer gütlichen Einigung (Ratenplan)', 'Attempt at an amicable settlement (payment plan)'), def: 1, options: jaNein(l) },
    { id: 'va', label: T(l, 'Vermögensauskunft abgenommen', 'Statement of assets taken'), def: 1, options: jaNein(l) },
    { id: 'pfaendung', label: T(l, 'Pfändung von Sachen versucht', 'Seizure of belongings attempted'), def: 0, options: jaNein(l) },
    { id: 'km', label: T(l, 'Entfernung vom Amtsgericht zu Ihnen (Luftlinie)', 'Distance from the local court to you (straight line)'), def: 15, unit: 'km', max: 500 },
    { id: 'zust', label: T(l, 'Persönliche Zustellungen', 'Documents served in person'), def: 1, max: 20, avance: true },
    { id: 'nicht', label: T(l, 'Termine ohne Ergebnis (niemand angetroffen)', 'Visits with no result (nobody home)'), def: 0, max: 20, avance: true },
  ],
  run: (v) => {
    const g = gvKosten({ zustellungen: v.zust, guetlich: v.guetlich === 1, pfaendung: v.pfaendung === 1, va: v.va === 1, nichtErledigt: v.nicht, km: v.km });
    const name: Record<string, string> = { zustellung: T(l, 'Zustellung', 'Service'), guetlich: T(l, 'Gütliche Erledigung', 'Amicable settlement'), pfaendung: T(l, 'Pfändung', 'Seizure'), va: T(l, 'Vermögensauskunft', 'Statement of assets'), nicht: T(l, 'Nicht erledigte Aufträge', 'Tasks not completed') };
    return {
      head: [T(l, 'Kosten, die auf Ihre Schuld kommen', 'Costs added to your debt'), euros(g.gesamt, l)],
      rows: [...g.posten.filter(([, x]) => x > 0).map(([k, x]) => [name[k], euros(x, l)] as [string, string]), [T(l, 'Wegegeld', 'Travel allowance'), euros(g.wegegeld, l)], [T(l, 'Pauschale für Auslagen', 'Flat rate for expenses'), euros(g.auslagen, l)]],
      ensuite: { texte: T(l, 'Bieten Sie beim ersten Besuch Raten an, die Sie halten können: Der Gerichtsvollzieher darf eine Ratenzahlung erlauben, wenn der Gläubiger das nicht ausgeschlossen hat. Solange Sie zahlen, ruht die Vollstreckung.', 'Offer instalments you can keep up at the first visit: the bailiff may allow them unless the creditor has ruled that out. While you pay, enforcement rests.') },
      note: T(l, 'Der Gläubiger zahlt vor, holt alles bei Ihnen wieder. Jeder weitere Auftrag kostet erneut.', 'The creditor pays first and recovers it all from you. Every further task costs again.'),
      details: T(l, `Gütliche Erledigung zusammen mit Pfändung oder Vermögensauskunft kostet ${euros(P.gv.guetlich_mit, l)} statt ${euros(P.gv.guetlich, l)}. Wegegeld nach der Luftlinie vom Amtsgericht oder vom Büro des Gerichtsvollziehers, wenn es näher liegt, in Stufen von ${euros(P.gv.wegegeld[0][1], l)} bis ${euros(P.gv.wegegeld[P.gv.wegegeld.length - 1][1], l)}. Ohne Kosten für Schreibauslagen, Zustellung per Post und Lagerung gepfändeter Sachen.`, `An amicable settlement together with a seizure or statement of assets costs ${euros(P.gv.guetlich_mit, l)} instead of ${euros(P.gv.guetlich, l)}. Travel allowance by straight-line distance from the local court, or from the bailiff’s office if nearer, in steps from ${euros(P.gv.wegegeld[0][1], l)} to ${euros(P.gv.wegegeld[P.gv.wegegeld.length - 1][1], l)}. Copying, postal service and storage of seized items are not included.`),
      sources: T(l, 'GvKostG, Anlage (Kostenverzeichnis): KV 100 (Zustellung), 205 (Pfändung), 207 und 208 (gütliche Erledigung), 260 (Vermögensauskunft), 604 (nicht erledigt), 711 (Wegegeld), 716 (Pauschale); § 788 ZPO (Kosten der Zwangsvollstreckung trägt der Schuldner).', 'GvKostG annex (fee schedule): items 100 (service), 205 (seizure), 207 and 208 (amicable settlement), 260 (statement of assets), 604 (not completed), 711 (travel), 716 (flat-rate expenses); s. 788 ZPO (the debtor bears enforcement costs).'),
      go: [T(l, 'Vermögensauskunft: bis wann zahlen?', 'Statement of assets: pay by when?'), pfad(l, 'vermoegensauskunft')],
    };
  },
});
