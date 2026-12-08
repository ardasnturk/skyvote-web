/**
 * Everything that changes when the app is renamed or released lives here.
 * Translations use the tokens `{app}`, `{email}`, `{developer}` and `{ios}`, which `src/i18n/index.tsx`
 * fills in, and the HTML entries use `%APP_NAME%` and `%SITE_URL%`, which `vite.config.ts` fills in.
 */

/** App name. Renaming the app = changing this line. */
export const APP_NAME = "Skyvote";
export const BUNDLE_ID = "com.ardasnturk.skyvote";
export const DEVELOPER = "Arda Şentürk";
export const SUPPORT_EMAIL = "support@ardasnturk.com";
/** Oldest supported iOS version, shown in the copy. */
export const MIN_IOS = "16";

/** App Store Connect app id. The store page will be https://apps.apple.com/app/id6844595414. */
export const APP_STORE_ID = "6844595414";

/**
 * App Store page. `null` = not released yet: store buttons render as a "Coming soon" label.
 * On release, set it to `https://apps.apple.com/app/id${APP_STORE_ID}`.
 */
export const APP_STORE_URL: string | null = null;

/** Public address of the site without a trailing slash; must match `public/CNAME`. */
export const SITE_URL: string | null = "https://skyvote.ardasnturk.com";

/** Attribution links required by the data sources. */
export const OPEN_METEO_URL = "https://open-meteo.com/";
export const CC_BY_URL = "https://creativecommons.org/licenses/by/4.0/";
export const APPLE_WEATHER_ATTRIBUTION_URL = "https://developer.apple.com/weatherkit/data-source-attribution/";

/** Apple's Standard Licensed Application End User License Agreement. */
export const APPLE_EULA_URL = "https://www.apple.com/legal/internet-services/itunes/dev/stdeula/";
