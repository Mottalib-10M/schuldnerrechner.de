import { insolvenzEnde, rsbSperre, P } from '../engine';
import { T, J, D, EX, datum, pfad, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
const VORHER = ['keine', 'erteilt', 'versagt297', 'versagt290'] as const;
export default (l: L): MiniSpec => ({
  title: T(l, 'Wann sind Sie schuldenfrei?', 'When will you be debt-free?'),
  cta: T(l, 'Welche Schulden bleiben?', 'Which debts remain?'),
  exemple: T(l, 'Beispiel: Jana, Verfahren eröffnet am 1. Juni 2027, erste Insolvenz', 'Example: Jana, proceedings opened on 1 June 2027, first insolvency'),
  inputs: [
    { id: 'eroeffnung', label: T(l, 'Verfahren eröffnet am (oder geplant)', 'Proceedings opened on (or planned)'), def: J(EX.eroeffnung), date: true },
    { id: 'vorher', label: T(l, 'Frühere Restschuldbefreiung', 'Earlier debt discharge'), def: 0, options: [
      { value: '0', label: T(l, 'Nie', 'Never') }, { value: '1', label: T(l, 'Erteilt', 'Granted') }, { value: '2', label: T(l, 'Versagt wegen Insolvenzstraftat', 'Refused: insolvency offence') }, { value: '3', label: T(l, 'Versagt wegen Pflichtverletzung', 'Refused: breach of duties') } ] },
    { id: 'datum', label: T(l, 'Datum dieser Entscheidung', 'Date of that decision'), def: J('2024-05-01'), date: true, showIf: (v) => v.vorher > 0 },
  ],
  run: (v) => {
    const vorher = VORHER[v.vorher] ?? 'keine';
    const s = rsbSperre(vorher, D(v.datum));
    const eroef = D(v.eroeffnung);
    const gesperrt = s.ab !== null && eroef < s.ab;
    if (gesperrt) return {
      head: [T(l, 'Neuer Antrag zulässig ab', 'New application allowed from'), datum(s.ab!, l)], verdict: true,
      rows: [[T(l, 'Sperrfrist', 'Waiting period'), T(l, `${s.jahre} Jahre`, `${s.jahre} years`)]],
      alert: s.altesRecht ? T(l, 'Diese Befreiung fällt unter das alte Recht (Antrag vor dem 1. Oktober 2020): Für sie gilt die Sperrfrist in der früheren Fassung des Gesetzes, nicht die hier gerechneten 11 Jahre. Fragen Sie das Insolvenzgericht oder eine Schuldnerberatung.', 'This discharge falls under the old law (petition before 1 October 2020): the waiting period of the earlier version of the statute applies, not the 11 years computed here. Ask the insolvency court or a debt-advice agency.') : T(l, 'Vorher ist der Antrag auf Restschuldbefreiung unzulässig. Das Gericht lässt Sie den Eröffnungsantrag zurücknehmen.', 'Until then the application for discharge is inadmissible. The court lets you withdraw the petition.'),
      sources: T(l, '§ 287a Abs. 2 InsO: 11 Jahre nach erteilter Befreiung, 5 Jahre nach Versagung wegen einer Insolvenzstraftat (§ 297 InsO), 3 Jahre nach Versagung wegen § 290 Abs. 1 Nr. 5, 6 oder 7 oder § 296 InsO, jeweils vor dem Eröffnungsantrag. Hier mit dem Eröffnungsdatum gerechnet; maßgeblich ist der Tag des Antrags. Befreiung nach altem Recht: Art. 103k Abs. 3 EGInsO.', 's. 287a(2) InsO: 11 years after a discharge, 5 years after refusal for an insolvency offence (s. 297 InsO), 3 years after refusal under s. 290(1) nos. 5, 6 or 7 or s. 296 InsO, each counted back from the petition. Computed here with the opening date; the date of the petition is what counts. Discharge under the old law: Art. 103k(3) EGInsO.'),
    };
    const e = insolvenzEnde(eroef, s.abtretungJahre === P.insolvenz.abtretung_jahre_zweite);
    return {
      head: [T(l, 'Abtretungsfrist endet am', 'Assignment period ends on'), datum(e.ende, l)],
      rows: [
        [T(l, 'Dauer', 'Length'), T(l, `${e.jahre} Jahre ab Eröffnung`, `${e.jahre} years from opening`)],
        [T(l, 'Schufa löscht die Befreiung etwa', 'Schufa deletes the discharge around'), datum(e.schufaBis, l)],
        [T(l, 'Nächste Restschuldbefreiung frühestens beantragbar', 'Next discharge can be applied for from'), datum(e.neuerAntragAb, l)],
      ],
      alert: vorher === 'erteilt' && !s.altesRecht ? T(l, `Die ${P.insolvenz.abtretung_jahre_zweite} Jahre gelten nur, wenn die frühere Befreiung auf einem Antrag nach dem 30. September 2020 beruht. Sonst sind es ${P.insolvenz.abtretung_jahre} Jahre.`, `The ${P.insolvenz.abtretung_jahre_zweite} years apply only if the earlier discharge rests on a petition filed after 30 September 2020. Otherwise it is ${P.insolvenz.abtretung_jahre} years.`) : undefined,
      note: T(l, 'Befreit sind Sie mit dem Beschluss des Gerichts kurz nach Fristende, wenn Sie Ihre Pflichten erfüllt haben. Früher geht es nur, wenn alle Gläubiger und Kosten bezahlt sind.', 'You are released by the court’s decision shortly after the period ends, provided you met your duties. Earlier release only if every creditor and all costs are paid.'),
      details: T(l, `Die Schufa-Zeile nimmt an, dass der Beschluss am Fristende rechtskräftig wird; tatsächlich laufen die ${P.schufa.rsb_monate} Monate ab der Rechtskraft der Entscheidung, also einige Wochen später.`, `The Schufa line assumes the decision becomes final when the period ends; in fact the ${P.schufa.rsb_monate} months run from the day the decision is final, so a few weeks later.`),
      sources: T(l, `§ 287 Abs. 2 InsO (${P.insolvenz.abtretung_jahre} Jahre, bei erneuter Restschuldbefreiung ${P.insolvenz.abtretung_jahre_zweite} Jahre), § 287a Abs. 2 InsO (Sperrfristen), § 300 InsO (Entscheidung, vorzeitige Befreiung), Verhaltensregeln der Wirtschaftsauskunfteien, IV Nr. 2 b; § 3 Abs. 2 InsBekV (Löschung sechs Monate nach Rechtskraft).`, `s. 287(2) InsO (${P.insolvenz.abtretung_jahre} years, ${P.insolvenz.abtretung_jahre_zweite} years for a repeat discharge), s. 287a(2) InsO (waiting periods), s. 300 InsO (decision, early discharge), credit bureaus’ code of conduct, IV no. 2 b; s. 3(2) InsBekV (deletion six months after the decision is final).`),
      go: [T(l, 'Welche Schulden bleiben?', 'Which debts remain?'), pfad(l, 'restschuldbefreiung')],
    };
  },
});
