"use client";

import React, { useMemo, useState } from "react";
import { ExternalLink, RotateCcw, Search } from "lucide-react";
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
  const [monthlyHousing, setMonthlyHousing] = useState<number>(500000);
  const [monthlyLiving, setMonthlyLiving] = useState<number>(600000);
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
    <div className="hanji-page -mx-4 -my-8 min-h-[calc(100vh-4rem)] px-4 py-8 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-6">
        {/* Hero & Summary Filters */}
        <section className="space-y-4 border-b border-[#E5E0D5] pb-5">
          <div className="flex flex-col justify-between gap-2 md:flex-row md:items-end">
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-[#1F2421] sm:text-3xl">
                {dict.heroTitle}
              </h1>
              <p className="mt-1 max-w-2xl text-sm text-[#4F5551]">
                {dict.heroSubtitle}
              </p>
            </div>
            <span className="text-xs font-semibold text-[#2B4C7E] tabular-nums">
              {dict.filters.showingCount(filtered.length)}
            </span>
          </div>

          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap items-center gap-1.5">
              {(["all", "seoul", "metro", "regional"] as const).map((r) => {
                const active = regionFilter === r;
                const label =
                  r === "all"
                    ? `${dict.filters.regionLabel}: ${dict.filters.all}`
                    : dict.filters[r];
                return (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setRegionFilter(r)}
                    className={`rounded-md border px-3 py-1.5 text-xs font-semibold transition-colors ${
                      active
                        ? "border-[#2B4C7E] bg-[#2B4C7E] text-white"
                        : "border-[#E5E0D5] bg-[#FFFDF9] text-[#3C423E] hover:border-[#CFC7B6]"
                    }`}
                  >
                    {label}
                  </button>
                );
              })}

              <span className="mx-1 hidden h-4 w-px bg-[#DDD6C7] sm:inline-block" />

              {(["all", "public", "private"] as const).map((t) => {
                const active = typeFilter === t;
                const label =
                  t === "all"
                    ? `${dict.filters.typeLabel}: ${dict.filters.all}`
                    : dict.filters[t];
                return (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setTypeFilter(t)}
                    className={`rounded-md border px-3 py-1.5 text-xs font-semibold transition-colors ${
                      active
                        ? t === "public"
                          ? "border-[#3D7A74] bg-[#3D7A74] text-white"
                          : "border-[#1F2421] bg-[#1F2421] text-white"
                        : "border-[#E5E0D5] bg-[#FFFDF9] text-[#3C423E] hover:border-[#CFC7B6]"
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2">
              <div className="relative flex-1 lg:w-64">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#767268]" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={dict.filters.searchPlaceholder}
                  className="w-full rounded-md border border-[#DCD6C8] bg-[#FFFDF9] py-1.5 pl-8 pr-3 text-xs text-[#1F2421] outline-none placeholder:text-[#8E8A80] focus:border-[#2B4C7E]"
                />
              </div>
              {hasFilter && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex items-center gap-1 rounded-md border border-[#E5E0D5] bg-[#FFFDF9] px-2.5 py-1.5 text-xs font-medium text-[#4F5551] hover:bg-[#F3EFE6]"
                >
                  <RotateCcw className="h-3 w-3" />
                  {dict.filters.reset}
                </button>
              )}
            </div>
          </div>

          <p className="rounded-lg border border-[#E5E0D5] bg-[#F3EFE6] px-3.5 py-2 text-[11px] leading-relaxed text-[#5B605C]">
            {dict.dataNotice}
          </p>
        </section>

        {/* Map & Cost Calculator Grid */}
        <section className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          <KoreaUniversityMap
            universities={filtered}
            selectedSlug={selectedSlug}
            onSelect={handleSelectUniversity}
            dict={dict}
          />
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
        </section>

        {/* University Directory Table */}
        <section className="hanji-card overflow-hidden">
          <div className="border-b border-[#E5E0D5] px-5 py-4">
            <h2 className="text-base font-bold text-[#1F2421]">
              {dict.directory.title}
            </h2>
            <p className="mt-0.5 text-xs text-[#5B605C]">
              {dict.directory.subtitle}
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[820px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[#E5E0D5] bg-[#F6F2EA] text-xs font-semibold text-[#4A504C]">
                  <th className="px-4 py-3">{dict.directory.colUniversity}</th>
                  <th className="px-3 py-3">{dict.directory.colRegion}</th>
                  <th className="px-3 py-3">{dict.directory.colType}</th>
                  <th className="px-3 py-3 text-right">
                    {dict.directory.colTuition}
                  </th>
                  <th className="px-3 py-3 text-center">
                    {dict.directory.colIntlStudents}
                  </th>
                  <th className="px-3 py-3 text-center">
                    {dict.directory.colDormitory}
                  </th>
                  <th className="px-4 py-3 text-right">
                    {dict.directory.colLinks}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#ECE7DC]">
                {filtered.map((u) => {
                  const isSelected = selectedSlug === u.slug;
                  return (
                    <tr
                      key={u.slug}
                      className={`transition-colors hover:bg-[#F8F5EE] ${
                        isSelected ? "bg-[#F3EFE6]" : ""
                      }`}
                    >
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <span
                            className={`h-2 w-2 shrink-0 rounded-full ${
                              isSelected
                                ? "bg-[#B84A39]"
                                : u.establishment === "public"
                                ? "bg-[#3D7A74]"
                                : "bg-[#2B4C7E]"
                            }`}
                          />
                          <div>
                            <span className="block font-semibold text-[#1F2421]">
                              {u.nameEn}
                            </span>
                            <span className="block text-[11px] text-[#6B706C]">
                              {u.nameKo} · {u.cityKo}
                            </span>
                          </div>
                        </div>
                      </td>
                      <td className="px-3 py-3 text-xs text-[#4A504C]">
                        {regionLabel(u.region)}
                      </td>
                      <td className="px-3 py-3">
                        <span
                          className={`inline-flex rounded border px-2 py-0.5 text-[11px] font-medium ${
                            u.establishment === "public"
                              ? "border-[#BCD6D2] bg-[#EDF5F4] text-[#2B5B56]"
                              : "border-[#C7D3E6] bg-[#EEF2F8] text-[#2B4C7E]"
                          }`}
                        >
                          {u.establishment === "public"
                            ? dict.filters.public
                            : dict.filters.private}
                        </span>
                      </td>
                      <td className="px-3 py-3 text-right font-semibold text-[#1F2421] tabular-nums">
                        ₩{u.annualTuitionKRW.toLocaleString("en-US")}
                        <span className="ml-1 block text-[10px] font-normal text-[#6B706C]">
                          {dict.directory.perYearShort}
                        </span>
                      </td>
                      <td className="px-3 py-3 text-center text-xs text-[#8E8A80]">
                        {u.internationalStudents !== null
                          ? u.internationalStudents.toLocaleString("en-US")
                          : dict.directory.pendingData}
                      </td>
                      <td className="px-3 py-3 text-center text-xs text-[#8E8A80]">
                        {u.dormitoryInfo ?? dict.directory.pendingData}
                      </td>
                      <td className="px-4 py-3 text-right">
                        <div className="inline-flex flex-wrap items-center justify-end gap-1.5">
                          <button
                            type="button"
                            onClick={() => handleSelectUniversity(u)}
                            className={`rounded border px-2 py-1 text-[11px] font-semibold transition-colors ${
                              isSelected
                                ? "border-[#B84A39] bg-[#B84A39] text-white"
                                : "border-[#DCD6C8] bg-white text-[#1F2421] hover:border-[#2B4C7E]"
                            }`}
                          >
                            {isSelected
                              ? dict.directory.selectedBadge
                              : dict.directory.selectForCalc}
                          </button>
                          <a
                            href={u.websiteUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-0.5 rounded border border-[#DCD6C8] bg-white px-2 py-1 text-[11px] font-medium text-[#2B4C7E] hover:bg-[#F3EFE6]"
                          >
                            {dict.directory.officialSite}
                            <ExternalLink className="h-2.5 w-2.5" />
                          </a>
                          <a
                            href={u.admissionsUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-0.5 rounded border border-[#DCD6C8] bg-white px-2 py-1 text-[11px] font-medium text-[#3D7A74] hover:bg-[#F3EFE6]"
                          >
                            {dict.directory.admissions}
                            <ExternalLink className="h-2.5 w-2.5" />
                          </a>
                          <a
                            href={u.scholarshipUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-0.5 rounded border border-[#DCD6C8] bg-white px-2 py-1 text-[11px] font-medium text-[#5B605C] hover:bg-[#F3EFE6]"
                          >
                            {dict.directory.scholarship}
                            <ExternalLink className="h-2.5 w-2.5" />
                          </a>
                        </div>
                      </td>
                    </tr>
                  );
                })}
                {filtered.length === 0 && (
                  <tr>
                    <td
                      colSpan={7}
                      className="px-4 py-10 text-center text-sm text-[#6B706C]"
                    >
                      {dict.directory.emptyResult}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        {/* Public data attribution slot */}
        <footer className="flex flex-wrap items-center justify-between gap-2 border-t border-[#E5E0D5] pt-4 text-[11px] text-[#6B706C]">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <span className="font-semibold text-[#4A504C]">
              {PUBLIC_DATA_SOURCE.agency}
            </span>
            <span>·</span>
            <span>{PUBLIC_DATA_SOURCE.license}</span>
            <span>·</span>
            <span className="tabular-nums">
              Ref Year: {PUBLIC_DATA_SOURCE.referenceYear ?? "TBD"}
            </span>
          </div>
          <a
            href={PUBLIC_DATA_SOURCE.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-medium text-[#2B4C7E] hover:underline"
          >
            {PUBLIC_DATA_SOURCE.url}
            <ExternalLink className="h-2.5 w-2.5" />
          </a>
        </footer>
      </div>
    </div>
  );
}
