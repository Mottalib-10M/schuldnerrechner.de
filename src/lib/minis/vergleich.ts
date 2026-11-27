import { insolvenzZahlung } from '../engine';
import { T, EX, euros, pct, pfad, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Wie viel bieten Sie jedem Gläubiger an?', 'How much do you offer each creditor?'),
  cta: T(l, 'Was bleibt in der Privatinsolvenz?', 'What do you keep in insolvency?'),
  exemple: T(l, `Beispiel: Jana bietet ${euros(EX.vergleich_betrag, 'de')} auf ${euros(EX.gesamtschulden, 'de')} Schulden, die Handyrechnung ist ${euros(EX.forderung, 'de')}`, `Example: Jana offers ${euros(EX.vergleich_betrag, 'en')} against ${euros(EX.gesamtschulden, 'en')} of debts, the phone bill is ${euros(EX.forderung, 'en')}`),
  sansEnsuite: 'étape suivante propre à chaque réponse (MiniOut.ensuite, dans run)',
  inputs: [
    { id: 'betrag', label: T(l, 'Betrag, den Sie aufbringen können (einmalig oder Raten zusammen)', 'Amount you can raise (lump sum or all instalments)'), def: EX.vergleich_betrag, unit: '€', max: 100000000 },
    { id: 'schulden', label: T(l, 'Alle Schulden zusammen', 'All debts together'), def: EX.gesamtschulden, unit: '€', max: 100000000 },
    { id: 'eine', label: T(l, 'Forderung eines Gläubigers', 'One creditor’s claim'), def: EX.forderung, unit: '€', max: 100000000 },
    { id: 'netto', label: T(l, 'Nettoeinkommen im Monat (zum Vergleich mit der Insolvenz)', 'Net monthly income (to compare with insolvency)'), def: EX.netto, unit: '€', max: 100000, avance: true, remember: 'sr-netto' },
    { id: 'unterhalt', label: T(l, 'Personen, denen Sie Unterhalt zahlen', 'People you support'), def: EX.unterhalt, max: 5, avance: true },
  ],
  run: (v) => {
    const q = v.schulden > 0 ? Math.min(v.betrag / v.schulden, 1) : 0;
    const angebot = Math.round(v.eine * q * 100) / 100;
    const ins = insolvenzZahlung(v.netto, v.unterhalt, 1, v.schulden);
    return {
      head: [T(l, 'Angebot an diesen Gläubiger', 'Offer to this creditor'), euros(angebot, l)],
      rows: [[T(l, 'Quote für alle', 'Rate for everyone'), pct(q, l, 1)], [T(l, 'Quote in der Privatinsolvenz (geschätzt)', 'Rate in insolvency (estimate)'), pct(ins.quote, l, 1)]],
      alert: q <= ins.quote ? T(l, 'Ihr Angebot liegt nicht über dem, was die Gläubiger in der Insolvenz bekämen: viele werden ablehnen.', 'Your offer is no better than what creditors would get in insolvency: many will refuse.') : undefined,
      ensuite: { texte: T(l, 'Schicken Sie allen Gläubigern schriftlich dasselbe Angebot (gleiche Quote). Zahlen Sie erst, wenn alle zugestimmt haben, und lassen Sie sich den Verzicht auf den Rest bestätigen. Scheitert der Vergleich, zählt er als Einigungsversuch vor einer Privatinsolvenz.', 'Send every creditor the same written offer (same rate). Pay only once everyone has agreed, and have them confirm they waive the rest. If it fails, it counts as the settlement attempt required before personal insolvency.') },
      details: T(l, 'Der außergerichtliche Einigungsversuch auf Grundlage eines Plans ist Voraussetzung für die Verbraucherinsolvenz und muss von einer geeigneten Stelle oder Person bescheinigt werden. Scheitert er, ist der Weg in die Insolvenz offen.', 'An out-of-court settlement attempt based on a plan is required before consumer insolvency and must be certified by an approved agency or person. If it fails, the path to insolvency is open.'),
      sources: T(l, '§ 305 Abs. 1 Nr. 1 InsO (Bescheinigung über den Einigungsversuch), § 397 BGB (Erlassvertrag), § 850c ZPO mit der Bekanntmachung 2026 (Vergleichsquote der Insolvenz).', 's. 305(1) no. 1 InsO (certificate of the settlement attempt), s. 397 BGB (waiver agreement), s. 850c ZPO with the 2026 notice (insolvency comparison rate).'),
      go: [T(l, 'Was bleibt in der Privatinsolvenz?', 'What do you keep in insolvency?'), pfad(l, 'privatinsolvenz')],
    };
  },
});
