// Prefixes root-relative public paths with Vite's base, so the site works
// both at a domain root and under a sub-path (e.g. GitHub Pages project sites).
export const asset = (p: string) =>
  p.startsWith("/") && !p.startsWith("//") ? import.meta.env.BASE_URL + p.slice(1) : p;
