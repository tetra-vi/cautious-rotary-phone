# Tetra VI — website (React)

AI-first rebuild of tetravi.com.

**Stack:** Vite · React 19 · TypeScript · Motion (Framer Motion) · React Three Fiber + drei (3D hero) · Lenis (smooth scroll)

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # static output in dist/ — deploy to Hostinger, Vercel, Netlify, etc.
```

## Structure
| Path | What |
|---|---|
| `src/services.ts` | **All 7 service pages** (copy, offerings, use cases, FAQs, tech stack). |
| `src/posts/*.md` + `meta.json` | Blog articles in Markdown (migrated from WordPress, images local). Add a post = add a .md file + a meta entry. |
| `src/pages/` | Routes: Home, /services, /services/:slug, /insights, /insights/:slug, 404 |
| `public/.htaccess` | Hostinger/Apache: SPA routing, 301s from old WordPress URLs, **410 for the /items/ spam**, security headers, PHP blocked |
| `scripts/sitemap.ts` | Builds sitemap.xml + robots.txt automatically before each build |
| `src/content.ts` | **All copy lives here.** Edit text, services, work, posts and stats without touching components. |
| `src/components/CoreScene.tsx` | 3D hero: the Tetra logo rebuilt in WebGL (lazy-loaded, separate chunk) |
| `src/components/Hero.tsx` | Hero, live agent console, animated stats, WebGL fallback |
| `src/components/Sections.tsx` | Clients, Capabilities, Method, Agent Lab, Studio, Work, Insights, Testimonials, Contact |
| `src/components/Background.tsx` | Neural-network particles, aurora, grid, cursor light |
| `src/styles/global.css` | Design system (brand tokens at the top) |
| `public/assets/` | Logo, favicon, portfolio and blog images (malware-checked from the old site) |

## Brand colours (sampled from the logo)
cyan `#4CBED8` · teal `#4CD5C5` · green `#3CE494` · blue `#085FCE` · navy `#1A2330`

## Before launch
- Verify the hero stats in `content.ts` (`30+ clients` is from the old About page).
- The contact form opens the visitor's email app (`mailto:`). Swap in a form backend (e.g. Formspree, Resend or an API route) when ready.
- Deploy: upload the **contents of `dist/`** (including the hidden `.htaccess`) to Hostinger public_html **after** removing the hacked WordPress install.
- Portfolio/blog PNGs are 1–2 MB each; convert to WebP/AVIF for speed.
- Accessibility: honours `prefers-reduced-motion` (disables 3D, smooth scroll and animations).
