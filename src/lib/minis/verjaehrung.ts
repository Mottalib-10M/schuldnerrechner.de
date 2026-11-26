import { verjaehrung, istVerjaehrt, P } from '../engine';
import { T, J, D, EX, datum, jaNein, pfad, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
import { BUILD_TODAY } from '../today';
export default (l: L): MiniSpec => ({
  title: T(l, 'Ist die Rechnung verjährt?', 'Is the bill time-barred?'),
  cta: T(l, 'Inkassokosten prüfen', 'Check collection fees'),
  exemple: T(l, 'Beispiel: Jana, Handyrechnung fällig am 15. März 2025, nichts bezahlt, kein Mahnbescheid', 'Example: Jana, phone bill due on 15 March 2025, nothing paid, no payment order'),
  inputs: [
    { id: 'faellig', label: T(l, 'Rechnung fällig seit', 'Bill due since'), def: J(EX.faellig), date: true },
    { id: 'anerk', label: T(l, 'Später Teilzahlung, Ratenbitte oder schriftliche Anerkennung', 'Later part payment, request for instalments or written acknowledgement'), def: 0, options: jaNein(l) },
    { id: 'anerkDatum', label: T(l, 'Datum der letzten Zahlung oder Anerkennung', 'Date of last payment or acknowledgement'), def: J(EX.faellig), date: true, showIf: (v) => v.anerk === 1 },
    { id: 'mb', label: T(l, 'Mahnbescheid oder Klage schon zugestellt', 'Payment order or claim already served'), def: 0, options: jaNein(l) },
    { id: 'mbDatum', label: T(l, 'Zugestellt am', 'Served on'), def: J(EX.mahnbescheid_zugestellt), date: true, showIf: (v) => v.mb === 1 },
  ],
  run: (v) => {
    const x = verjaehrung({ entstanden: D(v.faellig), anerkenntnis: v.anerk === 1 ? D(v.anerkDatum) : null, mahnbescheid: v.mb === 1 ? D(v.mbDatum) : null });
    const vj = istVerjaehrt(x.ende, BUILD_TODAY) && !x.gehemmt;
    return {
      head: x.gehemmt ? [T(l, 'Verjährung gehemmt seit', 'Limitation suspended since'), datum(D(v.mbDatum), l)] : [vj ? T(l, 'Verjährt seit', 'Time-barred since') : T(l, 'Verjährt mit Ablauf des', 'Time-barred at the end of'), datum(x.ende, l)], verdict: vj || x.gehemmt, // la date d'un exemple non prescrit se lit sans risque ; « prescrit » reste tu sur l'exemple
      rows: [...(x.gehemmt ? [[T(l, 'Ohne Mahnbescheid wäre sie verjährt am', 'Without the order it would have expired on'), datum(x.ende, l)] as [string, string]] : []), [T(l, 'Frist beginnt', 'Period starts'), datum(x.beginn, l)], [T(l, 'Neu begonnen durch Zahlung oder Anerkennung', 'Restarted by payment or acknowledgement'), x.neubeginn ? T(l, 'ja', 'yes') : T(l, 'nein', 'no')]],
      alert: x.gehemmt ? T(l, `Ein vor Fristende zugestellter Mahnbescheid hemmt die Verjährung, bis ${P.verjaehrung.hemmung_nachlauf_monate} Monate nach Ende des Verfahrens. Widersprechen Sie, und betreibt der Gläubiger das Verfahren nicht weiter, läuft die Frist danach weiter.`, `A payment order served before the deadline suspends limitation until ${P.verjaehrung.hemmung_nachlauf_monate} months after the proceedings end. If you object and the creditor lets the case rest, the period runs on after that.`) : vj ? T(l, 'Verjährung müssen Sie selbst einwenden: schreiben Sie, dass Sie die Einrede der Verjährung erheben. Wer zahlt, bekommt nichts zurück.', 'You must raise limitation yourself: write that you plead the limitation defence. If you pay, you get nothing back.') : undefined,
      note: T(l, 'Gilt für gewöhnliche Rechnungen (Handy, Strom, Online-Kauf). Ein Urteil oder Vollstreckungsbescheid verjährt erst nach 30 Jahren.', 'Applies to ordinary bills (phone, energy, online purchase). A judgment or enforcement order is only time-barred after 30 years.'),
      details: T(l, 'Gerechnet ab Fälligkeit, unter der Annahme, dass Sie den Gläubiger kannten. Eine Mahnung oder ein Inkassobrief allein hält die Verjährung nicht auf.', 'Counted from the due date, assuming the creditor knew who you are. A reminder or collection letter on its own does not stop limitation.'),
      sources: T(l, `§ 195 BGB (${P.verjaehrung.regel_jahre} Jahre), § 199 Abs. 1 BGB (Beginn mit Jahresende), § 212 Abs. 1 Nr. 1 BGB (Neubeginn durch Anerkenntnis, Abschlagszahlung), § 204 Abs. 1 Nr. 3 und Abs. 2 BGB (Hemmung durch Mahnbescheid), § 214 BGB (Einrede), § 197 Abs. 1 Nr. 3 BGB (Titel).`, `s. 195 BGB (${P.verjaehrung.regel_jahre} years), s. 199(1) BGB (starts at year end), s. 212(1) no. 1 BGB (restart by acknowledgement, part payment), s. 204(1) no. 3 and (2) BGB (suspension by payment order), s. 214 BGB (defence), s. 197(1) no. 3 BGB (judgments).`),
      go: [T(l, 'Inkassokosten prüfen', 'Check collection fees'), pfad(l, 'inkasso')],
    };
  },
});
