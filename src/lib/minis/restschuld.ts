import { r2 } from '../engine';
import { T, EX, euros, pfad, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Welche Schulden bleiben nach der Befreiung?', 'Which debts remain after discharge?'),
  cta: T(l, 'Wann bin ich schuldenfrei?', 'When will I be debt-free?'),
  exemple: T(l, `Beispiel: Jana, ${euros(EX.gesamtschulden, 'de')} Schulden, darunter ein Bußgeld über 240 €`, `Example: Jana, ${euros(EX.gesamtschulden, 'en')} of debts, including a €240 fine`),
  sansEnsuite: 'étape suivante propre à chaque réponse (MiniOut.ensuite, dans run)',
  inputs: [
    { id: 'normal', label: T(l, 'Kredite, Rechnungen, Miete, Dispo', 'Loans, bills, rent, overdraft'), def: EX.gesamtschulden - 240, unit: '€', max: 100000000 },
    { id: 'strafe', label: T(l, 'Geldstrafen, Bußgelder, Ordnungs- und Zwangsgelder', 'Criminal fines, administrative fines, coercive penalties'), def: 240, unit: '€', max: 10000000 },
    { id: 'delikt', label: T(l, 'Schaden aus vorsätzlicher unerlaubter Handlung, so angemeldet', 'Damages for an intentional tort, filed as such'), def: 0, unit: '€', max: 10000000, avance: true },
    { id: 'unterhaltAlt', label: T(l, 'Unterhalt, vorsätzlich pflichtwidrig nicht gezahlt, so angemeldet', 'Maintenance wilfully left unpaid, filed as such'), def: 0, unit: '€', max: 10000000, avance: true },
    { id: 'steuer', label: T(l, 'Steuerschulden mit rechtskräftiger Verurteilung wegen Steuerhinterziehung', 'Tax debts with a final conviction for tax evasion'), def: 0, unit: '€', max: 10000000, avance: true },
    { id: 'darlehen', label: T(l, 'Zinsloses Darlehen für die Verfahrenskosten', 'Interest-free loan for the procedure costs'), def: 0, unit: '€', max: 10000000, avance: true },
  ],
  run: (v) => {
    const bleibt = r2(v.strafe + v.delikt + v.unterhaltAlt + v.steuer + v.darlehen);
    return {
      head: [T(l, 'Bleibt trotz Befreiung', 'Remains despite discharge'), euros(bleibt, l)],
      rows: [[T(l, 'Wird erlassen', 'Is wiped out'), euros(v.normal, l)], [T(l, 'Geldstrafen und Bußgelder', 'Fines'), euros(v.strafe, l)], ...(v.delikt + v.unterhaltAlt + v.steuer + v.darlehen > 0 ? [[T(l, 'Weitere ausgenommene Schulden', 'Other excluded debts'), euros(r2(v.delikt + v.unterhaltAlt + v.steuer + v.darlehen), l)] as [string, string]] : [])],
      alert: v.delikt + v.unterhaltAlt > 0 ? T(l, 'Diese Schulden bleiben nur, wenn der Gläubiger sie mit diesem Grund zur Tabelle angemeldet hat.', 'These debts survive only if the creditor filed them on that ground.') : undefined,
      ensuite: v.delikt + v.unterhaltAlt > 0 ? { texte: T(l, 'Prüfen Sie im Prüfungstermin, mit welchem Grund jede Forderung angemeldet ist, und widersprechen Sie, wenn der Grund nicht stimmt.', 'At the verification hearing, check the ground on which each claim was filed, and object if it is wrong.') } : { texte: T(l, 'Wann die Befreiung kommt, hängt vom Tag der Eröffnung ab.', 'When discharge comes depends on the day proceedings open.'), lien: [T(l, 'Datum der Befreiung rechnen', 'Work out the discharge date'), pfad(l, 'privatinsolvenz-dauer')] },
      note: T(l, 'Auch Schulden von Gläubigern, die sich nie gemeldet haben, werden erlassen. Bürgen und Mitschuldner bleiben voll verpflichtet.', 'Debts of creditors who never filed a claim are also wiped out. Guarantors and co-debtors remain fully liable.'),
      sources: T(l, '§ 302 Nr. 1 bis 3 InsO (ausgenommene Forderungen), § 39 Abs. 1 Nr. 3 InsO (Geldstrafen und gleichgestellte), § 174 Abs. 2 InsO (Anmeldung mit Rechtsgrund), § 301 Abs. 1 und 2 InsO (Wirkung, Bürgen).', 's. 302 nos. 1 to 3 InsO (excluded debts), s. 39(1) no. 3 InsO (fines and equivalent), s. 174(2) InsO (filing with the legal ground), s. 301(1) and (2) InsO (effect, guarantors).'),
      go: [T(l, 'Wann bin ich schuldenfrei?', 'When will I be debt-free?'), pfad(l, 'privatinsolvenz-dauer')],
    };
  },
});
