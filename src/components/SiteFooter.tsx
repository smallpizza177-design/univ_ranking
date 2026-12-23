"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { STUDY_DICTIONARIES, type StudyLang } from "@/data/study-korea-i18n";

export function SiteFooter() {
  const pathname = usePathname();
  const activeLang: StudyLang = pathname.startsWith("/vi")
    ? "vi"
    : pathname.startsWith("/zh")
    ? "zh"
    : "en";
  const dict = STUDY_DICTIONARIES[activeLang];

  return (
    <footer className="mt-24 border-t border-[#DFDAD0]">
      <div className="mx-auto max-w-[1200px] space-y-5 px-5 py-9 text-xs text-[#5C5D57] sm:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <span className="font-semibold text-[#181816]">{dict.siteTitle}</span>
          <div className="flex items-center gap-4">
            <Link href="/en" className="hover:text-[#181816]">
              EN
            </Link>
            <Link href="/vi" className="hover:text-[#181816]">
              VI
            </Link>
            <Link href="/zh" className="hover:text-[#181816]">
              ZH
            </Link>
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
