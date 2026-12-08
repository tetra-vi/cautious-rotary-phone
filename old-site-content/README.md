# Tetra VI — Old Website Content Archive

Captured **2026-12-08** from https://tetravi.com/ (WordPress + Elementor, "U-Design" theme, hosted on Hostinger).
Text only. No scripts, executables, images or theme files were copied. Every page went through a static code scan before its text was taken.

---

## ⚠️ SECURITY FINDING: the live site is compromised

**Verdict:** the real content is clean, but the WordPress install has been hacked. It shows the **"Japanese keyword hack"**, a common SEO-spam infection.

| Evidence | Detail |
|---|---|
| Spam pages | `https://tetravi.com/items/A8152448170/` (and about 2,500 more) serve fake Japanese shop listings, e.g. 「メゾンミハラヤスヒロ Tシャツ」, with the title "… - tetravi.com". They load scripts from `komeri.com` and images from `static.mercdn.net` (Mercari) and have shop/cart forms. These are scraped fake-store pages, likely used for counterfeit or scam sales. |
| Hijacked sitemaps | **Both** `/sitemap.xml` and `/wp-sitemap.xml` list **2,505 `/items/` spam URLs and none of the real pages**. They are regenerated daily (`lastmod 2026-12-07`). |
| Not part of WordPress | `/items/` is not a registered post type in the WP REST API. Random IDs return 404, so the spam comes from injected PHP (a backdoor plugin/mu-plugin, a modified theme file, `.htaccess` or `index.php`) that serves a fixed list. |
| Bot handling | Requests using a Googlebot user agent got **403** on the homepage. This may be a Hostinger bot filter, or it may be cloaking. Check Google Search Console to see what Google sees. |

**Scan of the legitimate pages (13 pages, 7 posts, 9 portfolio items):** no `eval`/`atob`/obfuscated JS, no injected iframes, no meta-refresh or JS redirects, no hidden spam links, no crypto-miners, no spam keywords. External hosts were only Google Tag Manager (`GT-WBT9JNFM`), LinkedIn, Facebook, Instagram, WhatsApp (`wa.me`), and the theme vendor credit (`d-themes.com`). The content in this folder is safe to reuse.

### Recommended actions (before or alongside the rebuild)
1. **Don't migrate the WordPress database, files or plugins** to the new site. Rebuild from this text archive only.
2. Rotate **all** credentials: Hostinger hPanel, WP admin users (delete unknown admins), FTP/SFTP, database password, and the WP salts in `wp-config.php`.
3. In hPanel, run the malware scanner. Look for recently modified PHP in `wp-content/mu-plugins`, `plugins`, `themes/u-design`, `uploads/` (PHP should never be in uploads), plus root `.htaccess` and `index.php`.
4. **Google Search Console:** check *Security issues* and *Manual actions*, use *Removals* for the `/items/` prefix, and submit the new clean sitemap after launch. Make the new site return **410 Gone** for `/items/*`.
5. Old plugins in use worth noting: Essential Grid, WPForms Lite, WP Job Openings, Google Site Kit, U-Design Core, Alpus Flexbox, Elementor 4.4.2.

---

## Content index

### Pages (`pages/`)
| File | Original URL | Rebuild note |
|---|---|---|
| [home.md](pages/home.md) | / | Hero, services grid, testimonials, clients, portfolio teaser |
| [about-us.md](pages/about-us.md) | /about-us/ | Company story |
| [services.md](pages/services.md) | /services/ | Overview |
| [ai-machine-learning.md](pages/ai-machine-learning.md) | /ai-machine-learning/ | **Priority 1: becomes core of new site** |
| [data-analytics-business-intelligence.md](pages/data-analytics-business-intelligence.md) | /data-analytics-business-intelligence/ | Priority 2: AI-adjacent |
| [ui-ux-design.md](pages/ui-ux-design.md) | /ui-ux-design/ | Secondary |
| [seo-digital-marketing.md](pages/seo-digital-marketing.md) | /seo-digital-marketing/ | Secondary (could become "AI-powered marketing") |
| [mobile-application-development.md](pages/mobile-application-development.md) | /mobile-application-development/ | Last priority |
| [web-development.md](pages/web-development.md) | /web-development/ | Last priority |
| [demo.md](pages/demo.md) | /demo/ | "Pick your price" website packages |
| [job-openings.md](pages/job-openings.md) | /job-openings/ | Career (no open jobs listed) |
| [contact-us.md](pages/contact-us.md) | /contact-us/ | +94 70 519 9179 · hello@tetravi.com |
| [blog.md](pages/blog.md) | /blog/ | Listing page only |

Skipped as theme leftovers: `sample-page`, `elements`, `social-share`, and 8 placeholder "team members" (John Doe, Rose Doe…).

### Blog posts (`blog/`). Already AI-focused; keep them all.
- 2026-06-18 Prompt Smarter, Spend Fewer Tokens: The AI Coding Tool Cheat Sheet
- 2026-06-18 Token-Saving Workflow for Developers
- 2026-06-16 Beyond Chatbots: Why Agentic AI Is the Future of Automation
- 2026-06-16 Beyond Coding Alone: How AI Is Changing Software Development
- 2025-03-07 Google Colab Just Got Supercharged
- 2025-03-06 Exploring Kaggle
- 2023-08-11 ML + Smart Collars for Predictive Pet Health

### Portfolio (`portfolio/`)
Mankatha Pvt Ltd · Royal Xpose · Nithiya's Active Queens · Delft Village Stay · PT HVAC Solutions · Nature Wins · Ezy Sim · WedsBook · Ignite Sports Club

### Footer / brand
- Tagline: *"Innovating today, transforming tomorrow."*
- Footer blurb: "Empowering businesses with innovative solutions, Tetra combines creativity and technology to drive growth and success. Let's redefine your digital potential together."
- Socials: LinkedIn, Facebook, Instagram, WhatsApp

---

## Assets (`assets/`): 64 images, about 31 MB

All files were downloaded at original full size. Each one passed a file-signature check, a scan for code hidden inside the image, and a check for data appended after the image ends. SVGs were also checked for scripts, event handlers, external links and foreign objects. **0 threats found.** Two large PNGs (`AI-PROMT*.png`) briefly flagged on a 3-byte pattern, but it fell inside compressed pixel data: a false positive.

| Folder | Contents |
|---|---|
| `brand/` | `tetra-logo.gif`: header logo, **white on transparent, only 278×78, low quality**. `tetravi-icon.svg`: the "T" mark, the only vector version. `tetra-hero-animated.gif`: homepage animation, 5.8 MB. `quote-mark.png` |
| `clients/` | 11 client logos from the "Meet Our Clients" strip (e.g. `client-logo-01` = Ezy Sim) |
| `portfolio/` | One cover image per portfolio project, named by slug |
| `blog/<post>/` | Cover image and inline images for each of the 7 posts |
| `illustrations/` | Storyset-style SVG illustrations, one per service/page (free-license art, okay to replace) |
| `backgrounds/` | Banner photos used on About and the service pages |

**For the rebuild:** ask the designer for the **original vector logo** (SVG/AI) in colour and white. The GIF is not good enough for a modern AI-brand site. The two `banner-mask-*.svg` shapes referenced by the theme returned 404 and are theme decoration, so they weren't needed.

### Content quirks to fix in the rebuild
- Home testimonials include a **lorem-ipsum placeholder** ("Henry Harry").
- Typos: "GET IN Tuch", "view More", "forPredictive".
- The UI/UX card description is copy-pasted from Web Development.
