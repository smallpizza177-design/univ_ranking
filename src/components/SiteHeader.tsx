"use client";

import { useEffect, useRef, useState } from "react";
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

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const activeLang = detectLangFromPath(pathname);
  const dict = STUDY_DICTIONARIES[activeLang];
  const activeOption =
    LANGUAGE_OPTIONS.find((opt) => opt.code === activeLang) ??
    LANGUAGE_OPTIONS[0];

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;

    const handleClickOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-[#DFDAD0] bg-[#F6F3EC]">
      <div className="mx-auto flex h-14 max-w-[1200px] items-center justify-between gap-3 px-4 sm:px-8">
        <Link
          href={`/${activeLang}`}
          className="min-w-0 truncate text-sm font-semibold tracking-tight text-[#181816]"
        >
          {dict.siteTitle}
        </Link>

        <nav
          aria-label="Section links"
          className="hidden shrink-0 items-center gap-6 text-xs text-[#5C5D57] md:flex"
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

        <div ref={dropdownRef} className="relative shrink-0">
          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-expanded={open}
            aria-haspopup="menu"
            aria-label="Select language"
            className="inline-flex items-center gap-1.5 border-b border-[#1F3A5F] pb-0.5 text-xs font-semibold text-[#181816] transition-opacity hover:opacity-75"
          >
            <span>{activeOption.shortLabel}</span>
            <span className="text-[10px] leading-none text-[#5C5D57]" aria-hidden="true">
              {open ? "▴" : "▾"}
            </span>
          </button>

          {open && (
            <ul
              role="menu"
              aria-label="Languages"
              className="absolute right-0 mt-2.5 w-44 border border-[#DFDAD0] bg-[#FAF8F3] py-1 shadow-sm"
            >
              {LANGUAGE_OPTIONS.map((opt) => {
                const isActive = opt.code === activeLang;
                return (
                  <li key={opt.code} role="none">
                    <Link
                      href={`/${opt.code}`}
                      role="menuitem"
                      onClick={() => setOpen(false)}
                      className={`flex items-center justify-between px-3.5 py-2 text-xs transition-colors hover:bg-[#EFEBE2] ${
                        isActive
                          ? "font-semibold text-[#1F3A5F]"
                          : "text-[#181816]"
                      }`}
                    >
                      <span className="min-w-0 truncate">{opt.nativeLabel}</span>
                      <span className="ml-2 shrink-0 text-[11px] text-[#5C5D57] tabular-nums">
                        {opt.currency}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>
    </header>
  );
}
