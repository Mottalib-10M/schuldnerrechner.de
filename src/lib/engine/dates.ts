/** Dates en jours entiers (UTC) et fins de délais (§§ 187, 188, 193 BGB ; § 222 ZPO), avec les jours fériés du Land. */
import { feiertage, type Land, LAENDER } from './feiertage';
export type ISO = string;
export type { Land };
export { LAENDER };
const MS = 86_400_000;
/** « 2026-12-01 » → numéro de jour depuis 1970-01-01 : la valeur numérique d'un champ date des outils. */
export const jour = (iso: ISO): number => Math.round(Date.UTC(+iso.slice(0, 4), +iso.slice(5, 7) - 1, +iso.slice(8, 10)) / MS);
export const iso = (j: number): ISO => new Date(j * MS).toISOString().slice(0, 10);
export const addDays = (d: ISO, n: number): ISO => iso(jour(d) + n);
/** 0 = dimanche … 6 = samedi. */
export const wochentag = (d: ISO): number => new Date(jour(d) * MS).getUTCDay();
/** Même quantième n mois plus tard ; s'il n'existe pas, dernier jour du mois (§ 188 Abs. 2 und 3 BGB). */
export function addMonths(d: ISO, n: number): ISO {
  const y = +d.slice(0, 4), m = +d.slice(5, 7) - 1 + n, day = +d.slice(8, 10);
  const last = new Date(Date.UTC(y, m + 1, 0)).getUTCDate();
  return new Date(Date.UTC(y, m, Math.min(day, last))).toISOString().slice(0, 10);
}
export const addYears = (d: ISO, n: number): ISO => addMonths(d, 12 * n);
export const jahresende = (y: number): ISO => `${y}-12-31`;
export const tageZwischen = (von: ISO, bis: ISO) => jour(bis) - jour(von);

/** Jour férié légal dans tout le Land (fêtes partielles d'une commune non comptées : délai plus court, donc prudent). */
export function istFeiertag(d: ISO, land: Land): boolean {
  return feiertage(+d.slice(0, 4), land, 'std').some((f) => f.date === d && !f.teil);
}
export const istWerktag = (d: ISO, land: Land) => { const w = wochentag(d); return w !== 0 && w !== 6 && !istFeiertag(d, land); };
/** Samedi, dimanche ou jour férié du Land → jour ouvré suivant (§ 222 Abs. 2 ZPO, § 193 BGB). */
export function naechsterWerktag(d: ISO, land: Land): ISO { let x = d; while (!istWerktag(x, land)) x = addDays(x, 1); return x; }
/** Délai en semaines à partir d'une Zustellung (§ 187 Abs. 1, § 188 Abs. 2 BGB : même jour de la semaine), reporté si besoin. */
export function fristWochen(evt: ISO, wochen: number, land: Land) {
  const roh = addDays(evt, 7 * wochen);
  const ende = naechsterWerktag(roh, land);
  const grund = ende === roh ? null : istFeiertag(roh, land) ? 'feiertag' : 'wochenende';
  return { roh, ende, verschoben: ende !== roh, grund };
}
/** Délai en mois (§ 188 Abs. 2 und 3 BGB), reporté si besoin. */
export function fristMonate(evt: ISO, monate: number, land: Land) {
  const roh = addMonths(evt, monate);
  const ende = naechsterWerktag(roh, land);
  return { roh, ende, verschoben: ende !== roh };
}
