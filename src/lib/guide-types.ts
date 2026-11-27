/**
 * Une page (guide ou page outil) = UN fichier de données dans `src/content/guides/` ou `outils/`.
 * Il porte les deux langues, le texte, la FAQ, les sources, le mini-simulateur et les liens ; le
 * cœur du site (routes, menus, pied de page, sitemap, hreflang, schémas, maillage) le lit seul.
 */
import type { SourceKey, Params } from './engine/params';

export type Lang = 'de' | 'en';
export type Group = 'inkasso' | 'gericht' | 'vollstreckung' | 'auswege' | 'insolvenz';
/** Hauptwerkzeug der Seite: `mini` = der Mini-Rechner der Seite (`mini`) steht als Werkzeug oben (Rechnerseite, 500 bis 700 Wörter). */
export type Tool = 'mini';
export interface FAQ { q: string; a: string }

/** Outils d'écriture passés au corps : liens internes, nombres au format de la langue, moteur. */
export interface Helpers {
  lang: Lang;
  a: (id: string, text: string) => string;
  eur: (n: number, decimals?: number) => string;
  num: (n: number, decimals?: number) => string;
  pct: (x: number, decimals?: number) => string;
  date: (iso: string) => string;
  table: (headers: string[], rows: Array<Array<string | number>>, caption?: string, align?: Array<'l' | 'r'>) => string;
  src: (key: SourceKey, text?: string) => string;
  P: Params;
  M: typeof import('./engine/index');
  /** Build-Tag (Berliner Zeit). */
  today: string;
}

export interface PageText {
  slug: string;
  nav: string;
  card: string;
  /** 50 à 60 caractères, terme-clé en tête, année comprise (RECETTE §11). */
  title: string;
  /** 150 à 160 caractères. */
  description: string;
  h1: string;
  /** Chaîne, ou fonction quand le chapeau cite des prix calculés (Paris). */
  intro: string | ((h: Helpers) => string);
  /** Bloc placé juste sous l'outil. */
  sousOutil?: (h: Helpers) => string;
  /** Bloc citable : UN paragraphe d'au moins 120 mots (RECETTE §21). */
  resume: (h: Helpers) => string;
  faqs: (h: Helpers) => FAQ[];
  body: (h: Helpers) => string;
}

export interface PageDef {
  id: string;
  group: Group;
  order: number;
  mini?: string;
  miniHref?: string;
  tool?: Tool;
  /** Réglages de l'outil propres à la page (valeurs par défaut, mode, liste restreinte). */
  outil?: Record<string, string | number | boolean | string[]>;
  related: string[];
  sources: SourceKey[];
  de: PageText;
  en: PageText;
}
export const defineGuide = (g: PageDef): PageDef => g;

/** 2026-11-27 (trame D) : la partie « Jana » du résumé, balisée <x-ex>…</x-ex>, est aussi montrée dans <Exemple> sous
 *  l'outil (repliée à la 1re saisie). */
export function separerExemple(brut: string): { resume: string; exemple: string } {
  const m = brut.match(/<x-ex>([\s\S]*?)<\/x-ex>/);
  const nu = (t: string) => t.replace(/<[^>]+>/g, '').replace(/\s{2,}/g, ' ').trim();
  // shortcut: le Clamp garde tout le résumé (Jana comprise, dans sa partie repliée) : sans elle, 16 pages tombent sous
  // les 120 mots citables de check-seo §21. À revoir si le résumé est réécrit plus long sans l'exemple.
  return { resume: nu(brut), exemple: m ? nu(m[1]) : '' };
}
/** Titre de l'exemple : la phrase `exemple` de la spec, sans « Beispiel: » (l'étiquette le dit déjà). */
export const titreExemple = (e: unknown) => (typeof e === 'string' ? e.replace(/^(Beispiel|Example):\s*/, '') : '');
