import type { MetadataRoute } from "next";

import { siteConfig, navLinks } from "@/content/site";
import { projects } from "@/content/projects";
import { posts } from "@/content/posts";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = navLinks.map((l) => ({ url: `${siteConfig.url}${l.href === "/" ? "" : l.href}` }));
  const projectPages = projects.map((p) => ({ url: `${siteConfig.url}/projects/${p.slug}` }));
  const postPages = posts.map((p) => ({
    url: `${siteConfig.url}/blog/${p.slug}`,
    lastModified: p.date,
  }));
  return [...pages, ...projectPages, ...postPages];
}
