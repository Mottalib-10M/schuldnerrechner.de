import { inkassoMax, inkassoUeber, mahnKosten, r2, P } from '../engine';
import { T, EX, euros, jaNein, pfad, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Sind die Inkassokosten zu hoch?', 'Are the collection fees too high?'),
  cta: T(l, 'Ist die Forderung schon verjährt?', 'Is the claim already time-barred?'),
  exemple: T(l, `Beispiel: Jana, Handyrechnung über ${euros(EX.forderung, 'de')}, das Inkasso verlangt ${euros(EX.inkasso_kosten, 'de')} Gebühren`, `Example: Jana, a ${euros(EX.forderung, 'en')} phone bill, the collector asks for ${euros(EX.inkasso_kosten, 'en')} in fees`),
  sansEnsuite: 'étape suivante propre à chaque réponse (MiniOut.ensuite, dans run)',
  inputs: [
    { id: 'forderung', label: T(l, 'Offene Rechnung selbst, ohne Zinsen und Kosten (Hauptforderung)', 'The unpaid bill itself, without interest and fees (principal)'), def: EX.forderung, unit: '€', max: 10000000, decimals: 2 },
    { id: 'gefordert', label: T(l, 'Verlangte Inkassogebühren (ohne Zinsen, ohne Mahnbescheid)', 'Collection fees asked for (no interest, no court fees)'), def: EX.inkasso_kosten, unit: '€', max: 1000000, decimals: 2 },
    { id: 'fall', label: T(l, 'Wie haben Sie auf das Inkasso reagiert?', 'How did you respond to the collector?'), def: 1, options: [
      { value: '0', label: T(l, 'Gleich nach dem ersten Schreiben bezahlt', 'Paid right after the first letter') },
      { value: '1', label: T(l, 'Nicht bezahlt, aber nicht bestritten', 'Not paid, but not disputed') },
      { value: '2', label: T(l, 'Forderung bestritten', 'Disputed the claim') } ] },
    { id: 'mb', label: T(l, 'Schon einen Mahnbescheid vom Gericht bekommen?', 'Already received a court payment order?'), def: 0, options: jaNein(l), decisif: true, help: T(l, 'Gelber Umschlag vom Mahngericht.', 'Yellow envelope from the court.') },
    { id: 'ust', label: T(l, 'Gläubiger ist eine Privatperson (dann kommt Umsatzsteuer dazu)', 'Creditor is a private person (VAT is then added)'), def: 0, options: jaNein(l), avance: true },
  ],
  run: (v) => {
    const satz = (x: number) => (l === 'en' ? String(x) : String(x).replace('.', ','));
    const fall = (['einfach', 'unbestritten', 'bestritten'] as const)[v.fall] ?? 'unbestritten';
    const m = inkassoMax(v.forderung, fall, v.ust === 1);
    const zuviel = inkassoUeber(v.gefordert, m.gesamt);
    const mb = v.mb === 1;
    const mk = mahnKosten(v.forderung, true, false, v.ust === 1);
    return {
      head: [T(l, 'Höchstens erlaubt', 'Most allowed'), euros(m.gesamt, l)],
      rows: [
        [T(l, 'Verlangt', 'Asked for'), euros(v.gefordert, l)],
        [T(l, 'Zu viel verlangt', 'Overcharged'), euros(zuviel, l)],
        [T(l, `Gebühr: ${satz(m.satz)} × volle Gebühr ${euros(m.basis, l)}`, `Fee: ${m.satz} × full fee ${euros(m.basis, l)}`), euros(m.gebuehr, l)],
        [T(l, 'Pauschale für Porto und Telefon', 'Flat rate for postage and phone'), euros(m.pauschale, l)],
        ...(m.ust ? [[T(l, 'Umsatzsteuer', 'VAT'), euros(m.ust, l)] as [string, string]] : []),
        ...(mb ? [[T(l, 'Mit den Kosten des Mahnbescheids zusammen höchstens', 'With the payment-order costs, at most'), euros(r2(m.gesamt + mk.gesamt), l)] as [string, string]] : []),
      ],
      alert: zuviel > 0 ? T(l, `Den Mehrbetrag von ${euros(zuviel, l)} müssen Sie nicht zahlen.`, `You do not owe the extra ${euros(zuviel, l)}.`) : undefined,
      ensuite: zuviel <= 0 ? { texte: T(l, 'Die verlangten Gebühren liegen im erlaubten Rahmen. Prüfen Sie noch, ob die Forderung selbst schon verjährt ist.', 'The fees asked for are within the limit. Check whether the claim itself is already time-barred.'), lien: [T(l, 'Verjährung prüfen', 'Check the limitation period'), pfad(l, 'verjaehrung-rechnung')] }
        : mb ? { texte: T(l, `Widersprechen Sie nur dem zu hohen Teil (${euros(zuviel, l)}): Der Widerspruch darf sich auf einen Teil des Anspruchs beschränken. Schriftlich an das Gericht, das den Mahnbescheid erlassen hat, binnen ${P.frist.widerspruch_wochen} Wochen ab Zustellung.`, `Object only to the excess (${euros(zuviel, l)}): an objection may cover just part of the claim. In writing to the court that issued the order, within ${P.frist.widerspruch_wochen} weeks of service.`), lien: [T(l, 'Frist für den Widerspruch berechnen', 'Work out the objection deadline'), pfad(l, 'mahnbescheid')] }
        : { texte: T(l, `Schreiben Sie dem Inkassobüro, dass Sie die Kosten über ${euros(m.gesamt, l)} zurückweisen, und zahlen Sie die offene Rechnung und den erlaubten Betrag. Am Telefon nichts anerkennen.`, `Write to the collector that you reject fees above ${euros(m.gesamt, l)}, and pay the unpaid bill plus the amount allowed. Do not acknowledge anything on the phone.`) },
      note: T(l, `Die Gebühr steigt in Stufen nach der Höhe der Forderung: Bis ${euros(P.rvg.bis, l)} ist sie gleich hoch${P.rvg.inkasso_klein_bis ? `, bis ${euros(P.rvg.inkasso_klein_bis, l)} ohne Streit niedriger` : ''}. Schon zu viel bezahlt? Ob Sie den Mehrbetrag zurückbekommen, rechnet dieses Werkzeug nicht; eine Verbraucherzentrale oder Schuldnerberatung prüft das. `, `The fee rises in steps with the size of the claim: up to ${euros(P.rvg.bis, l)} it is the same${P.rvg.inkasso_klein_bis ? `, and lower up to ${euros(P.rvg.inkasso_klein_bis, l)} if undisputed` : ''}. Already overpaid? This tool does not work out whether you get the excess back; a consumer advice centre or debt-advice service can check. `) + (fall === 'bestritten' ? T(l, 'Haben Sie die Forderung bestritten, ist mehr als dieser Betrag nur erlaubt, wenn die Sache umfangreich oder schwierig war. Verzugszinsen kommen gesondert hinzu.', 'If you disputed the debt, more than this amount is only allowed where the matter was extensive or difficult. Default interest comes on top separately.') : T(l, 'Gilt für Inkasso gegen Verbraucher. Verzugszinsen kommen gesondert hinzu.', 'Applies to collection against consumers. Default interest comes on top separately.')),
      details: [[T(l, 'Gebühr 1,0 für diesen Betrag', 'Fee 1.0 for this amount'), euros(m.basis, l)], [T(l, `Satz bei Zahlung binnen ${P.inkasso.einfach_tage} Tagen nach dem ersten Schreiben`, `Rate if paid within ${P.inkasso.einfach_tage} days of the first letter`), satz(P.inkasso.satz_einfach)], [T(l, 'Satz unbestritten', 'Rate if not disputed'), satz(P.inkasso.satz_unbestritten)], [T(l, 'Satz bestritten oder besonders schwierig', 'Rate if disputed or especially complex'), satz(P.inkasso.satz_max)]],
      sources: T(l, `§ 13e RDG (Erstattungsfähigkeit), § 13 RVG mit Anlage 2 (Gebühr 1,0; bis ${euros(P.rvg.inkasso_klein_bis, l)} unbestritten ${euros(P.rvg.inkasso_klein_basis, l)}), VV 2300 Anm. 1 und 2 (Sätze ${satz(P.inkasso.satz_einfach)} / ${satz(P.inkasso.satz_unbestritten)} / ${satz(P.inkasso.satz_max)}), VV 7002 (Pauschale), VV 7008 (Umsatzsteuer, nur wenn der Gläubiger sie nicht abziehen kann).`, `s. 13e RDG (recoverable fees), s. 13 RVG with Annex 2 (fee 1.0; up to ${euros(P.rvg.inkasso_klein_bis, l)} undisputed ${euros(P.rvg.inkasso_klein_basis, l)}), VV 2300 notes 1 and 2 (rates ${P.inkasso.satz_einfach} / ${P.inkasso.satz_unbestritten} / ${P.inkasso.satz_max}), VV 7002 (flat-rate expenses), VV 7008 (VAT, only when the creditor cannot deduct it).`),
      go: [T(l, 'Ist die Forderung schon verjährt?', 'Is the claim already time-barred?'), pfad(l, 'verjaehrung-rechnung')],
    };
  },
});
