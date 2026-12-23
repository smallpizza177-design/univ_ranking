"use client";

import React, { useMemo, useState } from "react";
import fxRates from "@/data/fx-rates.json";
import koreaMapData from "@/data/korea-provinces-svg.json";
import {
  PUBLIC_DATA_SOURCE,
  type InternationalUniversityRecord,
} from "@/data/international-universities";
import {
  STUDY_DICTIONARIES,
  type CurrencyCode,
  type EstablishmentType,
  type ProgramType,
  type StudyLang,
  type StudyRegion,
} from "@/data/study-korea-i18n";

interface StudyKoreaEditorialProps {
  universities: InternationalUniversityRecord[];
  lang: StudyLang;
}

type PresetId = "dorm" | "seoul" | "regional" | null;

// Reference living presets (Est., not official statistics)
const LIVING_PRESETS = [
  { id: "dorm" as const, housing: 350000, living: 500000 },
  { id: "seoul" as const, housing: 750000, living: 650000 },
  { id: "regional" as const, housing: 450000, living: 500000 },
];

const PROGRAM_YEARS: Record<ProgramType, number> = {
  bachelor: 4,
  master: 2,
  language: 1,
};

const { width: MAP_W, height: MAP_H, lngMin, lngMax, latMin, latMax } =
  koreaMapData.projection;

function project(lat: number, lng: number): [number, number] {
  const x = ((lng - lngMin) / (lngMax - lngMin)) * MAP_W;
  const y = ((latMax - lat) / (latMax - latMin)) * MAP_H;
  return [x, y];
}

const METRO_BOX = (() => {
  const [x1, y1] = project(37.76, 126.52);
  const [x2, y2] = project(37.18, 127.32);
  return { x: x1, y: y1, w: x2 - x1, h: y2 - y1 };
})();

function getRegionViewBox(region: StudyRegion | "all"): string {
  if (region === "seoul") {
    const [x1, y1] = project(37.72, 126.74);
    const [x2, y2] = project(37.41, 127.2);
    return `${x1.toFixed(1)} ${y1.toFixed(1)} ${(x2 - x1).toFixed(1)} ${(y2 - y1).toFixed(1)}`;
  }
  if (region === "metro") {
    const [x1, y1] = project(37.82, 126.42);
    const [x2, y2] = project(37.1, 127.45);
    return `${x1.toFixed(1)} ${y1.toFixed(1)} ${(x2 - x1).toFixed(1)} ${(y2 - y1).toFixed(1)}`;
  }
  return `0 0 ${MAP_W} ${MAP_H}`;
}

const CAPITAL_CODES = new Set(["11", "23", "31"]);

function formatMoney(krw: number, currency: CurrencyCode): string {
  const rate = fxRates.rates[currency];
  const converted = krw * rate;
  if (currency === "VND") {
    return `${Math.round(converted).toLocaleString("en-US")} VND`;
  }
  if (currency === "CNY") {
    return `¥${Math.round(converted).toLocaleString("en-US")}`;
  }
  return `$${Math.round(converted).toLocaleString("en-US")}`;
}

function formatCurrencyWithCode(krw: number, currency: CurrencyCode): string {
  if (currency === "USD") return `${formatMoney(krw, "USD")} USD`;
  if (currency === "CNY") return `${formatMoney(krw, "CNY")} CNY`;
  return formatMoney(krw, "VND");
}

type PriorityType = "top" | "balanced" | "budget";
type BudgetTier = "tier1" | "tier2" | "tier3" | "any";

// Transparent regional monthly housing + living estimate for Quick Match (10 mo basis, Est.)
const REGIONAL_MONTHLY_EST_KRW: Record<StudyRegion, number> = {
  seoul: 1100000, // ~550k housing + ~550k living
  metro: 920000, // ~420k housing + ~500k living
  regional: 830000, // ~350k housing + ~480k living
};

// Fixed KRW caps aligned roughly to <$12k, <$16k, <$20k, and Any
const BUDGET_TIERS: Array<{ id: BudgetTier; capKRW: number }> = [
  { id: "tier1", capKRW: 16000000 },
  { id: "tier2", capKRW: 21400000 },
  { id: "tier3", capKRW: 26700000 },
  { id: "any", capKRW: Infinity },
];

function formatBudgetShort(capKRW: number, currency: CurrencyCode): string {
  const rate = fxRates.rates[currency];
  const val = capKRW * rate;
  if (currency === "VND") {
    return `≤ ${Math.round(val / 1000000).toLocaleString("en-US")}M VND`;
  }
  if (currency === "CNY") {
    return `≤ ¥${Math.round(val / 1000).toLocaleString("en-US")}k`;
  }
  return `≤ $${Math.round(val / 1000).toLocaleString("en-US")}k`;
}

function getProgramTuition(
  uni: InternationalUniversityRecord,
  program: ProgramType
): number {
  if (program === "master") return uni.masterTuitionEstKRW;
  if (program === "language") return uni.languageTuitionEstKRW;
  return uni.annualTuitionKRW;
}

