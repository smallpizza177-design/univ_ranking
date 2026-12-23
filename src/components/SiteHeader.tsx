"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BarChart3 } from "lucide-react";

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
    <header
      className={`sticky top-0 z-40 border-b backdrop-blur-md transition-colors ${
        isStudyView
          ? "border-[#E5E0D5] bg-[#FAF8F3]/95 text-[#1F2421]"
          : "border-slate-200/80 bg-white/90 text-slate-900"
      }`}
    >
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:h-16 sm:px-6 lg:px-8">
        <Link
          href={isStudyView ? `/${activeCode.toLowerCase()}` : "/"}
          className="flex items-center gap-2 transition-opacity hover:opacity-85"
        >
          <span
            className={`flex h-8 w-8 items-center justify-center rounded-lg text-white ${
              isStudyView ? "bg-[#2B4C7E]" : "bg-slate-900"
            }`}
          >
            <BarChart3 className="h-4 w-4" />
          </span>
          <span className="text-[15px] font-bold tracking-tight">
            {isStudyView ? "Studying in Korea" : "univ-ranking"}
          </span>
        </Link>

        <nav
          aria-label="Language switcher"
          className={`inline-flex items-center rounded-lg border p-0.5 text-xs font-semibold ${
            isStudyView
              ? "border-[#E5E0D5] bg-[#F3EFE6]"
              : "border-slate-200 bg-slate-50"
          }`}
        >
          {LANG_LINKS.map((item, idx) => {
            const active = activeCode === item.code;
            return (
              <div key={item.code} className="flex items-center">
                {idx > 0 && (
                  <span
                    className={`h-3 w-px ${
                      isStudyView ? "bg-[#DDD6C7]" : "bg-slate-200"
                    }`}
                    aria-hidden="true"
                  />
                )}
                <Link
                  href={item.href}
                  className={`rounded-md px-2.5 py-1 transition-colors ${
                    active
                      ? isStudyView
                        ? "bg-[#2B4C7E] text-white"
                        : "bg-slate-900 text-white"
                      : isStudyView
                      ? "text-[#4A504C] hover:text-[#1F2421]"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  {item.code}
                </Link>
              </div>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
