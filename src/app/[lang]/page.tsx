import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { INTERNATIONAL_UNIVERSITIES } from "@/data/international-universities";
import {
  STUDY_DICTIONARIES,
  STUDY_LANGS,
  isStudyLang,
} from "@/data/study-korea-i18n";
import { StudyKoreaEditorial } from "@/components/StudyKoreaEditorial";
import { getSiteUrl } from "@/lib/site";

interface PageProps {
  params: Promise<{ lang: string }>;
}

export const dynamicParams = false;

export async function generateStaticParams() {
  return STUDY_LANGS.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { lang } = await params;
  if (!isStudyLang(lang)) return {};

  const dict = STUDY_DICTIONARIES[lang];
  const siteUrl = getSiteUrl();

  return {
    title: dict.metaTitle,
    description: dict.metaDescription,
    alternates: {
      canonical: lang === "ko" ? `${siteUrl}/` : `${siteUrl}/${lang}`,
      languages: {
        ko: `${siteUrl}/ko`,
        en: `${siteUrl}/en`,
        vi: `${siteUrl}/vi`,
        "zh-CN": `${siteUrl}/zh`,
      },
    },
    openGraph: {
      title: dict.metaTitle,
      description: dict.metaDescription,
      url: `${siteUrl}/${lang}`,
      siteName: "Studying in Korea",
      type: "website",
    },
  };
}

export default async function StudyKoreaLangPage({ params }: PageProps) {
  const { lang } = await params;
  if (!isStudyLang(lang)) {
    notFound();
  }

  return (
    <StudyKoreaEditorial
      universities={INTERNATIONAL_UNIVERSITIES}
      lang={lang}
    />
  );
}
