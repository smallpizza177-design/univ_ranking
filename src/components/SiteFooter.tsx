"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LANGUAGE_OPTIONS,
  STUDY_DICTIONARIES,
  type StudyLang,
} from "@/data/study-korea-i18n";

function detectLangFromPath(pathname: string): StudyLang {
  const seg = pathname.split("/").filter(Boolean)[0];
  if (
    seg === "vi" ||
    seg === "zh" ||
    seg === "uz" ||
    seg === "mn" ||
    seg === "ne" ||
    seg === "ja" ||
    seg === "en"
  ) {
    return seg;
  }
  return "en";
}

export function SiteFooter() {
  const pathname = usePathname();
  const activeLang = detectLangFromPath(pathname);
  const dict = STUDY_DICTIONARIES[activeLang];

  return (
    <footer className="mt-24 border-t border-[#DFDAD0]">
      <div className="mx-auto max-w-[1200px] space-y-5 px-4 py-9 text-xs text-[#5C5D57] sm:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <span className="min-w-0 truncate font-semibold text-[#181816]">
            {dict.siteTitle}
          </span>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            {LANGUAGE_OPTIONS.map((opt) => (
              <Link
                key={opt.code}
                href={`/${opt.code}`}
                className={
                  opt.code === activeLang
                    ? "font-semibold text-[#1F3A5F]"
                    : "hover:text-[#181816]"
                }
              >
                {opt.shortLabel}
              </Link>
            ))}
            <Link href="/sitemap.xml" className="hover:text-[#181816]">
              sitemap.xml
            </Link>
          </div>
        </div>

        <p className="max-w-3xl border-t border-[#DFDAD0] pt-4 text-[11px] leading-relaxed text-[#5C5D57]">
          {dict.footer.disclaimer}
        </p>
      </div>
    </footer>
  );
}
