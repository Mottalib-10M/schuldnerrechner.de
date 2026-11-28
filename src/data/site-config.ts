/** Configuration centrale du site (générée par new-site.py). */
export const SITE_URL = "https://schuldnerrechner.de";
export const SITE_NAMES: Record<string, string> = {"de": "Schuldnerrechner", "en": "Schuldnerrechner"};
// Partie du nom affichée en couleur dans l'en-tête (RECETTE §10.3), « » pour aucune.
export const BRAND_ACCENT = "rechner";
export const LANG_TAGS: Record<string, string> = {"de": "de-DE", "en": "en-DE"};
export const OG_LOCALES: Record<string, string> = {"de": "de_DE", "en": "en_GB"};
export const LOCALE_TAG = 'de-DE';
export const CURRENCY = 'EUR';
export const YEAR = 2026;
/** Année de création du site — signal d'ancienneté (RECETTE §8.0). */
export const SITE_FOUNDED = '2026-11-26';
export const LAST_UPDATED = '2026-11-26';
export const AUTHOR_NAME = 'Radif Partners';
export const AUTHOR_ROLE: Record<string, string> = {"de": "Herausgeber unabhängiger Rechner für Schuldner in Deutschland: Inkassokosten, Mahnbescheid, Gerichtsvollzieher, Schufa, Verjährung und Privatinsolvenz", "en": "Publisher of independent calculators for people in debt in Germany: debt-collection fees, court payment orders, bailiffs, Schufa, limitation periods and personal insolvency"};
export const AUTHOR_DESC: Record<string, string> = {"de": "Radif Partners liest für jeden Rechner den Gesetzestext selbst: ZPO, BGB, Insolvenzordnung, Rechtsdienstleistungsgesetz und die Gebührentabellen von GKG, RVG, GvKostG und InsVV auf gesetze-im-internet.de, die Pfändungsfreigrenzen im Bundesgesetzblatt, den Basiszinssatz der Bundesbank und die Löschfristen der Wirtschaftsauskunfteien. Daraus rechnet der Browser Ihre Fristen auf den Tag und die Kosten, die man Ihnen höchstens berechnen darf. Wir prüfen keinen Einzelfall, geben keine Rechtsberatung und vermitteln weder Kanzlei noch Kredit.", "en": "Radif Partners reads the statute behind every calculator itself: the Code of Civil Procedure, the Civil Code, the Insolvency Code, the Legal Services Act and the GKG, RVG, GvKostG and InsVV fee tables on gesetze-im-internet.de, the garnishment limits in the Federal Law Gazette, the Bundesbank base rate and the credit bureaus' deletion periods. From those rules your browser works out your deadlines to the day and the most anyone may charge you. We do not review individual cases, give no legal advice and refer you to no law firm and no lender."};
/** Sujets sur lesquels l'editeur est competent (schema.org knowsAbout). Ce sont les
 *  themes reellement traites par le site, pas une liste de mots-cles : un sujet
 *  declare ici sans page qui le couvre est une declaration fausse. */
export const KNOWS_ABOUT: Record<string, string[]> = {"de": ["Inkassokosten nach RVG und RDG", "Gerichtliches Mahnverfahren: Widerspruch und Einspruch", "Kosten von Mahnbescheid und Gerichtsvollzieher", "Vermögensauskunft und Schuldnerverzeichnis", "Löschfristen der Schufa", "Verjährung von Forderungen", "Verzugszinsen und Basiszinssatz", "Privatinsolvenz und Restschuldbefreiung"], "en": ["Debt-collection fees under German law", "German court payment orders: objection and appeal deadlines", "Costs of payment orders and bailiffs in Germany", "Statement of assets and the debtor register", "Schufa deletion periods", "Limitation periods for debts in Germany", "Late-payment interest and the base rate", "Personal insolvency and debt discharge in Germany"]};
export const CONTACT_EMAIL = "kontakt@schuldnerrechner.de";
export const THEME_COLOR = '#7A5C00';
export const LOGO_SYMBOL = 'SR';
export const BING_VERIFY_CODE = '';
export const GOOGLE_VERIFY_CODE = '';
/** Régime : 'none' pour tous les sites (RECETTE §15.6, décision de l'éditeur du 2026-10-06) :
 *  aucun bandeau ; Clarity chargé en mode sans cookie (consentv2 denied) ; GA4 avec cookies si GA4_ID.
 *  'opt-in' / 'notice' ne servent plus qu'aux sites anciens qui les portent encore. */
