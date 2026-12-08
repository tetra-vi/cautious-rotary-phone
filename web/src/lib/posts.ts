import meta from "../posts/meta.json";

export type PostMeta = {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  cover: string;
  readMinutes: number;
  author: string;
  category: string;
};

import { asset } from "./asset";

export const posts: PostMeta[] = meta.map((p) => ({ ...p, cover: asset(p.cover) }));
export const getPost = (slug?: string) => posts.find((p) => p.slug === slug);

// Markdown bodies are code-split: each article loads only when opened.
const bodies = import.meta.glob("../posts/*.md", { query: "?raw", import: "default" }) as Record<
  string,
  () => Promise<string>
>;
export const loadPostBody = (slug: string) => bodies[`../posts/${slug}.md`]?.() ?? Promise.resolve("");

export const categories = [...new Set(meta.map((p) => p.category))];

export const formatDate = (iso: string) =>
  new Date(iso + "T00:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

export const slugify = (s: string) =>
  s.toLowerCase().replace(/[^\w\s-]/g, "").trim().replace(/\s+/g, "-").slice(0, 60);
