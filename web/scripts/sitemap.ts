// Generates public/sitemap.xml + robots.txt from the site's own data.
// Run automatically before every build (see "prebuild" in package.json).
import { writeFileSync } from "node:fs";
import { services } from "../src/services.ts";
import posts from "../src/posts/meta.json" with { type: "json" };

const SITE = "https://tetravi.com";
const today = new Date().toISOString().slice(0, 10);
const urls = [
  { loc: "/", priority: "1.0", lastmod: today },
  { loc: "/services", priority: "0.9", lastmod: today },
  ...services.map((s) => ({ loc: `/services/${s.slug}`, priority: s.group === "ai" ? "0.9" : "0.7", lastmod: today })),
  { loc: "/insights", priority: "0.8", lastmod: today },
  ...posts.map((p) => ({ loc: `/insights/${p.slug}`, priority: "0.6", lastmod: p.date })),
];
const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${SITE}${u.loc}</loc><lastmod>${u.lastmod}</lastmod><priority>${u.priority}</priority></url>`).join("\n")}
</urlset>
`;
writeFileSync(new URL("../public/sitemap.xml", import.meta.url), xml);
const NL = String.fromCharCode(10);
const robots = ["User-agent: *", "Allow: /", "", "Sitemap: " + SITE + "/sitemap.xml", ""].join(NL);
writeFileSync(new URL("../public/robots.txt", import.meta.url), robots);
console.log(`sitemap.xml: ${urls.length} URLs`);
