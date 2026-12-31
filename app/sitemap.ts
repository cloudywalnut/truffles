import type { MetadataRoute } from "next";
import { posts } from "@/content/blog";
import { projects } from "@/content/projects";
import { pages, siteUrl } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    ...pages.map((p) => p.href),
    ...projects.map((p) => `/work/${p.slug}`),
    ...posts.map((p) => `/blog/${p.slug}`),
  ];
  return paths.map((path) => ({ url: `${siteUrl}${path}` }));
}
