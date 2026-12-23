"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { STUDY_DICTIONARIES, type StudyLang } from "@/data/study-korea-i18n";

const LANG_LINKS: Array<{ code: StudyLang; label: string; href: string }> = [
  { code: "ko", label: "KO", href: "/ko" },
  { code: "en", label: "EN", href: "/en" },
  { code: "vi", label: "VI", href: "/vi" },
  { code: "zh", label: "ZH", href: "/zh" },
];

export function SiteHeader() {
  const pathname = usePathname();

  const activeLang: StudyLang = pathname.startsWith("/en")
    ? "en"
    : pathname.startsWith("/vi")
    ? "vi"
    : pathname.startsWith("/zh")
    ? "zh"
    : "ko";

  const dict = STUDY_DICTIONARIES[activeLang];
  const basePath = activeLang === "ko" ? "/" : `/${activeLang}`;

  return (
    <header className="sticky top-0 z-40 border-b border-[#DFDAD0] bg-[#F6F3EC]">
      <div className="mx-auto flex h-14 max-w-[1200px] items-center justify-between gap-4 px-5 sm:px-8">
        <Link
          href={basePath}
          className="shrink-0 text-sm font-semibold tracking-tight text-[#181816]"
        >
          Studying in Korea
        </Link>

        <nav
          aria-label="Section links"
          className="hidden items-center gap-6 text-xs text-[#5C5D57] md:flex"
        >
          <a href="#explore" className="transition-colors hover:text-[#181816]">
            {dict.nav.map}
          </a>
          <a href="#cost" className="transition-colors hover:text-[#181816]">
            {dict.nav.cost}
          </a>
          <a href="#directory" className="transition-colors hover:text-[#181816]">
            {dict.nav.directory}
          </a>
          <a href="#apply" className="transition-colors hover:text-[#181816]">
            {dict.nav.apply}
          </a>
        </nav>

        <nav aria-label="Language switcher" className="flex shrink-0 items-center gap-3 text-xs">
          {LANG_LINKS.map((item, idx) => {
            const active = activeLang === item.code;
            return (
              <span key={item.code} className="flex items-center gap-3">
                {idx > 0 && (
                  <span className="text-[#CFC9BC]" aria-hidden="true">
                    /
                  </span>
                )}
                <Link
                  href={item.href}
                  className={`pb-0.5 transition-colors ${
                    active
                      ? "border-b border-[#1F3A5F] font-semibold text-[#1F3A5F]"
                      : "text-[#5C5D57] hover:text-[#181816]"
                  }`}
                >
                  {item.label}
                </Link>
              </span>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
