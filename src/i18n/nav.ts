import { route, type Locale } from './routes';
import { pageById, PAGES, GROUPS } from '../lib/guides';
import type { Group } from '../lib/guide-types';
export interface NavLink { href: string; label: string } export interface NavCategory { label: string; links: NavLink[] }
const CORE: Record<Locale, Record<string, string>> = {
  de: { home: 'Wo stehe ich?', method: 'Methode und Quellen', about: 'Über uns', widget: 'Rechner einbinden', contact: 'Kontakt', editorial: 'Redaktionsgrundsätze', privacy: 'Datenschutz', terms: 'Impressum', cookies: 'Cookies' },
  en: { home: 'Where do I stand?', method: 'Method and sources', about: 'About', widget: 'Embed a calculator', contact: 'Contact', editorial: 'Editorial policy', privacy: 'Privacy', terms: 'Legal notice', cookies: 'Cookies' },
};
// Menu par étape de la procédure (§17.9) : 5 rubriques courtes, une ligne `sub` chacune.
const RUBRIQUES: Record<Group, { de: [string, string]; en: [string, string] }> = {
  inkasso: { de: ['Inkasso', 'Kosten, Zinsen, Verjährung'], en: ['Collection', 'Fees, interest, time limits'] },
  gericht: { de: ['Mahnbescheid', 'Widerspruch, Kosten, Einspruch'], en: ['Court order', 'Objection, costs, appeal'] },
  vollstreckung: { de: ['Vollstreckung', 'Gerichtsvollzieher, Vermögensauskunft'], en: ['Enforcement', 'Bailiff, statement of assets'] },
  auswege: { de: ['Auswege', 'Beratung, Vergleich, Schufa'], en: ['Ways out', 'Advice, settlement, Schufa'] },
  insolvenz: { de: ['Insolvenz', 'Kosten, Dauer, Restschuld'], en: ['Insolvency', 'Costs, duration, discharge'] },
};
export const label = (id: string, lang: Locale) => CORE[lang][id] ?? pageById(id)?.[lang].nav ?? id;
const link = (id: string, lang: Locale): NavLink => ({ href: route(id, lang), label: label(id, lang) });
export const navCategories = (lang: Locale): Array<NavCategory & { sub: string }> =>
  GROUPS.map((g) => ({ label: RUBRIQUES[g][lang][0], sub: RUBRIQUES[g][lang][1], links: PAGES.filter((p) => p.group === g).map((p) => link(p.id, lang)) })).filter((c) => c.links.length);
export const navDirect = (_lang: Locale): NavLink[] => [];
export const footerColumns = (lang: Locale): NavCategory[] => [...navCategories(lang), { label: lang === 'de' ? 'Die Website' : 'Site', links: ['home', 'method', 'about', 'contact', 'editorial', 'widget', 'terms', 'privacy', 'cookies'].map((i) => link(i, lang)) }];
export const popularLinks = (_lang: Locale): NavLink[] => [];
/** Pas de choix d'État ou de pays : un seul pays (trame : `navChoix` facultatif). */
export const navChoix = undefined;