export const CONSENT_MODE: 'opt-in' | 'notice' | 'none' = 'none';
/** Propriété Google Analytics 4 (décision de l'éditeur du 2026-10-17, RECETTE §15.6) : GA4 normal,
 *  avec cookies _ga / _ga_<ID> (390 jours), sans bandeau, publicité refusée. Créée par
 *  `seo-platform/scripts/create-ga4.ts accounts/372759688` (RECETTE §15.3, étape 15), puis
 *  pages légales régénérées : `python3 scripts/gen-legal-pages.py .`. Vide = pas de GA4. */
export const GA4_ID = 'G-8TENFVVEFP';
/** Projet Microsoft Clarity (compte amradif), chargé sans cookie. Vide = aucune mesure. */
export const CLARITY_ID = 'zkwwzudvc1';
export const INDEXNOW_KEY = 'fbdcb07a8388e5a99621b99fcc486c4d';

/* ------------------------------------------------------------------------- *
 * IDENTITÉ LÉGALE — À COMPLÉTER AVANT LA MISE EN LIGNE
 * Ces champs alimentent la mention légale du pays, la politique de confidentialité,
 * la page contact et le schema Organization. Un champ vide s'affiche en jaune
 * sur le site. Contrôle : `npm run check:legal`.
 * ------------------------------------------------------------------------- */
export interface LegalHosting { name: string; address: string; phone: string; url: string }
export interface LegalIdentity {
  entityName: string; legalForm: string; street: string; postalCode: string; city: string;
  country: string; phone: string; registerLabel: string; registerNumber: string;
  vatLabel: string; vatNumber: string; jurisdiction: string;
  supervisoryAuthority: string; supervisoryAuthorityUrl: string; hosting: LegalHosting;
}
export const LEGAL: LegalIdentity = {
  entityName: "Radif Partners",  // raison sociale (portefeuille : Radif Partners)
  legalForm: '',             // ex. entreprise individuelle, SASU, GmbH, eenmanszaak
  street: "49 rue du Ressort",
  postalCode: "63000",
  city: "Clermont-Ferrand",
  country: "Frankreich / France",
  phone: '',                 // ligne de contact publiée
  registerLabel: "SIREN",
  registerNumber: '',
  vatLabel: "USt-IdNr.",
  vatNumber: '',             // laisser vide si non assujetti
  jurisdiction: "France",
  supervisoryAuthority: "Commission nationale de l'informatique et des libertés (CNIL)",
  supervisoryAuthorityUrl: "https://www.cnil.fr",
  hosting: { name: 'GitHub, Inc. (GitHub Pages)', address: '88 Colin P Kelly Jr Street, San Francisco, CA 94107, United States', phone: '', url: 'https://pages.github.com' },
};

/** Champs sans lesquels le site ne doit pas être mis en ligne. */
export const LEGAL_REQUIRED: Array<keyof LegalIdentity> = ['entityName', 'street', 'postalCode', 'city']; // legalForm vide à dessein, convention du portefeuille (2026-11-13)

/** Profils publics de l'auteur (schema.org sameAs). Laisser vide si aucun. */
export const AUTHOR_SAME_AS: string[] = [];

/** Rythme de revue éditoriale annoncé sur le site, en mois. */
export const REVIEW_CYCLE_MONTHS = 12;
