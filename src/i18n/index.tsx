import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import {
  APPLE_EULA_URL,
  APPLE_WEATHER_ATTRIBUTION_URL,
  APP_NAME,
  BUNDLE_ID,
  CC_BY_URL,
  DEVELOPER,
  MIN_IOS,
  OPEN_METEO_URL,
  SUPPORT_EMAIL,
} from "../config";
import { LANGUAGES, LOCALES, type Dictionary, type Language } from "./types";
import { en } from "./en";
import { tr } from "./tr";

export * from "./types";

const TOKENS: Record<string, string> = {
  app: APP_NAME,
  email: SUPPORT_EMAIL,
  developer: DEVELOPER,
  ios: MIN_IOS,
  eula: APPLE_EULA_URL,
  openMeteo: OPEN_METEO_URL,
  ccBy: CC_BY_URL,
  appleWeather: APPLE_WEATHER_ATTRIBUTION_URL,
};

/** Replaces the `{token}`s of `TOKENS` in every string of a dictionary. Other `{…}` tokens are left alone. */
function fill<T>(value: T): T {
  if (typeof value === "string") return value.replace(/\{(\w+)\}/g, (match, key: string) => TOKENS[key] ?? match) as T;
  if (Array.isArray(value)) return value.map(fill) as T;
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([key, entry]) => [key, fill(entry)])) as T;
  }
  return value;
}

const DICTIONARIES: Record<Language, Dictionary> = { en: fill(en), tr: fill(tr) };
const STORAGE_KEY = `${BUNDLE_ID}.language`;

/** "tr-TR", "tr_tr", "TR" → "tr"; anything unknown → null. */
function normalize(value: string | null | undefined): Language | null {
  if (!value) return null;
  const base = value.toLowerCase().split(/[-_]/)[0];
  return (LANGUAGES as readonly string[]).includes(base) ? (base as Language) : null;
}

/** ?lang=tr, then the saved choice, then the browser languages, then English. */
function detect(): Language {
  const query = normalize(new URLSearchParams(window.location.search).get("lang"));
  if (query) return query;
  try {
    const saved = normalize(localStorage.getItem(STORAGE_KEY));
    if (saved) return saved;
  } catch {
    // Storage can be unavailable (private mode); fall through.
  }
  for (const preferred of navigator.languages ?? [navigator.language]) {
    const language = normalize(preferred);
    if (language) return language;
  }
  return "en";
}

interface LanguageContextValue {
  language: Language;
  t: Dictionary;
  setLanguage: (language: Language) => void;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(detect);
  const t = DICTIONARIES[language];

  useEffect(() => {
    document.documentElement.lang = LOCALES[language];
  }, [language]);

  const setLanguage = (next: Language) => {
    setLanguageState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore: the choice just won't be remembered.
    }
  };

  return <LanguageContext.Provider value={{ language, t, setLanguage }}>{children}</LanguageContext.Provider>;
}

export function useLanguage(): LanguageContextValue {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage must be used inside LanguageProvider");
  return context;
}
