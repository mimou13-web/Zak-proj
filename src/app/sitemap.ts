import type { MetadataRoute } from "next";
import importedPosts from "../data/live-blog-posts.json";
import { getChannelRegions } from "../data/channel-catalog";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://iptvprimego.com";
  const routes = [
    "",
    "/services",
    "/availability",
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
    "/refund",
  ];
  const articleRoutes = importedPosts.map((post) => `/blog/${post.slug}`);
  const channelRoutes = getChannelRegions().map(
    (region) => `/availability/${region.slug}`
  );
  const countryLandingSlugs = [
    "united-states",
    "canada",
    "united-kingdom",
    "france",
    "australia",
    "germany",
    "italy",
    "spain",
    "netherlands",
    "sweden",
    "denmark",
    "norway",
  ];
  const countryLandingRoutes = countryLandingSlugs.map(
    (slug) => `/best-iptv-for-${slug}`
  );

  return [...routes, ...channelRoutes, ...countryLandingRoutes, ...articleRoutes].map((route) => ({
    url: `${baseUrl}${route}`,
    changeFrequency: route === "" || route === "/blog" ? "weekly" : "monthly",
    priority:
      route === ""
        ? 1
        : route.startsWith("/best-iptv-for-")
          ? 0.8
          : route.startsWith("/availability/")
            ? 0.7
            : route.startsWith("/blog")
              ? 0.7
              : 0.8,
  }));
}
