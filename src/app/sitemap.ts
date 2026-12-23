import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/site";
import { STUDY_LANGS } from "@/data/study-korea-i18n";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getSiteUrl();
  const now = new Date();

  return [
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
}
