import { haushalt } from '../engine';
import { T, EX, euros, pfad, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Reicht Ihr Geld für Ihre Raten?', 'Does your money cover your repayments?'),
  cta: T(l, 'Vergleich mit den Gläubigern rechnen', 'Work out a settlement offer'),
  exemple: T(l, `Beispiel: Jana, ${euros(EX.netto, 'de')} Einnahmen, ${euros(EX.fixkosten, 'de')} feste Kosten, ${euros(EX.raten, 'de')} Raten`, `Example: Jana, ${euros(EX.netto, 'en')} income, ${euros(EX.fixkosten, 'en')} fixed costs, ${euros(EX.raten, 'en')} repayments`),
  inputs: [
    { id: 'ein', label: T(l, 'Alle Einnahmen im Monat (netto, mit Kindergeld)', 'All monthly income (net, with child benefit)'), def: EX.netto, unit: '€', max: 100000, remember: 'sr-netto' },
    { id: 'fix', label: T(l, 'Feste Kosten (Miete, Strom, Versicherung, Essen)', 'Fixed costs (rent, energy, insurance, food)'), def: EX.fixkosten, unit: '€', max: 100000 },
    { id: 'raten', label: T(l, 'Raten, die Sie zahlen sollen', 'Repayments you are asked to make'), def: EX.raten, unit: '€', max: 100000 },
    { id: 'schulden', label: T(l, 'Schulden insgesamt', 'Total debts'), def: EX.gesamtschulden, unit: '€', max: 100000000 },
  ],
  run: (v) => {
    const h = haushalt(v.ein, v.fix, v.raten, v.schulden);
    const urteil = { gruen: T(l, 'Raten tragbar', 'Repayments affordable'), orange: T(l, 'Raten zu hoch', 'Repayments too high'), rot: T(l, 'Kein Spielraum', 'Nothing left over') }[h.stufe];
    return {
      head: [urteil, euros(h.frei, l)],
      rows: [
        [T(l, 'Frei nach festen Kosten', 'Left after fixed costs'), euros(h.frei, l)],
        [T(l, 'Fehlt für die Raten', 'Short for the repayments'), euros(Math.max(0, h.luecke), l)],
        [T(l, 'Schuldenfrei mit dem ganzen freien Betrag in', 'Debt-free, paying everything left over, in'), Number.isFinite(h.monate) ? T(l, `${h.monate} Monaten`, `${h.monate} months`) : T(l, 'nie', 'never')],
      ],
      alert: h.stufe !== 'gruen' ? T(l, 'Keine neuen Kredite für alte Raten. Eine kostenlose Schuldnerberatung hilft, einen Plan mit allen Gläubigern zu machen.', 'Do not take new loans to cover old repayments. Free debt advice helps you build a plan covering every creditor.') : undefined,
      note: T(l, 'Zinsen auf die Schulden sind nicht eingerechnet: die echte Dauer ist länger.', 'Interest on the debts is not included: the real time is longer.'),
      sources: T(l, 'Eigene Rechnung: Einnahmen minus feste Kosten, verglichen mit den Raten.', 'Own calculation: income minus fixed costs, compared with the repayments.'),
      go: h.stufe === 'gruen' ? undefined : [T(l, 'Vergleich mit den Gläubigern rechnen', 'Work out a settlement offer'), pfad(l, 'schuldenerlass')],
    };
  },
});
