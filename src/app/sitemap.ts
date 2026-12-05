import type { MetadataRoute } from "next";
import importedPosts from "../data/live-blog-posts.json";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://iptvprimego.com";
  const routes = [
    "",
    "/services",
    "/pricing",
    "/testimonials",
    "/contact",
    "/reseller",
    "/blog",
    "/blog/category/comparison",
    "/blog/category/security",
    "/blog/category/sport",
    "/blog/category/tutorial",
    "/blog/articles/comparison",
    "/blog/articles/security",
    "/blog/articles/sport",
    "/blog/articles/technology",
    "/blog/articles/tutorial",
    "/privacy-policy",
    "/terms-of-use",
    "/dmca",
    "/refound",
  ];
  const articleRoutes = importedPosts.map((post) => `/blog/${post.slug}`);

  return [...routes, ...articleRoutes].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date("2026-12-02"),
    changeFrequency: route === "" || route === "/blog" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route.startsWith("/blog") ? 0.7 : 0.8,
  }));
}
