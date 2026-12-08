import { APPLE_WEATHER_ATTRIBUTION_URL, APP_NAME, CC_BY_URL, DEVELOPER, OPEN_METEO_URL, SUPPORT_EMAIL } from "../config";
import { AppStoreButton } from "./AppStoreButton";
import { useLanguage } from "../i18n";

export function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();
  const link = "hover:text-white";
  return (
    <footer className="border-t border-white/10 bg-night/60">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-4">
        <div className="md:col-span-2">
          <a href="/" className="flex items-center gap-2.5">
            <img src="/assets/icon.png" alt="" className="h-8 w-8 rounded-[0.6rem]" />
            <span className="text-lg font-bold" style={{ fontFamily: "var(--font-rounded)" }}>{APP_NAME}</span>
          </a>
          <p className="mt-4 max-w-sm text-sm text-white/65">{t.footer.tagline}</p>
          <div className="mt-6">
            <AppStoreButton />
          </div>
        </div>
        <div>
          <h3 className="text-sm font-semibold">{t.footer.product}</h3>
          <ul className="mt-4 space-y-2 text-sm text-white/65">
            <li><a className={link} href="/#features">{t.nav.features}</a></li>
            <li><a className={link} href="/#vote">{t.nav.models}</a></li>
            <li><a className={link} href="/#faq">{t.nav.faq}</a></li>
            <li><a className={link} href="/support/">{t.footer.support}</a></li>
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-semibold">{t.footer.legal}</h3>
          <ul className="mt-4 space-y-2 text-sm text-white/65">
            <li><a className={link} href="/privacy/">{t.footer.privacy}</a></li>
            <li><a className={link} href="/terms/">{t.footer.terms}</a></li>
            <li><a className={`break-all ${link}`} href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 px-4 py-6 text-center text-xs leading-relaxed text-white/55">
        <p>
          {t.footer.data}{" "}
          <a className="underline hover:text-white" href={OPEN_METEO_URL} target="_blank" rel="noopener noreferrer">Open-Meteo.com</a>
          {" "}(<a className="underline hover:text-white" href={CC_BY_URL} target="_blank" rel="noopener noreferrer">CC BY 4.0</a>)
          {" · "}
          <a className="underline hover:text-white" href={APPLE_WEATHER_ATTRIBUTION_URL} target="_blank" rel="noopener noreferrer">Apple Weather</a>
        </p>
        <p className="mt-2">© {year} {DEVELOPER}. {t.footer.rights} {t.footer.trademarks}</p>
      </div>
    </footer>
  );
}
