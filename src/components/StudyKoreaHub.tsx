"use client";

import React, { useMemo, useState } from "react";
import { ArrowUpRight, RotateCcw, Search } from "lucide-react";
import {
  PUBLIC_DATA_SOURCE,
  type InternationalUniversityRecord,
} from "@/data/international-universities";
import {
  STUDY_DICTIONARIES,
  type EstablishmentType,
  type StudyLang,
  type StudyRegion,
} from "@/data/study-korea-i18n";
import { KoreaUniversityMap } from "@/components/KoreaUniversityMap";
import { CostCalculator } from "@/components/CostCalculator";

interface StudyKoreaHubProps {
  universities: InternationalUniversityRecord[];
  lang: StudyLang;
}

export function StudyKoreaHub({ universities, lang }: StudyKoreaHubProps) {
  const dict = STUDY_DICTIONARIES[lang];
  const [regionFilter, setRegionFilter] = useState<StudyRegion | "all">("all");
  const [typeFilter, setTypeFilter] = useState<EstablishmentType | "all">("all");
  const [searchQuery, setSearchQuery] = useState("");

  const [selectedSlug, setSelectedSlug] = useState<string | null>(
    universities[0]?.slug ?? null
  );
  const [annualTuition, setAnnualTuition] = useState<number>(
    universities[0]?.annualTuitionKRW ?? 6000000
  );
  const [monthlyHousing, setMonthlyHousing] = useState<number>(350000);
  const [monthlyLiving, setMonthlyLiving] = useState<number>(500000);
  const [months, setMonths] = useState<number>(12);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return universities.filter((u) => {
      if (regionFilter !== "all" && u.region !== regionFilter) return false;
      if (typeFilter !== "all" && u.establishment !== typeFilter) return false;
      if (q) {
        const hay = `${u.nameEn} ${u.nameKo} ${u.cityKo}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [universities, regionFilter, typeFilter, searchQuery]);

  const selectedUni = useMemo(
    () => universities.find((u) => u.slug === selectedSlug) ?? null,
    [universities, selectedSlug]
  );

  const handleSelectUniversity = (uni: InternationalUniversityRecord) => {
    setSelectedSlug(uni.slug);
    setAnnualTuition(uni.annualTuitionKRW);
  };

  const resetFilters = () => {
    setRegionFilter("all");
    setTypeFilter("all");
    setSearchQuery("");
  };

  const hasFilter =
    regionFilter !== "all" || typeFilter !== "all" || searchQuery.trim() !== "";

  const regionLabel = (region: StudyRegion) => {
    if (region === "seoul") return dict.filters.seoul;
    if (region === "metro") return dict.filters.metro;
    return dict.filters.regional;
  };

  return (
    <div className="space-y-10">
      {/* Editorial Hero & Pill Filters */}
      <section className="space-y-6 pt-2">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <h1 className="text-4xl font-bold tracking-tight text-[#1F2421] sm:text-5xl">
            {dict.heroTitle}
          </h1>
          <span className="text-sm font-semibold text-[#2B4C7E] tabular-nums">
            {dict.filters.showingCount(filtered.length)}
          </span>
        </div>

        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            {(["all", "seoul", "metro", "regional"] as const).map((r) => {
              const active = regionFilter === r;
              return (
                <button
                  key={r}
                  type="button"
                  onClick={() => setRegionFilter(r)}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                    active
                      ? "bg-[#2B4C7E] text-white"
                      : "bg-[#FFFFFF] text-[#525854] hover:bg-[#EEEAE0] hover:text-[#1F2421]"
                  }`}
                >
                  {r === "all" ? dict.filters.all : dict.filters[r]}
                </button>
              );
            })}

            <span className="mx-1 hidden h-4 w-px bg-[#DDD6C7] sm:inline-block" />

            {(["public", "private"] as const).map((t) => {
              const active = typeFilter === t;
              return (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTypeFilter(active ? "all" : t)}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                    active
                      ? t === "public"
                        ? "bg-[#3D7A74] text-white"
                        : "bg-[#1F2421] text-white"
                      : "bg-[#FFFFFF] text-[#525854] hover:bg-[#EEEAE0] hover:text-[#1F2421]"
                  }`}
                >
                  {dict.filters[t]}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <div className="relative flex-1 lg:w-64">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#757975]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={dict.filters.searchPlaceholder}
                className="w-full rounded-full bg-white py-2 pl-9 pr-4 text-xs text-[#1F2421] outline-none ring-1 ring-inset ring-transparent placeholder:text-[#8E8A80] focus:ring-[#2B4C7E]"
              />
            </div>
            {hasFilter && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-2 text-xs font-medium text-[#525854] hover:bg-[#EEEAE0]"
              >
                <RotateCcw className="h-3 w-3" />
                {dict.filters.reset}
              </button>
            )}
          </div>
        </div>
      </section>

      {/* 2-Column Bento Workspace: Map (Left) + Selected Summary & Calculator (Right) */}
      <section className="grid grid-cols-1 gap-5 lg:grid-cols-[1.05fr_1fr] lg:items-start">
        <KoreaUniversityMap
          universities={filtered}
          selectedSlug={selectedSlug}
          activeRegion={regionFilter}
          onSelect={handleSelectUniversity}
          dict={dict}
        />

        <div className="space-y-5">
          {selectedUni && (
            <div className="panel flex flex-col justify-between gap-4 p-6 sm:flex-row sm:items-end sm:p-7">
              <div className="min-w-0 space-y-1.5">
                <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold">
                  <span
                    className={
                      selectedUni.establishment === "public"
                        ? "text-[#3D7A74]"
                        : "text-[#2B4C7E]"
                    }
                  >
                    {selectedUni.establishment === "public"
                      ? dict.filters.public
                      : dict.filters.private}
                  </span>
                  <span className="text-[#C9C1B0]">·</span>
                  <span className="text-[#757975]">
                    {regionLabel(selectedUni.region)}
                  </span>
                  <span className="text-[#C9C1B0]">·</span>
                  <span className="text-[#757975] tabular-nums">
                    #{selectedUni.rank}
                  </span>
                </div>

                <h2 className="truncate text-2xl font-bold tracking-tight text-[#1F2421]">
                  {selectedUni.nameEn}
                </h2>
                <p className="text-xs text-[#757975]">
                  {selectedUni.nameKo} · {selectedUni.cityKo}
                </p>
              </div>

              <div className="flex shrink-0 flex-row items-center justify-between gap-4 sm:flex-col sm:items-end sm:gap-2">
                <div className="sm:text-right">
                  <span className="block text-[10px] font-semibold uppercase tracking-wide text-[#757975]">
                    {dict.map.avgTuition}
                  </span>
                  <span className="text-xl font-bold text-[#1F2421] tabular-nums">
                    ₩{selectedUni.annualTuitionKRW.toLocaleString("en-US")}
                  </span>
                </div>
                <a
                  href={selectedUni.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-full bg-[#2B4C7E] px-4 py-1.5 text-xs font-semibold text-white transition-opacity hover:opacity-90"
                >
                  {dict.directory.officialSite}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          )}

          <CostCalculator
            universities={universities}
            selectedSlug={selectedSlug}
            onSelectUniversity={setSelectedSlug}
            annualTuition={annualTuition}
            setAnnualTuition={setAnnualTuition}
            monthlyHousing={monthlyHousing}
            setMonthlyHousing={setMonthlyHousing}
            monthlyLiving={monthlyLiving}
            setMonthlyLiving={setMonthlyLiving}
            months={months}
            setMonths={setMonths}
            dict={dict}
          />
        </div>
      </section>

      {/* Spacious Editorial Card Grid Directory */}
      <section className="space-y-5">
        <div className="flex items-end justify-between">
          <h2 className="text-2xl font-bold tracking-tight text-[#1F2421]">
            {dict.directory.title}
          </h2>
          <span className="text-xs text-[#757975] tabular-nums">
            {filtered.length}
          </span>
        </div>

        {filtered.length === 0 ? (
          <div className="panel py-14 text-center text-sm text-[#757975]">
            {dict.directory.emptyResult}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
            {filtered.map((u) => {
              const isSelected = selectedSlug === u.slug;
              return (
                <article
                  key={u.slug}
                  onClick={() => handleSelectUniversity(u)}
                  className={`panel flex cursor-pointer flex-col justify-between gap-5 p-6 transition-all ${
                    isSelected
                      ? "ring-2 ring-[#2B4C7E]"
                      : "hover:bg-[#FFFDFB] hover:ring-1 hover:ring-[#DCD6C8]"
                  }`}
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2 text-[11px] font-semibold">
                      <span
                        className={
                          u.establishment === "public"
                            ? "text-[#3D7A74]"
                            : "text-[#2B4C7E]"
                        }
                      >
                        {u.establishment === "public"
                          ? dict.filters.public
                          : dict.filters.private}
                      </span>
                      <span className="text-[#757975]">
                        {regionLabel(u.region)}
                      </span>
                    </div>

                    <div>
                      <h3 className="text-lg font-bold leading-snug tracking-tight text-[#1F2421]">
                        {u.nameEn}
                      </h3>
                      <p className="mt-0.5 text-xs text-[#757975]">
                        {u.nameKo} · {u.cityKo}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-end justify-between gap-3 border-t border-[#1F2421]/6 pt-4">
                    <div>
                      <span className="block text-[10px] font-medium text-[#757975]">
                        {dict.directory.colTuition}
                      </span>
                      <span className="text-lg font-bold text-[#1F2421] tabular-nums">
                        ₩{u.annualTuitionKRW.toLocaleString("en-US")}
                      </span>
                    </div>

                    <a
                      href={u.websiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1 rounded-full bg-[#FAF8F3] px-3 py-1.5 text-xs font-semibold text-[#2B4C7E] transition-colors hover:bg-[#EEEAE0]"
                    >
                      {dict.directory.officialSite}
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* Public Data Attribution */}
      <footer className="flex flex-wrap items-center justify-between gap-2 pt-2 text-[11px] text-[#757975]">
        <span>
          {PUBLIC_DATA_SOURCE.agency} · {PUBLIC_DATA_SOURCE.license} ·{" "}
          {PUBLIC_DATA_SOURCE.referenceYear ?? "TBD"}
        </span>
        <a
          href={PUBLIC_DATA_SOURCE.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-0.5 font-medium text-[#2B4C7E] hover:underline"
        >
          {PUBLIC_DATA_SOURCE.url}
          <ArrowUpRight className="h-2.5 w-2.5" />
        </a>
      </footer>
    </div>
  );
}
