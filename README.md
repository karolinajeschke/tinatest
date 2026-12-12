# tinatest

The AWA website (from `clients/archi/awa-marketing-sense`, branch `feature/marketing-sense`)
converted to Next.js, as a TinaCMS test. Static export, deployed to GitHub Pages at
`https://awa.kayaflows.com` (DNS: CNAME `awa` → `karolinajeschke.github.io` at Cloudflare).

- Pages: `app/page.tsx` + `app/home.css` (homepage), `app/subpages/{cookies,gdpr}` + `legal.css`.
  Photos in `public/img/`. The original inline script (menu, scroll reveal, booking calendar,
  form) is `public/js/awa.js`, loaded by `components/SiteScript.tsx`. Booking backend:
  `apps-script/` (see its README).
- Editable in TinaCMS (fields in `tina/config.ts`, read via `lib/content.ts`):
  `content/homepage.json` (all homepage texts and photos, SEO) and `content/site/settings.json`
  (name, IČO, address, e-mail: used in every footer and on the GDPR page).
- Stays in code: layout, offer icons (`components/OfferIcon.tsx`), booking calendar and form
  texts, legal page texts. Offer cards pick their online meeting from a fixed list, because
  `public/js/awa.js` and `apps-script/Code.gs` know the meetings by name.
- One-letter words (a, i, k, s, v, z, o, u) get a non-breaking space automatically (`t()` in
  `lib/content.ts`), so the client can type normal spaces.
- Local: `npm install`, then `npm run dev` → site at `localhost:3000`, CMS at
  `localhost:3000/admin/index.html` (local mode, saves straight to the files).
- `npm run build` = admin + site (needs Tina Cloud env vars), `npm run build:site` = site only.

## Going live with the CMS

1. Repo Settings → Pages → Source: **GitHub Actions**, custom domain `awa.kayaflows.com`,
   Enforce HTTPS.
2. app.tina.io → new project from this repo. Site URLs: `https://awa.kayaflows.com`
   and `http://localhost:3000`. Copy the Client ID, create a read-only token. Wait until `main`
   is indexed.
3. Repo Settings → Secrets and variables → Actions: `NEXT_PUBLIC_TINA_CLIENT_ID`, `TINA_TOKEN`.
4. Re-run the "Deploy to GitHub Pages" workflow. CMS at
   `https://awa.kayaflows.com/admin/index.html`.
