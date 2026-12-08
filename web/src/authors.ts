import { asset } from "./lib/asset";
// Authors as credited in the original tetravi.com posts.
export type Author = {
  id: string;
  name: string;
  role: string;
  avatar: string;
  bio: string;
};

export const authors: Record<string, Author> = {
  thajeevan: {
    id: "thajeevan",
    name: "Thajeevan",
    role: "Software Engineer",
    avatar: asset("/assets/authors/thajeevan.png"),
    bio: "Turning complex challenges into elegant software solutions, one line of code at a time.",
  },
  padmappiriyan: {
    id: "padmappiriyan",
    name: "Padmappiriyan",
    role: "Software Engineer",
    avatar: asset("/assets/authors/padmappiriyan.png"),
    bio: "Building the future through code, creativity and continuous learning.",
  },
  mithushan: {
    id: "mithushan",
    name: "Mithushan Sriskandarajah",
    role: "Co-Founder",
    avatar: asset("/assets/authors/mithushan.png"),
    bio: "Co-Founder of Tetra VI.",
  },
  mirojan: {
    id: "mirojan",
    name: "Mirojan Kodeeswaran",
    role: "Contributor",
    avatar: asset("/assets/authors/mirojan.png"),
    bio: "Contributor at Tetra VI.",
  },
};

export const getAuthor = (id?: string) => (id && authors[id]) || undefined;
