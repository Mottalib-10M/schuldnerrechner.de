import { inkassoMax, inkassoUeber, P } from '../engine';
import { T, EX, euros, jaNein, pfad, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Sind die Inkassokosten zu hoch?', 'Are the collection fees too high?'),
  cta: T(l, 'Ist die Forderung schon verjährt?', 'Is the claim already time-barred?'),
  exemple: T(l, `Beispiel: Jana, Handyrechnung über ${euros(EX.forderung, 'de')}, das Inkasso verlangt ${euros(EX.inkasso_kosten, 'de')} Gebühren`, `Example: Jana, a ${euros(EX.forderung, 'en')} phone bill, the collector asks for ${euros(EX.inkasso_kosten, 'en')} in fees`),
  inputs: [
    { id: 'forderung', label: T(l, 'Offene Hauptforderung (ohne Zinsen und Kosten)', 'Unpaid principal (without interest and fees)'), def: EX.forderung, unit: '€', max: 10000000, decimals: 2 },
    { id: 'gefordert', label: T(l, 'Verlangte Inkassogebühren (ohne Zinsen, ohne Mahnbescheid)', 'Collection fees asked for (no interest, no court fees)'), def: EX.inkasso_kosten, unit: '€', max: 1000000, decimals: 2 },
    { id: 'fall', label: T(l, 'Ihre Lage', 'Your situation'), def: 1, options: [
      { value: '0', label: T(l, 'Gleich nach dem ersten Schreiben bezahlt', 'Paid right after the first letter') },
      { value: '1', label: T(l, 'Nicht bestritten', 'Not disputed') },
      { value: '2', label: T(l, 'Bestritten oder besonders schwierig', 'Disputed or especially complex') } ] },
    { id: 'ust', label: T(l, 'Gläubiger ist eine Privatperson (dann kommt Umsatzsteuer dazu)', 'Creditor is a private person (VAT is then added)'), def: 0, options: jaNein(l), avance: true },
  ],
  run: (v) => {
    const satz = (x: number) => (l === 'en' ? String(x) : String(x).replace('.', ','));
    const fall = (['einfach', 'unbestritten', 'bestritten'] as const)[v.fall] ?? 'unbestritten';
    const m = inkassoMax(v.forderung, fall, v.ust === 1);
    const zuviel = inkassoUeber(v.gefordert, m.gesamt);
    return {
      head: [T(l, 'Höchstens erlaubt', 'Most allowed'), euros(m.gesamt, l)],
      rows: [
        [T(l, 'Verlangt', 'Asked for'), euros(v.gefordert, l)],
        [T(l, 'Zu viel verlangt', 'Overcharged'), euros(zuviel, l)],
        [T(l, `Gebühr (Satz ${satz(m.satz)})`, `Fee (rate ${m.satz})`), euros(m.gebuehr, l)],
        [T(l, 'Auslagenpauschale', 'Flat-rate expenses'), euros(m.pauschale, l)],
        ...(m.ust ? [[T(l, 'Umsatzsteuer', 'VAT'), euros(m.ust, l)] as [string, string]] : []),
      ],
      alert: zuviel > 0 ? T(l, `Den Mehrbetrag von ${euros(zuviel, l)} müssen Sie nicht zahlen. Zahlen Sie die Hauptforderung und den erlaubten Betrag.`, `You do not owe the extra ${euros(zuviel, l)}. Pay the principal and the amount allowed.`) : undefined,
      note: fall === 'bestritten' ? T(l, 'Haben Sie die Forderung bestritten, ist mehr als dieser Betrag nur erlaubt, wenn die Sache umfangreich oder schwierig war. Verzugszinsen kommen gesondert hinzu.', 'If you disputed the debt, more than this amount is only allowed where the matter was extensive or difficult. Default interest comes on top separately.') : T(l, 'Gilt für Inkasso gegen Verbraucher. Verzugszinsen kommen gesondert hinzu.', 'Applies to collection against consumers. Default interest comes on top separately.'),
      details: [[T(l, 'Gebühr 1,0 für diesen Betrag', 'Fee 1.0 for this amount'), euros(m.basis, l)], [T(l, `Satz bei Zahlung binnen ${P.inkasso.einfach_tage} Tagen nach dem ersten Schreiben`, `Rate if paid within ${P.inkasso.einfach_tage} days of the first letter`), satz(P.inkasso.satz_einfach)], [T(l, 'Satz unbestritten', 'Rate if not disputed'), satz(P.inkasso.satz_unbestritten)], [T(l, 'Satz bestritten oder besonders schwierig', 'Rate if disputed or especially complex'), satz(P.inkasso.satz_max)]],
      sources: T(l, `§ 13e RDG (Erstattungsfähigkeit), § 13 RVG mit Anlage 2 (Gebühr 1,0; bis ${euros(P.rvg.inkasso_klein_bis, l)} unbestritten ${euros(P.rvg.inkasso_klein_basis, l)}), VV 2300 Anm. 1 und 2 (Sätze ${satz(P.inkasso.satz_einfach)} / ${satz(P.inkasso.satz_unbestritten)} / ${satz(P.inkasso.satz_max)}), VV 7002 (Pauschale), VV 7008 (Umsatzsteuer, nur wenn der Gläubiger sie nicht abziehen kann).`, `s. 13e RDG (recoverable fees), s. 13 RVG with Annex 2 (fee 1.0; up to ${euros(P.rvg.inkasso_klein_bis, l)} undisputed ${euros(P.rvg.inkasso_klein_basis, l)}), VV 2300 notes 1 and 2 (rates ${P.inkasso.satz_einfach} / ${P.inkasso.satz_unbestritten} / ${P.inkasso.satz_max}), VV 7002 (flat-rate expenses), VV 7008 (VAT, only when the creditor cannot deduct it).`),
      go: [T(l, 'Ist die Forderung schon verjährt?', 'Is the claim already time-barred?'), pfad(l, 'verjaehrung-rechnung')],
    };
  },
});
