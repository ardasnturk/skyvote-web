# skyvote-web

Marketing and legal site for **Skyvote**, a free iOS weather app (hourly rain in mm, wind and gusts, four-model consensus).
Live at https://skyvote.ardasnturk.com.

Vite + React + Tailwind. One HTML entry per page, so `/privacy/`, `/terms/` and `/support/` work on GitHub Pages without a router.
English and Turkish (`src/i18n/en.ts`, `src/i18n/tr.ts`; `?lang=tr` forces Turkish).

```sh
npm install
npm run dev      # local dev server
npm run build    # type-check + build to dist/
npx vite preview # serve dist/
```

- App name, support email, App Store link and attribution URLs: `src/config.ts`. On release, set `APP_STORE_URL`.
- Deploy: push to `main`; `.github/workflows/deploy.yml` builds and publishes to GitHub Pages. Custom domain in `public/CNAME`.
