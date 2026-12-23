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
  type StudyLang,
  type StudyRegion,
} from "@/data/study-korea-i18n";

interface StudyKoreaEditorialProps {
  universities: InternationalUniversityRecord[];
  lang: StudyLang;
}

type PresetId = "dorm" | "seoul" | "regional" | null;

// 참고용 생활비 프리셋 (공식 통계 아님)
const LIVING_PRESETS = [
  { id: "dorm" as const, housing: 350000, living: 500000 },
  { id: "seoul" as const, housing: 750000, living: 650000 },
  { id: "regional" as const, housing: 450000, living: 500000 },
];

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
  if (currency === "KRW") {
    return `₩${Math.round(krw).toLocaleString("en-US")}`;
  }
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
  if (currency === "KRW") return `₩${Math.round(krw).toLocaleString("en-US")} KRW`;
  if (currency === "USD") return `${formatMoney(krw, "USD")} USD`;
  if (currency === "CNY") return `${formatMoney(krw, "CNY")} CNY`;
  return formatMoney(krw, "VND");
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

  const [annualTuition, setAnnualTuition] = useState<number>(
    universities[0]?.annualTuitionKRW ?? 6010000
  );
  const [monthlyHousing, setMonthlyHousing] = useState<number>(350000);
  const [monthlyLiving, setMonthlyLiving] = useState<number>(500000);
  const [months, setMonths] = useState<10 | 12>(12);
  const [activePreset, setActivePreset] = useState<PresetId>("dorm");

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
    setAnnualTuition(u.annualTuitionKRW);
  };

  const applyPreset = (id: Exclude<PresetId, null>) => {
    const found = LIVING_PRESETS.find((p) => p.id === id);
    if (!found) return;
    setActivePreset(id);
    setMonthlyHousing(found.housing);
    setMonthlyLiving(found.living);
  };

  const safeTuition = Math.max(0, annualTuition);
  const safeHousing = Math.max(0, monthlyHousing);
  const safeLiving = Math.max(0, monthlyLiving);
  const totalKRW = safeTuition + (safeHousing + safeLiving) * months;
  const pctTuition = totalKRW > 0 ? Math.round((safeTuition / totalKRW) * 100) : 0;
  const pctHousing =
    totalKRW > 0 ? Math.round(((safeHousing * months) / totalKRW) * 100) : 0;
  const pctLiving = Math.max(0, 100 - pctTuition - pctHousing);

  const regionText = (r: StudyRegion) =>
    r === "seoul"
      ? dict.filters.seoul
      : r === "metro"
      ? dict.filters.metro
      : dict.filters.regional;

  const typeText = (t: EstablishmentType) =>
    t === "public" ? dict.filters.public : dict.filters.private;

  const displayName = (u: InternationalUniversityRecord) =>
    lang === "ko" ? u.nameKo : u.nameEn;

  const secondaryName = (u: InternationalUniversityRecord) =>
    lang === "ko" ? u.nameEn : u.nameKo;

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
      {/* 1. Hero — 좌측 정렬, 단정하고 여백 있는 출판물 스타일 */}
      <section className="space-y-8 pt-6 sm:pt-10">
        <div className="space-y-3">
          <h1 className="text-4xl font-bold tracking-[-0.03em] text-[#181816] sm:text-6xl">
            {dict.heroTitle}
          </h1>
          <p className="text-base text-[#5C5D57] sm:text-lg">
            {dict.heroSummary}
          </p>
        </div>

        {/* 밑줄형 텍스트 필터 */}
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

      {/* 2. Explore — 실제 시/도 경계 지도 + 선택 대학 요약 */}
      <section id="explore" className="scroll-mt-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.35fr_1fr] lg:items-start lg:gap-14">
          {/* 좌측: 큰 지도 영역 (박스 없이 여백 + hairline) */}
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
                  <p className="mt-2 text-[10px] text-[#7D7E78]">
                    KOSTAT 2018
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* 우측: 군더더기 없는 선택 대학 포커스 */}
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
                    {displayName(focusUni)}
                  </h3>
                  <p className="mt-1 text-sm text-[#5C5D57]">
                    {secondaryName(focusUni)}
                  </p>
                </div>

                <dl className="divide-y divide-[#DFDAD0] border-y border-[#DFDAD0]">
                  <div className="flex items-baseline justify-between py-4">
                    <dt className="text-xs text-[#5C5D57]">
                      {dict.map.avgTuition}
                    </dt>
                    <dd className="text-right">
                      <span className="block text-2xl font-bold text-[#181816] tabular-nums">
                        {formatMoney(focusUni.annualTuitionKRW, dict.currency)}
                        <span className="ml-1 text-xs font-normal text-[#5C5D57]">
                          {dict.map.perYear}
                        </span>
                      </span>
                      {dict.currency !== "KRW" && (
                        <span className="block text-xs text-[#5C5D57] tabular-nums">
                          ₩{focusUni.annualTuitionKRW.toLocaleString("en-US")} KRW
                        </span>
                      )}
                    </dd>
                  </div>

                  <div className="flex items-baseline justify-between py-3.5 text-sm">
                    <dt className="text-xs text-[#5C5D57]">
                      {dict.directory.colIntl}
                    </dt>
                    <dd className="font-medium text-[#181816] tabular-nums">
                      {focusUni.internationalStudents !== null
                        ? focusUni.internationalStudents.toLocaleString("en-US")
                        : "-"}
                    </dd>
                  </div>

                  <div className="flex items-baseline justify-between py-3.5 text-sm">
                    <dt className="text-xs text-[#5C5D57]">
                      {dict.directory.colDorm}
                    </dt>
                    <dd className="font-medium text-[#181816]">
                      {focusUni.dormitoryInfo ?? "-"}
                    </dd>
                  </div>
                </dl>

                <div className="flex items-center justify-between pt-1">
                  <a
                    href={focusUni.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 border-b border-[#1F3A5F] pb-0.5 text-sm font-semibold text-[#1F3A5F] transition-opacity hover:opacity-75"
                  >
                    {dict.map.officialWebsite}
                    <span aria-hidden="true">↗</span>
                  </a>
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

      {/* 3. Cost — 학비 & 생활비 시뮬레이터 */}
      <section id="cost" className="scroll-mt-20 border-t border-[#DFDAD0] pt-14">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
          {/* 좌측: 큰 총액 숫자 + 산식 1줄 + 환율 기준일 */}
          <div className="space-y-6">
            <h2 className="text-lg font-semibold tracking-tight text-[#181816]">
              {dict.cost.heading}
            </h2>

            <div className="space-y-1.5">
              <p className="text-xs text-[#5C5D57]">
                {dict.cost.annualTotal} ({months === 10 ? dict.cost.months10 : dict.cost.months12})
              </p>
              <p className="text-4xl font-bold tracking-tight text-[#181816] tabular-nums sm:text-5xl">
                {formatCurrencyWithCode(totalKRW, dict.currency)}
              </p>
              {dict.currency !== "KRW" && (
                <p className="text-base font-medium text-[#1F3A5F] tabular-nums">
                  ₩{Math.round(totalKRW).toLocaleString("en-US")} KRW
                </p>
              )}
            </div>

            <p className="border-l-2 border-[#DFDAD0] pl-3 text-xs text-[#5C5D57] tabular-nums">
              {dict.cost.formula}
            </p>

            {/* 얇은 비율 선 */}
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

            <p className="text-[11px] text-[#7D7E78] tabular-nums">
              {dict.cost.updatedPrefix}: {fxRates.updatedAt}
            </p>
          </div>

          {/* 우측: 밑줄형 입력 컨트롤 */}
          <div className="space-y-7">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-[1.4fr_1fr]">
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
                      {displayName(u)}
                    </option>
                  ))}
                </select>
              </label>

              <div className="space-y-2">
                <span className="block text-xs text-[#5C5D57]">
                  {dict.cost.stayDuration}
                </span>
                <div className="flex items-center gap-5 border-b border-[#CFC9BC] py-2 text-sm">
                  {([10, 12] as const).map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setMonths(m)}
                      className={`transition-colors ${
                        months === m
                          ? "font-semibold text-[#1F3A5F] underline underline-offset-8"
                          : "text-[#5C5D57] hover:text-[#181816]"
                      }`}
                    >
                      {m === 10 ? dict.cost.months10 : dict.cost.months12}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="text-xs text-[#5C5D57]">
                  {dict.cost.presets}
                </span>
                <span className="text-[11px] text-[#7D7E78]">
                  {dict.cost.presetNote}
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-5 text-sm">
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

      {/* 4. Friendly — 편집형 hairline 리스트 (박스·서열 배제) */}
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
          <div className="min-w-[680px]">
            <div className="grid grid-cols-[2.2fr_0.9fr_0.8fr_1.1fr_0.9fr_0.8fr_0.9fr] gap-3 border-b border-[#181816] pb-3 text-[11px] font-medium text-[#5C5D57]">
              <span>{dict.directory.colUniversity}</span>
              <span>{dict.directory.colRegion}</span>
              <span>{dict.directory.colType}</span>
              <span className="text-right">{dict.directory.colTuition}</span>
              <span className="text-right">{dict.directory.colIntl}</span>
              <span className="text-right">{dict.directory.colDorm}</span>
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
                      className={`grid cursor-pointer grid-cols-[2.2fr_0.9fr_0.8fr_1.1fr_0.9fr_0.8fr_0.9fr] items-center gap-3 py-3.5 text-sm transition-colors hover:bg-[#EFEBE2]/60 ${
                        active ? "bg-[#EFEBE2]/80" : ""
                      }`}
                    >
                      <div className="min-w-0">
                        <span className="block truncate font-semibold text-[#181816]">
                          {displayName(u)}
                        </span>
                        <span className="block truncate text-[11px] text-[#5C5D57]">
                          {secondaryName(u)}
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
                        {u.internationalStudents !== null
                          ? u.internationalStudents.toLocaleString("en-US")
                          : "-"}
                      </span>

                      <span className="text-right text-xs text-[#5C5D57]">
                        {u.dormitoryInfo ?? "-"}
                      </span>

                      <div className="text-right">
                        <a
                          href={u.websiteUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-0.5 text-xs font-medium text-[#1F3A5F] underline-offset-4 hover:underline"
                        >
                          {dict.directory.officialLink}
                          <span aria-hidden="true">↗</span>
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

      {/* 5. Apply & Aid — 단순 타임라인 선 + 공식 포털/GKS 직링크 */}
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

        <p className="mt-10 text-[11px] text-[#7D7E78]">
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
