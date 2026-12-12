# tinatest

The AWA website (from `clients/archi/awa-marketing-sense`, branch `feature/marketing-sense`)
converted to Next.js, as a TinaCMS test. Static export, deployed to GitHub Pages at
`https://karolinajeschke.github.io/tinatest/`.

- Pages: `app/page.tsx` + `app/home.css` (homepage), `app/subpages/{cookies,gdpr}` + `legal.css`.
  Photos in `public/img/`. The original inline script (menu, scroll reveal, booking calendar,
  form) is `public/js/awa.js`, loaded by `components/SiteScript.tsx`. Booking backend:
  `apps-script/` (see its README).
- Content is still in the JSX, not in Tina yet. `content/homepage.json` + the `homepage`
  collection in `tina/config.ts` are the earlier demo and are not used by any page.
- Local: `npm install`, then `npm run dev` → site at `localhost:3000`, CMS at
  `localhost:3000/admin/index.html` (local mode, saves straight to the files).
- `npm run build` = admin + site (needs Tina Cloud env vars), `npm run build:site` = site only.

## Going live with the CMS

1. Repo Settings → Pages → Source: **GitHub Actions**.
2. app.tina.io → new project from this repo. Site URLs: `https://karolinajeschke.github.io`
   and `http://localhost:3000`. Copy the Client ID, create a read-only token. Wait until `main`
   is indexed.
3. Repo Settings → Secrets and variables → Actions: `NEXT_PUBLIC_TINA_CLIENT_ID`, `TINA_TOKEN`.
4. Re-run the "Deploy to GitHub Pages" workflow. CMS at
   `https://karolinajeschke.github.io/tinatest/admin/index.html`.
