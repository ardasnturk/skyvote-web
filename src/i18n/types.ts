/** The app's two languages. */
export const LANGUAGES = ["en", "tr"] as const;
export type Language = (typeof LANGUAGES)[number];

export const LANGUAGE_NAMES: Record<Language, string> = { en: "English", tr: "Türkçe" };

/** Locale used for `<html lang>`. */
export const LOCALES: Record<Language, string> = { en: "en-US", tr: "tr-TR" };

/*
 * Tokens available in every text (filled in by `src/i18n/index.tsx` from `src/config.ts`):
 * `{app}` app name, `{email}` support address, `{developer}` developer name, `{ios}` minimum iOS version,
 * `{eula}` Apple's standard EULA, `{openMeteo}`, `{ccBy}` and `{appleWeather}` attribution links.
 * Never write the app name out in a translation.
 */

export interface Item {
  title: string;
  text: string;
}

export interface LegalSection {
  title: string;
  paragraphs: string[];
}

export interface Dictionary {
  meta: { title: string; description: string };
  nav: {
    features: string;
    models: string;
    privacy: string;
    faq: string;
    download: string;
    comingSoon: string;
    language: string;
    menu: string;
    skip: string;
  };
  /** Store button: `small`/`large` when the app is live, `soonSmall`/`soonLarge` before release. */
  appStore: { small: string; large: string; soonSmall: string; soonLarge: string };
  footer: {
    tagline: string;
    product: string;
    legal: string;
    privacy: string;
    terms: string;
    support: string;
    rights: string;
    trademarks: string;
    data: string;
  };
  home: {
    hero: { eyebrow: string; title: string; highlight: string; subtitle: string; badges: string[] };
    /** The example consensus sentence on the hero phone card. */
    consensus: { label: string; sentence: string; models: string };
    features: { eyebrow: string; title: string; subtitle: string; items: Item[] };
    vote: { eyebrow: string; title: string; text: string; sentence: string; points: string[]; hours: string; legend: string };
    personal: { eyebrow: string; title: string; text: string; topics: string[] };
    shots: { eyebrow: string; title: string; captions: string[]; alts: string[] };
    privacy: { eyebrow: string; title: string; subtitle: string; items: Item[]; more: string };
    sources: { eyebrow: string; title: string; text: string; items: Item[] };
    faq: { title: string; items: { q: string; a: string }[] };
    cta: { title: string; subtitle: string };
  };
  legal: {
    updated: string;
    back: string;
    privacyTitle: string;
    privacyIntro: string;
    privacySections: LegalSection[];
    termsTitle: string;
    termsIntro: string;
    termsSections: LegalSection[];
  };
  support: {
    title: string;
    intro: string;
    emailLabel: string;
    emailHint: string;
    faqTitle: string;
    topics: Item[];
  };
}
