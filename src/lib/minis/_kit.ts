/** Petits outils communs aux mini-simulateurs (fichier ignoré par le registre : préfixe « _ »). */
import { formatMoney, formatPercent, formatNumber } from '../format';
export type L = 'de' | 'en';
export const T = <A>(l: L, de: A, en: A) => (l === 'en' ? en : de);
export const eur = (x: number, l: L, d = 0) => formatMoney(x, d, l);
export const pct = (x: number, l: L, d = 1) => formatPercent(x, d, l);
export const num = (x: number, l: L, d = 0) => formatNumber(x, d, l);
const MOIS = { de: ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'], en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'] };
/** « mars 2027 » / « March 2027 » à partir d'une date ISO. */
export const moisAnnee = (iso: string, l: L) => { const [y, m] = iso.split('-').map(Number); return `${MOIS[l][m - 1]} ${y}`; };
export const moisOptions = (l: L) => MOIS[l].map((m, i) => ({ value: String(i + 1), label: m }));
export const yesNoOpts = (l: L) => [{ value: '0', label: l === 'en' ? 'No' : 'Nein' }, { value: '1', label: l === 'en' ? 'Yes' : 'Ja' }];
import { jour, iso } from '../engine/dates';
import { LAENDER, LAND_NAME, type Land } from '../engine/feiertage';
import { P } from '../engine/params';
/** Valeurs du personnage d'exemple (params.exemple) : un seul exemple pour tout le site. */
export const EX = P.exemple.valeurs;
/** Champ date : valeur par défaut depuis une date ISO ; lecture en ISO dans `run`. */
export const J = jour;
export const D = (v: number) => iso(v);
/** Date lisible (« 10. Dezember 2026 », « 10 December 2026 »), jour de semaine compris si `wt`. */
export const datum = (isoD: string, l: L, wt = false) => new Intl.DateTimeFormat(l === 'en' ? 'en-GB' : 'de-DE', { ...(wt ? { weekday: 'long' } : {}), day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(isoD + 'T00:00:00Z'));
/** Les 16 Länder en liste (valeur = rang dans LAENDER). */
export const landOptions = (l: L) => LAENDER.map((k, i) => ({ value: String(i), label: LAND_NAME[k][l] }));
export const landDe = (v: number): Land => LAENDER[v] ?? 'HH';
export const LAND_EX = LAENDER.indexOf(EX.land as Land);
export const euros = (x: number, l: L) => eur(x, l, Number.isInteger(x) ? 0 : 2);
/** Chemins en dur (pas de routeur côté client) : identifiant de page = slug allemand. */
const EN: Record<string, string> = { inkasso: 'debt-collection-fees', privatinsolvenz: 'personal-insolvency', schuldnerberatung: 'debt-advice', mahnbescheid: 'court-payment-order', 'mahnbescheid-kosten': 'payment-order-costs', vollstreckungsbescheid: 'enforcement-order', gerichtsvollzieher: 'bailiff-costs', zwangsvollstreckung: 'enforcement-time-limit', vermoegensauskunft: 'statement-of-assets', schuldnerverzeichnis: 'debtor-register', 'schufa-eintrag-loeschen': 'schufa-entry-deletion', 'privatinsolvenz-beantragen': 'filing-for-insolvency', 'privatinsolvenz-dauer': 'insolvency-duration', restschuldbefreiung: 'debt-discharge', schuldenerlass: 'debt-settlement-offer', 'verjaehrung-rechnung': 'invoice-limitation-period', verzugszinsen: 'late-payment-interest' };
export const pfad = (l: L, id: string) => (l === 'en' ? `/en/${EN[id]}/` : `/de/${id}/`);
export const jaNein = yesNoOpts;
/** Le Land du lecteur, retenu d'un outil à l'autre. */
export const landFeld = (l: L) => ({ id: 'land', label: T(l, 'Bundesland (Sitz des Gerichts)', 'German state (where the court sits)'), def: LAND_EX, options: landOptions(l), remember: 'sr-land', help: T(l, 'Zählt für die Feiertage. Steht auf dem Schreiben des Gerichts.', 'Used for public holidays. Shown on the court’s letter.') });
