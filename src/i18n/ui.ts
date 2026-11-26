import type { Locale } from './routes';
const de = {
  updatedOn: 'Aktualisiert am', editorialPolicy: 'Redaktionsgrundsätze', contactLabel: 'Kontakt', reviewedBy: 'Geprüft von',
  skipToContent: 'Zum Inhalt', mainNav: 'Hauptnavigation', breadcrumbLabel: 'Brotkrumen', breadcrumbHome: 'Start', menuOpen: 'Menü öffnen',
  faqTitle: 'Häufige Fragen', relatedCalculators: 'Passende Seiten und Rechner', sourcesTitle: 'Quellen', writtenBy: 'Geschrieben von',
  asOf: 'Werte für', lastUpdated: 'Werte geprüft am', footerValidated: 'Quellen: Gesetzestexte auf gesetze-im-internet.de, Bundesgesetzblatt, Deutsche Bundesbank, Verhaltensregeln der Wirtschaftsauskunfteien, auf jeder Seite zitiert', footerBrowser: 'Ohne Konto · keine E-Mail, keine Telefonnummer · Ergebnis sofort · kostenlos',
  footerDisclaimer: 'Unabhängige Website von Radif Partners. Keine Kanzlei, kein Inkassounternehmen, keine Schuldnerberatungsstelle, keine Behörde: wir beraten nicht im Einzelfall, vermitteln keine Kredite und erhalten keine Provision. Die Rechner wenden die veröffentlichten Gesetzeswerte an; verbindlich sind allein Gericht, Gerichtsvollzieher und Gesetz. Die Ergebnisse sind Berechnungen und keine Rechtsberatung.', footerPopular: '', notFound: 'Diese Seite gibt es nicht.',
  readMore: 'Weiterlesen',
};
const en: typeof de = {
  updatedOn: 'Updated on', editorialPolicy: 'Editorial policy', contactLabel: 'Contact', reviewedBy: 'Checked by',
  skipToContent: 'Skip to content', mainNav: 'Main navigation', breadcrumbLabel: 'Breadcrumb', breadcrumbHome: 'Home', menuOpen: 'Open menu',
  faqTitle: 'Frequently asked questions', relatedCalculators: 'Related pages and calculators', sourcesTitle: 'Sources', writtenBy: 'Written by',
  asOf: 'Figures for', lastUpdated: 'figures checked on', footerValidated: 'Sources: statutes on gesetze-im-internet.de, the Federal Law Gazette, the Deutsche Bundesbank and the credit bureaus’ code of conduct, cited on every page', footerBrowser: 'No account · no email or phone number · instant result · free',
  footerDisclaimer: 'Independent site published by Radif Partners. Not a law firm, not a debt collector, not a debt-advice agency and not an authority: we give no individual advice, arrange no loans and take no commission. The calculators apply the published statutory figures; only the court, the bailiff and the law are binding. Results are calculations, not legal advice.', footerPopular: '', notFound: 'This page does not exist.',
  readMore: 'Read more',
};
export function t(lang: Locale) { return lang === 'en' ? en : de; }
