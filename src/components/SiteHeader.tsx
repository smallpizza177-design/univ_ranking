"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const LANG_LINKS = [
  { code: "KR", href: "/" },
  { code: "EN", href: "/en" },
  { code: "VI", href: "/vi" },
  { code: "ZH", href: "/zh" },
] as const;

export function SiteHeader() {
  const pathname = usePathname();

  const isStudyView =
    pathname === "/en" ||
    pathname.startsWith("/en/") ||
    pathname === "/vi" ||
    pathname.startsWith("/vi/") ||
    pathname === "/zh" ||
    pathname.startsWith("/zh/");

  const activeCode = pathname.startsWith("/en")
    ? "EN"
    : pathname.startsWith("/vi")
    ? "VI"
    : pathname.startsWith("/zh")
    ? "ZH"
    : "KR";

  return (
    <header className="sticky top-0 z-40 bg-[#FAF8F3]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href={isStudyView ? `/${activeCode.toLowerCase()}` : "/"}
          className="flex items-center gap-2.5 text-[#1F2421] transition-opacity hover:opacity-75"
        >
          <span className="h-2.5 w-2.5 rounded-full bg-[#2B4C7E]" aria-hidden="true" />
          <span className="text-[15px] font-bold tracking-tight">
            {isStudyView ? "Studying in Korea" : "univ-ranking"}
          </span>
        </Link>

        <nav
          aria-label="Language switcher"
          className="flex items-center gap-1 sm:gap-2"
        >
          {LANG_LINKS.map((item) => {
            const active = activeCode === item.code;
            return (
              <Link
                key={item.code}
                href={item.href}
                className={`rounded-full px-3 py-1 text-xs font-semibold tracking-wide transition-colors ${
                  active
                    ? "bg-[#2B4C7E] text-white"
                    : "text-[#636864] hover:bg-[#EEEAE0] hover:text-[#1F2421]"
                }`}
              >
                {item.code}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
