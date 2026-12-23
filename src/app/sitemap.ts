import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/site";
import { STUDY_LANGS } from "@/data/study-korea-i18n";
import { UNIVERSITIES } from "@/lib/universities";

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
    ...STUDY_LANGS.map((lang) => ({
      url: `${baseUrl}/${lang}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.9,
    })),
  ];

  const universityRoutes: MetadataRoute.Sitemap = UNIVERSITIES.map((u) => ({
    url: `${baseUrl}/univ/${u.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...staticRoutes, ...universityRoutes];
}