export function StudyKoreaEditorial({
  universities,
  lang,
}: StudyKoreaEditorialProps) {
  const dict = STUDY_DICTIONARIES[lang];

  const [regionFilter, setRegionFilter] = useState<StudyRegion | "all">("all");
  const [typeFilter, setTypeFilter] = useState<EstablishmentType | "all">("all");
  const [searchQuery, setSearchQuery] = useState("");

  const [selectedSlug, setSelectedSlug] = useState<string>(
    universities[0]?.slug ?? "snu"
  );
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);

  const [program, setProgram] = useState<ProgramType>("bachelor");
  const [matchRegion, setMatchRegion] = useState<StudyRegion | "anywhere">("anywhere");
  const [matchBudget, setMatchBudget] = useState<BudgetTier>("tier2");
  const [matchPriority, setMatchPriority] = useState<PriorityType>("balanced");

  const [annualTuition, setAnnualTuition] = useState<number>(
    universities[0]?.annualTuitionKRW ?? 6010000
  );
  const [monthlyHousing, setMonthlyHousing] = useState<number>(350000);
  const [monthlyLiving, setMonthlyLiving] = useState<number>(500000);
  const [months, setMonths] = useState<10 | 12>(12);
  const [activePreset, setActivePreset] = useState<PresetId>("dorm");

  // Compute transparent 10-month estimated annual total for every university
  const withEstAnnual = useMemo(() => {
    return universities.map((u) => {
      const tuition = getProgramTuition(u, program);
      const estAnnualKRW = tuition + REGIONAL_MONTHLY_EST_KRW[u.region] * 10;
      return { uni: u, estAnnualKRW };
    });
  }, [universities, program]);

  const activeBudgetCap =
    BUDGET_TIERS.find((b) => b.id === matchBudget)?.capKRW ?? Infinity;

  const quickMatchResults = useMemo(() => {
    const candidates = withEstAnnual.filter((item) => {
      if (matchRegion !== "anywhere" && item.uni.region !== matchRegion) {
        return false;
      }
      if (item.estAnnualKRW > activeBudgetCap) {
        return false;
      }
      return true;
    });

    if (candidates.length === 0) return [];

    const costs = candidates.map((c) => c.estAnnualKRW);
    const minCost = Math.min(...costs);
    const maxCost = Math.max(...costs);
    const costSpan = Math.max(1, maxCost - minCost);

    const sorted = [...candidates].sort((a, b) => {
      if (matchPriority === "top") {
        if (a.uni.rank !== b.uni.rank) return a.uni.rank - b.uni.rank;
        return a.estAnnualKRW - b.estAnnualKRW;
      }
      if (matchPriority === "budget") {
        if (a.estAnnualKRW !== b.estAnnualKRW) return a.estAnnualKRW - b.estAnnualKRW;
        return a.uni.rank - b.uni.rank;
      }
      // Balanced: 55% rank norm + 45% cost norm (lower is better)
      const scoreA =
        ((a.uni.rank - 1) / Math.max(1, universities.length - 1)) * 0.55 +
        ((a.estAnnualKRW - minCost) / costSpan) * 0.45;
      const scoreB =
        ((b.uni.rank - 1) / Math.max(1, universities.length - 1)) * 0.55 +
        ((b.estAnnualKRW - minCost) / costSpan) * 0.45;
      return scoreA - scoreB;
    });

    return sorted.slice(0, 5);
  }, [withEstAnnual, matchRegion, activeBudgetCap, matchPriority, universities.length]);

  const handleExpandToClosestBudget = () => {
    const inRegion = withEstAnnual.filter((item) =>
      matchRegion === "anywhere" ? true : item.uni.region === matchRegion
    );
    if (inRegion.length === 0) {
      setMatchRegion("anywhere");
      return;
    }
    const minInRegion = Math.min(...inRegion.map((item) => item.estAnnualKRW));
    const nextTier = BUDGET_TIERS.find((t) => t.capKRW >= minInRegion);
    setMatchBudget(nextTier ? nextTier.id : "any");
  };

  const handleSelectFromMatch = (u: InternationalUniversityRecord) => {
    setSelectedSlug(u.slug);
    setAnnualTuition(getProgramTuition(u, program));
    const targetEl = document.getElementById("explore");
    if (targetEl) {
      targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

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

  const metroUniversities = useMemo(
    () =>
      filtered.filter((u) => u.region === "seoul" || u.region === "metro"),
    [filtered]
  );

  const focusUni = useMemo(() => {
    const target = hoveredSlug ?? selectedSlug;
    return (
      universities.find((u) => u.slug === target) ??
      filtered[0] ??
      universities[0] ??
      null
    );
  }, [universities, filtered, hoveredSlug, selectedSlug]);

  const handleSelectUniversity = (u: InternationalUniversityRecord) => {
    setSelectedSlug(u.slug);
    setAnnualTuition(getProgramTuition(u, program));
  };

  const handleSelectProgram = (nextProgram: ProgramType) => {
    setProgram(nextProgram);
    const current = universities.find((u) => u.slug === selectedSlug);
    if (current) {
      setAnnualTuition(getProgramTuition(current, nextProgram));
    }
  };

  const applyPreset = (id: Exclude<PresetId, null>) => {
    const found = LIVING_PRESETS.find((p) => p.id === id);
    if (!found) return;
    setActivePreset(id);
    setMonthlyHousing(found.housing);
    setMonthlyLiving(found.living);
  };

  const years = PROGRAM_YEARS[program];
  const safeTuition = Math.max(0, annualTuition);
  const safeHousing = Math.max(0, monthlyHousing);
  const safeLiving = Math.max(0, monthlyLiving);
  const annualTotalKRW = safeTuition + (safeHousing + safeLiving) * months;
  const fullProgramTotalKRW = annualTotalKRW * years;

  const pctTuition =
    annualTotalKRW > 0 ? Math.round((safeTuition / annualTotalKRW) * 100) : 0;
  const pctHousing =
    annualTotalKRW > 0
      ? Math.round(((safeHousing * months) / annualTotalKRW) * 100)
      : 0;
  const pctLiving = Math.max(0, 100 - pctTuition - pctHousing);

  const regionText = (r: StudyRegion) =>
    r === "seoul"
      ? dict.filters.seoul
      : r === "metro"
      ? dict.filters.metro
      : dict.filters.regional;

  const typeText = (t: EstablishmentType) =>
    t === "public" ? dict.filters.public : dict.filters.private;

  const formatHousingRange = (range: [number, number]) =>
    `${formatMoney(range[0], dict.currency)}–${formatMoney(range[1], dict.currency)}`;

  const mainViewBox = getRegionViewBox(regionFilter);
  const showInset = regionFilter === "all" || regionFilter === "regional";
  const markerRadius =
    regionFilter === "seoul" ? 1.85 : regionFilter === "metro" ? 3.1 : 4.1;

  const renderMarker = (
    u: InternationalUniversityRecord,
    r: number,
    hitR: number
  ) => {
    const [cx, cy] = project(u.lat, u.lng);
    const isSelected = selectedSlug === u.slug;
    const isHovered = hoveredSlug === u.slug;
    const fill = isSelected
      ? "#AD4736"
      : u.establishment === "public"
      ? "#477269"
      : "#1F3A5F";

    return (
      <g
        key={u.slug}
        className="cursor-pointer"
        onMouseEnter={() => setHoveredSlug(u.slug)}
        onMouseLeave={() => setHoveredSlug(null)}
        onClick={() => handleSelectUniversity(u)}
      >
        <circle cx={cx} cy={cy} r={hitR} fill="transparent" />
        {(isSelected || isHovered) && (
          <circle
            cx={cx}
            cy={cy}
            r={r * 2}
            fill={fill}
            fillOpacity={0.16}
            stroke={fill}
            strokeWidth={Math.max(0.55, r * 0.24)}
          />
        )}
        <circle
          cx={cx}
          cy={cy}
          r={isSelected ? r * 1.35 : isHovered ? r * 1.15 : r}
          fill={fill}
          stroke="#F6F3EC"
          strokeWidth={Math.max(0.5, r * 0.26)}
        />
      </g>
    );
  };

  return (
    <div className="space-y-20 sm:space-y-24">
      {/* 1. Hero — left-aligned editorial header */}
      <section className="space-y-8 pt-6 sm:pt-10">
        <div className="space-y-3">
          <h1 className="text-4xl font-bold tracking-[-0.03em] text-[#181816] sm:text-6xl">
            {dict.heroTitle}
          </h1>
          <p className="text-base text-[#5C5D57] sm:text-lg">
            {dict.heroSummary}
          </p>
        </div>

        {/* Underline text filters */}
        <div className="flex flex-col gap-4 border-b border-[#DFDAD0] pb-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
            <div className="flex items-center gap-4">
              {(["all", "seoul", "metro", "regional"] as const).map((r) => {
                const active = regionFilter === r;
                return (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setRegionFilter(r)}
                    className={`pb-1 transition-colors ${
                      active
                        ? "border-b-2 border-[#1F3A5F] font-semibold text-[#181816]"
                        : "text-[#5C5D57] hover:text-[#181816]"
                    }`}
                  >
                    {r === "all" ? dict.filters.all : dict.filters[r]}
                  </button>
                );
              })}
            </div>

            <span className="hidden h-3.5 w-px bg-[#DFDAD0] sm:inline-block" />

            <div className="flex items-center gap-4">
              {(["public", "private"] as const).map((t) => {
                const active = typeFilter === t;
                return (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setTypeFilter(active ? "all" : t)}
                    className={`pb-1 transition-colors ${
                      active
                        ? t === "public"
                          ? "border-b-2 border-[#477269] font-semibold text-[#181816]"
                          : "border-b-2 border-[#1F3A5F] font-semibold text-[#181816]"
                        : "text-[#5C5D57] hover:text-[#181816]"
                    }`}
                  >
                    {dict.filters[t]}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex items-center justify-between gap-4 lg:justify-end">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={dict.filters.searchPlaceholder}
              className="w-52 border-b border-[#CFC9BC] bg-transparent py-1 text-sm text-[#181816] outline-none placeholder:text-[#8E8C84] focus:border-[#1F3A5F]"
            />
            <span className="shrink-0 text-xs text-[#5C5D57] tabular-nums">
              {filtered.length} {dict.filters.countSuffix}
            </span>
          </div>
        </div>
      </section>

      {/* Quick Match — transparent client-side rule-based shortlist (max 5) */}
      <section id="quick-match" className="scroll-mt-20 space-y-6">
        <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
          <h2 className="text-lg font-semibold tracking-tight text-[#181816]">
            {dict.quickMatch.heading}
          </h2>
          <span className="text-[11px] text-[#7D7E78]">
            {dict.quickMatch.formulaNote}
          </span>
        </div>

        {/* Minimal inline controls */}
        <div className="grid grid-cols-1 gap-5 border-y border-[#DFDAD0] py-5 sm:grid-cols-2 lg:grid-cols-4">
          {/* Program (shared with Cost calculator) */}
          <div className="space-y-2">
            <span className="block text-[11px] font-medium text-[#5C5D57]">
              {dict.quickMatch.programLabel}
            </span>
            <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm">
              {(
                [
                  { id: "bachelor", label: dict.cost.programBachelor.split(" (")[0] },
                  { id: "master", label: dict.cost.programMaster.split(" (")[0] },
                  { id: "language", label: dict.cost.programLanguage.split(" (")[0] },
                ] as const
              ).map((item) => {
                const active = program === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelectProgram(item.id)}
                    className={`pb-0.5 transition-colors ${
                      active
                        ? "border-b-2 border-[#1F3A5F] font-semibold text-[#181816]"
                        : "text-[#5C5D57] hover:text-[#181816]"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Preferred Region */}
          <div className="space-y-2">
            <span className="block text-[11px] font-medium text-[#5C5D57]">
              {dict.quickMatch.regionLabel}
            </span>
            <div className="flex flex-wrap items-center gap-3.5 text-xs sm:text-sm">
              {(["anywhere", "seoul", "metro", "regional"] as const).map((r) => {
                const active = matchRegion === r;
                return (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setMatchRegion(r)}
                    className={`pb-0.5 transition-colors ${
                      active
                        ? "border-b-2 border-[#1F3A5F] font-semibold text-[#181816]"
                        : "text-[#5C5D57] hover:text-[#181816]"
                    }`}
                  >
                    {r === "anywhere" ? dict.quickMatch.anywhere : dict.filters[r]}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Annual Budget Cap (4 steps in active currency) */}
          <div className="space-y-2">
            <span className="block text-[11px] font-medium text-[#5C5D57]">
              {dict.quickMatch.budgetLabel} ({dict.currency})
            </span>
            <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm">
              {BUDGET_TIERS.map((b) => {
                const active = matchBudget === b.id;
                const label =
                  b.id === "any"
                    ? dict.quickMatch.budgetAll
                    : formatBudgetShort(b.capKRW, dict.currency);
                return (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => setMatchBudget(b.id)}
                    className={`pb-0.5 transition-colors tabular-nums ${
                      active
                        ? "border-b-2 border-[#477269] font-semibold text-[#181816]"
                        : "text-[#5C5D57] hover:text-[#181816]"
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Priority */}
          <div className="space-y-2">
            <span className="block text-[11px] font-medium text-[#5C5D57]">
              {dict.quickMatch.priorityLabel}
            </span>
            <div className="flex flex-wrap items-center gap-3.5 text-xs sm:text-sm">
              {(
                [
                  { id: "top", label: dict.quickMatch.priorityTop },
                  { id: "balanced", label: dict.quickMatch.priorityBalanced },
                  { id: "budget", label: dict.quickMatch.priorityBudget },
                ] as const
              ).map((p) => {
                const active = matchPriority === p.id;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setMatchPriority(p.id)}
                    className={`pb-0.5 transition-colors ${
                      active
                        ? "border-b-2 border-[#181816] font-semibold text-[#181816]"
                        : "text-[#5C5D57] hover:text-[#181816]"
                    }`}
                  >
                    {p.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Results: Clean hairline horizontal list (max 5 rows) */}
        {quickMatchResults.length === 0 ? (
          <div className="flex flex-col items-start justify-between gap-4 border-b border-[#DFDAD0] py-6 sm:flex-row sm:items-center">
            <p className="text-sm text-[#5C5D57]">
              {dict.quickMatch.emptyMessage}
            </p>
            <div className="flex flex-wrap items-center gap-5 text-xs font-semibold">
              {matchRegion !== "anywhere" && (
                <button
                  type="button"
                  onClick={() => setMatchRegion("anywhere")}
                  className="border-b border-[#1F3A5F] pb-0.5 text-[#1F3A5F] hover:opacity-75"
                >
                  {dict.quickMatch.expandRegionBtn}
                </button>
              )}
              <button
                type="button"
                onClick={handleExpandToClosestBudget}
                className="border-b border-[#477269] pb-0.5 text-[#477269] hover:opacity-75"
              >
                {dict.quickMatch.closestBudgetBtn}
              </button>
            </div>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <div className="min-w-[620px]">
              <div className="grid grid-cols-[2.2fr_1.1fr_1.1fr_0.7fr] gap-3 border-b border-[#181816] pb-2.5 text-[11px] font-medium text-[#5C5D57]">
                <span>{dict.quickMatch.colUniversity}</span>
                <span>{dict.quickMatch.colRegionType}</span>
                <span className="text-right">{dict.quickMatch.colEstAnnual}</span>
                <span className="text-right">{dict.quickMatch.colOfficial}</span>
              </div>
              <ul className="divide-y divide-[#DFDAD0]">
                {quickMatchResults.map(({ uni, estAnnualKRW }) => {
                  const isSelected = selectedSlug === uni.slug;
                  return (
                    <li
                      key={uni.slug}
                      onClick={() => handleSelectFromMatch(uni)}
                      className={`grid cursor-pointer grid-cols-[2.2fr_1.1fr_1.1fr_0.7fr] items-center gap-3 py-3.5 text-sm transition-colors hover:bg-[#EFEBE2]/60 ${
                        isSelected ? "bg-[#EFEBE2]/80" : ""
                      }`}
                    >
                      <div className="min-w-0">
                        <span className="block truncate font-semibold text-[#181816]">
                          {uni.nameEn}
                        </span>
                        <span className="block truncate text-[11px] text-[#5C5D57]">
                          {uni.nameKo}
                        </span>
                      </div>

                      <div className="flex items-center gap-2 text-xs text-[#5C5D57]">
                        <span>{regionText(uni.region)}</span>
                        <span className="text-[#CFC9BC]">/</span>
                        <span
                          className={
                            uni.establishment === "public"
                              ? "font-medium text-[#477269]"
                              : "font-medium text-[#1F3A5F]"
                          }
                        >
                          {typeText(uni.establishment)}
                        </span>
                      </div>

                      <div className="text-right tabular-nums">
                        <span className="block text-sm font-semibold text-[#181816]">
                          {formatMoney(estAnnualKRW, dict.currency)}{" "}
                          <span className="text-[10px] font-normal text-[#7D7E78]">
                            {dict.cost.estTag}
                          </span>
                        </span>
                        <span className="block text-[10px] text-[#7D7E78]">
                          ₩{Math.round(estAnnualKRW).toLocaleString("en-US")}
                        </span>
                      </div>

                      <div className="text-right">
                        <a
                          href={uni.websiteUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-0.5 text-xs font-medium text-[#1F3A5F] underline-offset-4 hover:underline"
                        >
                          {dict.directory.officialLink} ↗
                        </a>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        )}
      </section>

      {/* 2. Explore — Real KOSTAT province map + focused university */}
      <section id="explore" className="scroll-mt-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.35fr_1fr] lg:items-start lg:gap-14">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#DFDAD0] pb-3">
              <h2 className="text-lg font-semibold tracking-tight text-[#181816]">
                {dict.map.heading}
              </h2>
              <div className="flex items-center gap-4 text-xs text-[#5C5D57]">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-[#477269]" />
                  {dict.filters.public}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-[#1F3A5F]" />
                  {dict.filters.private}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 items-center gap-6 pt-2 sm:grid-cols-[1fr_185px]">
              <div className="flex items-center justify-center">
                <svg
                  viewBox={mainViewBox}
                  className="h-[380px] w-full max-w-[340px] select-none sm:h-[490px]"
                  role="img"
                  aria-label={dict.map.heading}
                >
                  {koreaMapData.provinces.map((prov) => {
                    const isCapital = CAPITAL_CODES.has(prov.code);
                    return (
                      <path
                        key={prov.code}
                        d={prov.d}
                        fill={
                          isCapital && regionFilter === "all"
                            ? "#E5E0D4"
                            : "#ECE7DC"
                        }
                        stroke="#CFC8B8"
                        strokeWidth={
                          regionFilter === "seoul"
                            ? 0.4
                            : regionFilter === "metro"
                            ? 0.65
                            : 0.9
                        }
                        strokeLinejoin="round"
                      />
                    );
                  })}

                  {regionFilter === "all" && (
                    <rect
                      x={METRO_BOX.x}
                      y={METRO_BOX.y}
                      width={METRO_BOX.w}
                      height={METRO_BOX.h}
                      fill="none"
                      stroke="#1F3A5F"
                      strokeWidth={1}
                      strokeDasharray="3 2"
                      strokeOpacity={0.55}
                    />
                  )}

                  {filtered.map((u) =>
                    renderMarker(
                      u,
                      markerRadius,
                      regionFilter === "seoul"
                        ? 5
                        : regionFilter === "metro"
                        ? 7
                        : 9
                    )
                  )}
                </svg>
              </div>

              {showInset && (
                <div className="border-t border-[#DFDAD0] pt-3 sm:border-l sm:border-t-0 sm:pl-5 sm:pt-0">
                  <div className="mb-2 flex items-center justify-between text-[11px] text-[#5C5D57]">
                    <span className="font-medium text-[#1F3A5F]">
                      {dict.map.insetLabel}
                    </span>
                    <span className="tabular-nums">
                      {metroUniversities.length}
                    </span>
                  </div>
                  <svg
                    viewBox={`${METRO_BOX.x} ${METRO_BOX.y} ${METRO_BOX.w} ${METRO_BOX.h}`}
                    className="h-[175px] w-full sm:h-[210px]"
                    aria-label="Seoul and Metro inset map"
                  >
                    {koreaMapData.provinces.map((prov) => (
                      <path
                        key={prov.code}
                        d={prov.d}
                        fill={prov.code === "11" ? "#DFD9CB" : "#ECE7DC"}
                        stroke="#C7C0B0"
                        strokeWidth={0.55}
                        strokeLinejoin="round"
                      />
                    ))}
                    {metroUniversities.map((u) => renderMarker(u, 2.4, 5.5))}
                  </svg>
                  <p className="mt-2 text-[10px] text-[#7D7E78]">KOSTAT 2018</p>
                </div>
              )}
            </div>
          </div>

          <div className="lg:pt-11">
            {focusUni ? (
              <div className="space-y-6 border-t border-[#181816] pt-6">
                <div className="flex items-center gap-3 text-xs text-[#5C5D57]">
                  <span
                    className={
                      focusUni.establishment === "public"
                        ? "font-medium text-[#477269]"
                        : "font-medium text-[#1F3A5F]"
                    }
                  >
                    {typeText(focusUni.establishment)}
                  </span>
                  <span className="text-[#CFC9BC]">/</span>
                  <span>{regionText(focusUni.region)}</span>
                  <span className="text-[#CFC9BC]">/</span>
                  <span>{focusUni.cityKo}</span>
                </div>

                <div>
                  <h3 className="text-3xl font-bold tracking-tight text-[#181816]">
                    {focusUni.nameEn}
                  </h3>
                  <p className="mt-1 text-sm text-[#5C5D57]">
                    {focusUni.nameKo}
                  </p>
                </div>

                <dl className="divide-y divide-[#DFDAD0] border-y border-[#DFDAD0]">
                  <div className="flex items-baseline justify-between py-4">
                    <dt className="text-xs text-[#5C5D57]">
                      {dict.map.avgTuition}{" "}
                      <span className="text-[#7D7E78]">({dict.cost.estTag})</span>
                    </dt>
                    <dd className="text-right">
                      <span className="block text-2xl font-bold text-[#181816] tabular-nums">
                        {formatMoney(focusUni.annualTuitionKRW, dict.currency)}
                        <span className="ml-1 text-xs font-normal text-[#5C5D57]">
                          {dict.map.perYear}
                        </span>
                      </span>
                      <span className="block text-xs text-[#5C5D57] tabular-nums">
                        ₩{focusUni.annualTuitionKRW.toLocaleString("en-US")} KRW
                      </span>
                    </dd>
                  </div>

                  <div className="flex items-baseline justify-between py-3.5 text-sm">
                    <dt className="text-xs text-[#5C5D57]">
                      {dict.map.estHousingRange}
                    </dt>
                    <dd className="font-medium text-[#181816] tabular-nums">
                      {formatHousingRange(focusUni.housingRangeMonthlyKRW)}{" "}
                      <span className="text-xs font-normal text-[#5C5D57]">
                        {dict.map.perMonth}
                      </span>
                    </dd>
                  </div>

                  <div className="flex items-baseline justify-between py-3.5 text-sm">
                    <dt className="text-xs text-[#5C5D57]">
                      {dict.apply.colSpring}
                    </dt>
                    <dd className="text-xs font-medium text-[#181816]">
                      {focusUni.springWindow}
                    </dd>
                  </div>
                </dl>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                  <div className="flex flex-wrap items-center gap-5">
                    <a
                      href={focusUni.websiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 border-b border-[#1F3A5F] pb-0.5 text-sm font-semibold text-[#1F3A5F] hover:opacity-75"
                    >
                      {dict.map.officialWebsite} ↗
                    </a>
                    {focusUni.admissionsUrl && (
                      <a
                        href={focusUni.admissionsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 border-b border-[#477269] pb-0.5 text-sm font-medium text-[#477269] hover:opacity-75"
                      >
                        {dict.map.admissionsLink} ↗
                      </a>
                    )}
                    {focusUni.scholarshipUrl && (
                      <a
                        href={focusUni.scholarshipUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 border-b border-[#5C5D57] pb-0.5 text-sm font-medium text-[#5C5D57] hover:text-[#181816]"
                      >
                        {dict.map.scholarshipLink} ↗
                      </a>
                    )}
                  </div>
                  <a
                    href="#cost"
                    className="text-xs text-[#5C5D57] underline-offset-4 hover:text-[#181816] hover:underline"
                  >
                    {dict.nav.cost} ↓
                  </a>
                </div>
              </div>
            ) : (
              <p className="border-t border-[#DFDAD0] pt-6 text-sm text-[#5C5D57]">
                {dict.map.selectHint}
              </p>
            )}
          </div>
        </div>
      </section>

      {/* 3. Cost — Program + Annual Stay + Transparent Basis */}
      <section id="cost" className="scroll-mt-20 border-t border-[#DFDAD0] pt-14">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
          {/* Left: Annual Total & Full Program Total */}
          <div className="space-y-6">
            <h2 className="text-lg font-semibold tracking-tight text-[#181816]">
              {dict.cost.heading}
            </h2>

            <div className="space-y-4">
              <div>
                <p className="text-xs text-[#5C5D57]">
                  {dict.cost.annualTotal} ({months} mo/yr · {dict.cost.estTag})
                </p>
                <p className="mt-1 text-4xl font-bold tracking-tight text-[#181816] tabular-nums sm:text-5xl">
                  {formatCurrencyWithCode(annualTotalKRW, dict.currency)}
                </p>
                <p className="mt-0.5 text-sm font-medium text-[#5C5D57] tabular-nums">
                  ₩{Math.round(annualTotalKRW).toLocaleString("en-US")} KRW
                </p>
              </div>

              <div className="border-t border-[#DFDAD0] pt-4">
                <p className="text-xs text-[#5C5D57]">
                  {dict.cost.fullProgramTotal} ({years} {dict.cost.yearsSuffix} ·{" "}
                  {dict.cost.estTag})
                </p>
                <p className="mt-1 text-2xl font-bold tracking-tight text-[#1F3A5F] tabular-nums sm:text-3xl">
                  {formatCurrencyWithCode(fullProgramTotalKRW, dict.currency)}
                </p>
                <p className="mt-0.5 text-xs text-[#5C5D57] tabular-nums">
                  ₩{Math.round(fullProgramTotalKRW).toLocaleString("en-US")} KRW
                </p>
              </div>
            </div>

            <p className="border-l-2 border-[#DFDAD0] pl-3 text-xs text-[#5C5D57] tabular-nums">
              {dict.cost.formula}
            </p>

            {/* Thin ratio line */}
            <div className="space-y-2">
              <div className="flex h-1.5 w-full overflow-hidden bg-[#E7E2D7]">
                <div className="bg-[#1F3A5F]" style={{ width: `${pctTuition}%` }} />
                <div className="bg-[#477269]" style={{ width: `${pctHousing}%` }} />
                <div className="bg-[#AD4736]" style={{ width: `${pctLiving}%` }} />
              </div>
              <div className="flex flex-wrap gap-5 text-xs text-[#5C5D57] tabular-nums">
                <span>
                  <span className="mr-1.5 inline-block h-2 w-2 rounded-full bg-[#1F3A5F]" />
                  {dict.cost.ratioTuition} {pctTuition}%
                </span>
                <span>
                  <span className="mr-1.5 inline-block h-2 w-2 rounded-full bg-[#477269]" />
                  {dict.cost.ratioHousing} {pctHousing}%
                </span>
                <span>
                  <span className="mr-1.5 inline-block h-2 w-2 rounded-full bg-[#AD4736]" />
                  {dict.cost.ratioLiving} {pctLiving}%
                </span>
              </div>
            </div>

            <div className="space-y-1.5 text-[11px] leading-relaxed text-[#5C5D57]">
              <p>{dict.cost.presetBasis}</p>
              <p className="text-[#7D7E78] tabular-nums">
                {dict.cost.updatedPrefix}: {fxRates.updatedAt}
              </p>
            </div>
          </div>

          {/* Right: Underline controls */}
          <div className="space-y-7">
            {/* Program selector */}
            <div className="space-y-2">
              <span className="block text-xs text-[#5C5D57]">
                {dict.cost.programLabel}
              </span>
              <div className="flex flex-wrap items-center gap-6 border-b border-[#CFC9BC] pb-2 text-sm">
                {(
                  [
                    { id: "bachelor", label: dict.cost.programBachelor },
                    { id: "master", label: dict.cost.programMaster },
                    { id: "language", label: dict.cost.programLanguage },
                  ] as const
                ).map((item) => {
                  const active = program === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleSelectProgram(item.id)}
                      className={`pb-0.5 transition-colors ${
                        active
                          ? "border-b-2 border-[#1F3A5F] font-semibold text-[#181816]"
                          : "text-[#5C5D57] hover:text-[#181816]"
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* University selector */}
            <label className="block space-y-2">
              <span className="text-xs text-[#5C5D57]">
                {dict.cost.university}
              </span>
              <select
                value={selectedSlug}
                onChange={(e) => {
                  const found = universities.find(
                    (u) => u.slug === e.target.value
                  );
                  if (found) handleSelectUniversity(found);
                }}
                className="w-full border-b border-[#CFC9BC] bg-transparent py-2 text-sm font-medium text-[#181816] outline-none focus:border-[#1F3A5F]"
              >
                {universities.map((u) => (
                  <option key={u.slug} value={u.slug}>
                    {u.nameEn}
                  </option>
                ))}
              </select>
            </label>

            {/* Annual stay duration */}
            <div className="space-y-2">
              <span className="block text-xs text-[#5C5D57]">
                {dict.cost.stayDuration}
              </span>
              <div className="flex flex-wrap items-center gap-6 border-b border-[#CFC9BC] pb-2 text-sm">
                {([10, 12] as const).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setMonths(m)}
                    className={`pb-0.5 transition-colors ${
                      months === m
                        ? "border-b-2 border-[#477269] font-semibold text-[#181816]"
                        : "text-[#5C5D57] hover:text-[#181816]"
                    }`}
                  >
                    {m === 10 ? dict.cost.months10 : dict.cost.months12}
                  </button>
                ))}
              </div>
            </div>

            {/* Living presets */}
            <div className="space-y-2">
              <span className="block text-xs text-[#5C5D57]">
                {dict.cost.presets}
              </span>
              <div className="flex flex-wrap items-center gap-6 text-sm">
                {LIVING_PRESETS.map((p) => {
                  const label =
                    p.id === "dorm"
                      ? dict.cost.presetDorm
                      : p.id === "seoul"
                      ? dict.cost.presetSeoul
                      : dict.cost.presetRegional;
                  const active = activePreset === p.id;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => applyPreset(p.id)}
                      className={`pb-0.5 transition-colors ${
                        active
                          ? "border-b-2 border-[#477269] font-semibold text-[#181816]"
                          : "text-[#5C5D57] hover:text-[#181816]"
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Editable numeric inputs */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
              <label className="block space-y-1.5">
                <span className="text-xs text-[#5C5D57]">
                  {dict.cost.annualTuition}
                </span>
                <input
                  type="number"
                  min={0}
                  step={100000}
                  value={annualTuition}
                  onChange={(e) => setAnnualTuition(Number(e.target.value) || 0)}
                  className="w-full border-b border-[#CFC9BC] bg-transparent py-2 text-base font-semibold text-[#181816] tabular-nums outline-none focus:border-[#1F3A5F]"
                />
              </label>

              <label className="block space-y-1.5">
                <span className="text-xs text-[#5C5D57]">
                  {dict.cost.monthlyHousing}
                </span>
                <input
                  type="number"
                  min={0}
                  step={50000}
                  value={monthlyHousing}
                  onChange={(e) => {
                    setActivePreset(null);
                    setMonthlyHousing(Number(e.target.value) || 0);
                  }}
                  className="w-full border-b border-[#CFC9BC] bg-transparent py-2 text-base font-semibold text-[#181816] tabular-nums outline-none focus:border-[#1F3A5F]"
                />
              </label>

              <label className="block space-y-1.5">
                <span className="text-xs text-[#5C5D57]">
                  {dict.cost.monthlyLiving}
                </span>
                <input
                  type="number"
                  min={0}
                  step={50000}
                  value={monthlyLiving}
                  onChange={(e) => {
                    setActivePreset(null);
                    setMonthlyLiving(Number(e.target.value) || 0);
                  }}
                  className="w-full border-b border-[#CFC9BC] bg-transparent py-2 text-base font-semibold text-[#181816] tabular-nums outline-none focus:border-[#1F3A5F]"
                />
              </label>
            </div>
          </div>
        </div>
      </section>

      {/* 4. University Reference — Hairline Editorial List with Est. Ranges */}
      <section id="directory" className="scroll-mt-20 border-t border-[#DFDAD0] pt-14">
        <div className="mb-6 flex items-baseline justify-between">
          <h2 className="text-lg font-semibold tracking-tight text-[#181816]">
            {dict.directory.heading}
          </h2>
          <span className="text-xs text-[#5C5D57] tabular-nums">
            {filtered.length}
          </span>
        </div>

        <div className="overflow-x-auto">
          <div className="min-w-[740px]">
            <div className="grid grid-cols-[2.1fr_0.85fr_0.75fr_1fr_1fr_1.3fr_0.8fr] gap-3 border-b border-[#181816] pb-3 text-[11px] font-medium text-[#5C5D57]">
              <span>{dict.directory.colUniversity}</span>
              <span>{dict.directory.colRegion}</span>
              <span>{dict.directory.colType}</span>
              <span className="text-right">{dict.directory.colBachelorTuition}</span>
              <span className="text-right">{dict.directory.colMasterTuition}</span>
              <span className="text-right">{dict.directory.colHousingRange}</span>
              <span className="text-right">{dict.directory.colLink}</span>
            </div>

            {filtered.length === 0 ? (
              <p className="py-10 text-sm text-[#5C5D57]">{dict.directory.empty}</p>
            ) : (
              <ul className="divide-y divide-[#DFDAD0]">
                {filtered.map((u) => {
                  const active = selectedSlug === u.slug;
                  return (
                    <li
                      key={u.slug}
                      onClick={() => handleSelectUniversity(u)}
                      className={`grid cursor-pointer grid-cols-[2.1fr_0.85fr_0.75fr_1fr_1fr_1.3fr_0.8fr] items-center gap-3 py-3.5 text-sm transition-colors hover:bg-[#EFEBE2]/60 ${
                        active ? "bg-[#EFEBE2]/80" : ""
                      }`}
                    >
                      <div className="min-w-0">
                        <span className="block truncate font-semibold text-[#181816]">
                          {u.nameEn}
                        </span>
                        <span className="block truncate text-[11px] text-[#5C5D57]">
                          {u.nameKo}
                        </span>
                      </div>

                      <span className="text-xs text-[#5C5D57]">
                        {regionText(u.region)}
                      </span>

                      <span
                        className={`text-xs font-medium ${
                          u.establishment === "public"
                            ? "text-[#477269]"
                            : "text-[#1F3A5F]"
                        }`}
                      >
                        {typeText(u.establishment)}
                      </span>

                      <span className="text-right text-xs font-semibold text-[#181816] tabular-nums">
                        {formatMoney(u.annualTuitionKRW, dict.currency)}
                      </span>

                      <span className="text-right text-xs text-[#5C5D57] tabular-nums">
                        {formatMoney(u.masterTuitionEstKRW, dict.currency)}
                      </span>

                      <span className="text-right text-xs text-[#5C5D57] tabular-nums">
                        {formatHousingRange(u.housingRangeMonthlyKRW)}
                      </span>

                      <div className="text-right">
                        <a
                          href={u.websiteUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-0.5 text-xs font-medium text-[#1F3A5F] underline-offset-4 hover:underline"
                        >
                          {dict.directory.officialLink} ↗
                        </a>
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </div>
      </section>

      {/* 5. Apply & Aid — 4-step Timeline + Scholarship Links + Application Timetable */}
      <section id="apply" className="scroll-mt-20 border-t border-[#DFDAD0] pt-14">
        <h2 className="mb-10 text-lg font-semibold tracking-tight text-[#181816]">
          {dict.apply.heading}
        </h2>

        <ol className="grid grid-cols-1 gap-8 md:grid-cols-4 md:gap-6">
          {dict.apply.steps.map((step, i) => (
            <li
              key={step.title}
              className="border-l border-[#DFDAD0] pl-4 md:border-l-0 md:border-t md:pl-0 md:pt-5"
            >
              <span className="text-[11px] font-medium text-[#7D7E78] tabular-nums">
                {i + 1}
              </span>
              <h3 className="mt-1 text-base font-semibold text-[#181816]">
                {step.title}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#5C5D57]">
                {step.detail}
              </p>
            </li>
          ))}
        </ol>

        {/* Common Scholarship & Official Portal Direct Links */}
        <div className="mt-12 grid grid-cols-1 gap-8 border-t border-[#DFDAD0] pt-8 sm:grid-cols-2">
          <div className="space-y-2">
            <h3 className="text-sm font-semibold text-[#181816]">
              {dict.apply.gksTitle}
            </h3>
            <p className="text-xs text-[#5C5D57]">{dict.apply.gksText}</p>
            <a
              href="https://www.studyinkorea.go.kr/ko/scholarship/gks.do"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 border-b border-[#1F3A5F] pb-0.5 text-xs font-semibold text-[#1F3A5F] hover:opacity-75"
            >
              {dict.apply.gksLinkLabel} ↗
            </a>
          </div>

          <div className="space-y-2">
            <h3 className="text-sm font-semibold text-[#181816]">
              {dict.apply.portalTitle}
            </h3>
            <p className="text-xs text-[#5C5D57]">{dict.apply.portalText}</p>
            <a
              href="https://www.studyinkorea.go.kr"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 border-b border-[#477269] pb-0.5 text-xs font-semibold text-[#477269] hover:opacity-75"
            >
              {dict.apply.portalLinkLabel} ↗
            </a>
          </div>
        </div>

        {/* University Application Window Timetable (synced with filters) */}
        <div className="mt-14 space-y-4">
          <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
            <h3 className="text-base font-semibold tracking-tight text-[#181816]">
              {dict.apply.timetableHeading}
            </h3>
            <span className="text-xs text-[#5C5D57] tabular-nums">
              {filtered.length} {dict.filters.countSuffix}
            </span>
          </div>
          <p className="text-xs text-[#5C5D57]">{dict.apply.timetableNote}</p>

          <div className="overflow-x-auto pt-2">
            <div className="min-w-[780px]">
              <div className="grid grid-cols-[2fr_0.85fr_1.1fr_1.1fr_1.1fr_0.85fr] gap-3 border-b border-[#181816] pb-3 text-[11px] font-medium text-[#5C5D57]">
                <span>{dict.apply.colUniversity}</span>
                <span>{dict.apply.colRegion}</span>
                <span>{dict.apply.colSpring}</span>
                <span>{dict.apply.colFall}</span>
                <span>{dict.apply.colAdmissionsAid}</span>
                <span className="text-right">{dict.apply.colOfficialSite}</span>
              </div>

              {filtered.length === 0 ? (
                <p className="py-10 text-sm text-[#5C5D57]">
                  {dict.directory.empty}
                </p>
              ) : (
                <ul className="divide-y divide-[#DFDAD0]">
                  {filtered.map((u) => (
                    <li
                      key={u.slug}
                      className="grid grid-cols-[2fr_0.85fr_1.1fr_1.1fr_1.1fr_0.85fr] items-center gap-3 py-3 text-xs"
                    >
                      <div className="min-w-0">
                        <span className="block truncate font-semibold text-[#181816]">
                          {u.nameEn}
                        </span>
                        <span className="block truncate text-[11px] text-[#5C5D57]">
                          {u.nameKo}
                        </span>
                      </div>

                      <span className="text-[#5C5D57]">
                        {regionText(u.region)}
                      </span>

                      <span className="text-[#181816] tabular-nums">
                        {u.springWindow}
                      </span>

                      <span className="text-[#181816] tabular-nums">
                        {u.fallWindow}
                      </span>

                      <div className="flex flex-wrap items-center gap-3">
                        {u.admissionsUrl ? (
                          <a
                            href={u.admissionsUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-medium text-[#477269] underline-offset-4 hover:underline"
                          >
                            {dict.apply.admissionsLabel} ↗
                          </a>
                        ) : (
                          !u.scholarshipUrl && (
                            <span className="text-[#8E8C84]">
                              {dict.apply.officialOnly}
                            </span>
                          )
                        )}
                        {u.scholarshipUrl && (
                          <a
                            href={u.scholarshipUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-medium text-[#5C5D57] underline-offset-4 hover:text-[#181816] hover:underline"
                          >
                            {dict.apply.scholarshipLabel} ↗
                          </a>
                        )}
                      </div>

                      <div className="text-right">
                        <a
                          href={u.websiteUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-medium text-[#1F3A5F] underline-offset-4 hover:underline"
                        >
                          {dict.directory.officialLink} ↗
                        </a>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>

        <p className="mt-12 text-[11px] text-[#7D7E78]">
          {PUBLIC_DATA_SOURCE.agency} · {PUBLIC_DATA_SOURCE.license} ·{" "}
          <a
            href={PUBLIC_DATA_SOURCE.url}
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2 hover:text-[#181816]"
          >
            {PUBLIC_DATA_SOURCE.url}
          </a>
        </p>
      </section>
    </div>
  );
}
