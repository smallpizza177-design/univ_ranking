import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/site";
import { POPULAR_COMPARE_PAIRS, UNIVERSITIES } from "@/lib/universities";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getSiteUrl();
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1,
    },
  ];

  const universityRoutes: MetadataRoute.Sitemap = UNIVERSITIES.map((u) => ({
    url: `${baseUrl}/univ/${u.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const compareRoutes: MetadataRoute.Sitemap = POPULAR_COMPARE_PAIRS.map((p) => ({
    url: `${baseUrl}/compare/${p.pairSlug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...staticRoutes, ...universityRoutes, ...compareRoutes];
}
