import { haushalt, r2 } from '../engine';
import { T, EX, euros, pfad, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Reicht Ihr Geld für Ihre Raten?', 'Does your money cover your repayments?'),
  cta: T(l, 'Vergleich mit den Gläubigern rechnen', 'Work out a settlement offer'),
  exemple: T(l, `Beispiel: Jana, ${euros(EX.netto, 'de')} Einnahmen, ${euros(EX.fixkosten, 'de')} feste Kosten, ${euros(EX.raten, 'de')} Raten`, `Example: Jana, ${euros(EX.netto, 'en')} income, ${euros(EX.fixkosten, 'en')} fixed costs, ${euros(EX.raten, 'en')} repayments`),
  ensuite: { texte: T(l, 'Zahlen Sie die Raten pünktlich weiter. Kommt eine neue Rate dazu, rechnen Sie hier noch einmal.', 'Keep paying the repayments on time. If a new repayment is added, check again here.') },
  inputs: [
    { id: 'ein', label: T(l, 'Alle Einnahmen im Monat (netto, mit Kindergeld)', 'All monthly income (net, with child benefit)'), def: EX.netto, unit: '€', max: 100000, remember: 'sr-netto' },
    { id: 'fix', label: T(l, 'Feste Kosten (Miete, Strom, Versicherung, Essen)', 'Fixed costs (rent, energy, insurance, food)'), def: EX.fixkosten, unit: '€', max: 100000 },
    { id: 'raten', label: T(l, 'Raten, die Sie zahlen sollen', 'Repayments you are asked to make'), def: EX.raten, unit: '€', max: 100000 },
    { id: 'schulden', remember: 'sr-schulden', label: T(l, 'Schulden insgesamt', 'Total debts'), def: EX.gesamtschulden, unit: '€', max: 100000000 },
  ],
  run: (v) => {
    const h = haushalt(v.ein, v.fix, v.raten, v.schulden);
    const reponse = { gruen: T(l, `Ja, die Raten sind tragbar: ${euros(r2(-h.luecke), l)} bleiben übrig`, `Yes, the repayments are affordable: ${euros(r2(-h.luecke), l)} left over`), orange: T(l, `Nein: Es fehlen ${euros(h.luecke, l)} im Monat`, `No: you are ${euros(h.luecke, l)} a month short`), rot: T(l, 'Nein: Nach den festen Kosten bleibt nichts für Raten', 'No: nothing is left for repayments after fixed costs') }[h.stufe];
    const jahre = Number.isFinite(h.monate) ? Math.round(h.monate / 12) : 0;
    return {
      reponse,
      head: [T(l, 'Frei nach festen Kosten', 'Left after fixed costs'), euros(h.frei, l)],
      rows: [
        [T(l, 'Schuldenfrei mit dem ganzen freien Betrag in', 'Debt-free, paying everything left over, in'), Number.isFinite(h.monate) ? (jahre >= 2 ? T(l, `etwa ${jahre} Jahren (${h.monate} Monaten)`, `about ${jahre} years (${h.monate} months)`) : T(l, `${h.monate} Monaten`, `${h.monate} months`)) : T(l, 'nie', 'never')],
      ],
      alert: h.stufe !== 'gruen' ? T(l, 'Keine neuen Kredite für alte Raten.', 'Do not take new loans to cover old repayments.') : undefined,
      ensuite: h.stufe !== 'gruen' ? { texte: T(l, 'Melden Sie sich bei einer kostenlosen Schuldnerberatung (Wohlfahrtsverband, Verbraucherzentrale, Stadt oder Landkreis). Sie macht einen Plan mit allen Gläubigern. Läuft schon eine Frist, etwa ein Mahnbescheid, sagen Sie das beim ersten Anruf.', 'Contact a free debt-advice service (charity, consumer advice centre, city or district). It draws up a plan with every creditor. If a deadline is already running, such as a payment order, say so on the first call.') } : undefined,
      note: T(l, 'Zinsen auf die Schulden sind nicht eingerechnet: die echte Dauer ist länger.', 'Interest on the debts is not included: the real time is longer.'),
      sources: T(l, 'Eigene Rechnung: Einnahmen minus feste Kosten, verglichen mit den Raten.', 'Own calculation: income minus fixed costs, compared with the repayments.'),
      go: h.stufe === 'gruen' ? undefined : [T(l, 'Vergleich mit den Gläubigern rechnen', 'Work out a settlement offer'), pfad(l, 'schuldenerlass')],
    };
  },
});
