"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { STUDY_DICTIONARIES, type StudyLang } from "@/data/study-korea-i18n";

export function SiteFooter() {
  const pathname = usePathname();
  const activeLang: StudyLang = pathname.startsWith("/en")
    ? "en"
    : pathname.startsWith("/vi")
    ? "vi"
    : pathname.startsWith("/zh")
    ? "zh"
    : "ko";
  const dict = STUDY_DICTIONARIES[activeLang];

  return (
    <footer className="mt-24 border-t border-[#DFDAD0]">
      <div className="mx-auto flex max-w-[1200px] flex-col justify-between gap-4 px-5 py-8 text-xs text-[#5C5D57] sm:flex-row sm:items-center sm:px-8">
        <p>{dict.footer.note}</p>
        <div className="flex items-center gap-4">
          <Link href="/ko" className="hover:text-[#181816]">
            KO
          </Link>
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
    </footer>
  );
}
