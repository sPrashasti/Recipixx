# Recipixx — Cuisine of the World

[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

A multi-language recipe search engine. The front end is a static Vite site
(vanilla JS, no framework); recipe data is layered from four sources:

1. **Curated local recipes** — bundled in `script.js`, covering Indian dishes
   the global APIs tend to miss.
2. **Spoonacular** — via `/api/spoonacular-search`.
3. **Edamam** — via `/api/edamam-search`.
4. **TheMealDB** — called directly from the browser (needs no credentials).

Recipe text is translated on demand through the MyMemory translation API.

---

## Architecture

```
index.html                page shell
style.css                 all styling (Tailwind 2.2.19 arrives via CDN)
script.js                 the whole front end, bundled by Vite
chef-making-pizza.svg     hero animation
Gemini_..._.webp          ambient background
public/                   r1–r12.webp, copied to the site root verbatim
api/                      Vercel serverless functions — the only place
                          credentials live
dist/                     build output (generated; never committed)
```

### Where an image has to live

This catches people out, so it is worth stating plainly:

- **Referenced from `index.html`** (the background, the chef SVG) → keep it in
  the **project root**. Vite rewrites the reference and emits a
  content-hashed copy into `dist/assets/`, which is what gets cached forever.
- **Referenced by a string in `script.js`** (the `r1.webp`–`r12.webp` featured
  photos) → it must live in **`public/`**. Vite cannot see a runtime string, so
  it copies `public/` across untouched and the files stay at `/r1.webp` etc.

Putting a file in the wrong one of those two places is a silent 404 in
production. Do not keep a copy in both — that is 2x the bytes in git, and only
one of them is ever served.

All photos are **WebP at 1024x1024**. They were 1024x1024 PNGs, which is a poor
container for photographs: re-encoding cut them from 18 MB to 1.3 MB with no
change in resolution. If you add a new photo, export it as WebP (quality ~85).

### Why the `api/` folder exists

Spoonacular and Edamam credentials **must not** reach the browser. Anything
Vite bundles is public, so the browser calls our own endpoints instead and
those endpoints add the credentials server-side:

| Endpoint | Upstream |
| --- | --- |
| `GET /api/spoonacular-search` | Spoonacular `complexSearch` |
| `GET /api/spoonacular-details?id=<numeric>` | Spoonacular recipe information |
| `GET /api/edamam-search` | Edamam Recipe Search v2 |

Each endpoint accepts GET only, rejects cross-origin callers, applies a
best-effort per-IP rate limit, forwards an allowlist of parameters, and never
passes an upstream error body back to the browser.

---

## Environment variables

All of these are **server-side only** and are read exclusively by the functions
in `api/`. Set them in **Vercel → Project → Settings → Environment Variables**.

| Name | Required | Used by |
| --- | --- | --- |
| `SPOONACULAR_API_KEY` | yes | `api/spoonacular-search.js`, `api/spoonacular-details.js` |
| `EDAMAM_APP_ID` | yes | `api/edamam-search.js` |
| `EDAMAM_APP_KEY` | yes | `api/edamam-search.js` |
| `EDAMAM_ACCOUNT_USER` | only if your Edamam plan requires the `Edamam-Account-User` header | `api/edamam-search.js` |

**Never prefix any of these with `VITE_`.** Vite inlines `VITE_*` variables
into the public JavaScript bundle, which would publish them to every visitor.

There are no browser-safe environment variables in this project — the front end
needs no configuration at build time.

If a credential is ever exposed, revoke it in the provider's dashboard and
issue a new one. Removing it from the code is not enough on its own.

See `.env.example` for the variable names in copyable form.

---

## Local development

```bash
npm install
```

**Front end only** (curated recipes + TheMealDB work; the `/api` routes 404, and
the app falls back gracefully):

```bash
npm run dev
```

**Full stack, including the `/api` functions** — needed to exercise Spoonacular
and Edamam locally:

```bash
npm i -g vercel
cp .env.example .env.local   # then fill in your own credentials
vercel dev
```

`.env.local` is gitignored. Do not commit it.

### Production build

```bash
npm run build     # outputs to dist/
npm run preview   # serves dist/ locally
```

---

## Deployment (GitHub + Vercel)

`vercel.json` pins the settings, so Vercel needs no manual build configuration:

- Framework preset: **Vite**
- Build command: `npm run build`
- Output directory: `dist`
- Functions: auto-detected from `api/`

It also sets the production security headers (Content-Security-Policy,
HSTS, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy` and
others) and marks `/assets/*` as immutable.

There is no client-side router, so no SPA rewrite rule is needed; adding a
catch-all rewrite would in fact mask genuine 404s.

**Before the first deploy**, add the four environment variables above in the
Vercel dashboard. Without them the site still loads and still serves curated
recipes and TheMealDB results, but Spoonacular and Edamam return `503`.

### Content-Security-Policy

The policy in `vercel.json` allows exactly what the app uses: the jsDelivr
Tailwind stylesheet, Google Fonts, images over HTTPS from any host (recipe
images come from many CDNs), and `connect-src` to our own `/api`, MyMemory and
TheMealDB. `script-src` includes `'unsafe-inline'` because the markup relies on
inline event handlers. If you add a new external service, add its origin to the
matching directive or the browser will block it.
