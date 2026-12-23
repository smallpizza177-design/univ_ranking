"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ResponsiveContainer,
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceLine,
  Cell,
} from "recharts";
import {
  Search,
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  ArrowLeftRight,
  RotateCcw,
  ExternalLink,
  X,
} from "lucide-react";
import {
  METRIC_LIST,
  METRIC_MAP,
  TYPE_BADGE_CLASSES,
  TYPE_COLORS,
  type MetricKey,
  type RegionGroup,
  type University,
  type UniversityType,
} from "@/lib/types";
import {
  POPULAR_COMPARE_PAIRS,
  REGIONS,
  UNIVERSITY_TYPES,
} from "@/lib/universities";

interface MainDashboardProps {
  universities: University[];
  averages: Record<MetricKey, number>;
}

type SortDirection = "asc" | "desc";

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{ payload: University }>;
  xMetric: MetricKey;
  yMetric: MetricKey;
}

function ScatterTooltip({
  active,
  payload,
  xMetric,
  yMetric,
}: CustomTooltipProps) {
  if (!active || !payload || !payload.length) return null;
  const uni = payload[0].payload;
  const xMeta = METRIC_MAP[xMetric];
  const yMeta = METRIC_MAP[yMetric];

  return (
    <div className="rounded-xl border border-slate-200 bg-white/95 p-3.5 shadow-lg backdrop-blur-sm">
      <div className="flex items-center gap-2">
        <span
          className="inline-block h-2.5 w-2.5 rounded-full"
          style={{ backgroundColor: TYPE_COLORS[uni.type] }}
        />
        <span className="text-sm font-bold text-slate-900">{uni.name}</span>
        <span className="text-xs font-medium text-slate-500">
          #{uni.rank}
        </span>
      </div>
      <p className="mt-0.5 text-[11px] text-slate-500">
        {uni.type} · {uni.city}
      </p>
      <div className="mt-2.5 space-y-1 border-t border-slate-100 pt-2 text-xs">
        <div className="flex items-center justify-between gap-6">
          <span className="text-slate-500">X: {xMeta.shortLabel}</span>
          <span className="font-semibold text-slate-900 tabular-nums">
            {xMeta.format(uni[xMetric])}
          </span>
        </div>
        <div className="flex items-center justify-between gap-6">
          <span className="text-slate-500">Y: {yMeta.shortLabel}</span>
          <span className="font-semibold text-slate-900 tabular-nums">
            {yMeta.format(uni[yMetric])}
          </span>
        </div>
      </div>
      <p className="mt-2 text-[11px] font-medium text-blue-600">
        클릭하면 상세 페이지로 이동합니다 →
      </p>
    </div>
  );
}

export function MainDashboard({ universities, averages }: MainDashboardProps) {
  const router = useRouter();

  const [xMetric, setXMetric] = useState<MetricKey>("tuition");
  const [yMetric, setYMetric] = useState<MetricKey>("employmentRate");
  const [showAvgLines, setShowAvgLines] = useState<boolean>(true);
  const [showLabels, setShowLabels] = useState<boolean>(true);

  const [searchQuery, setSearchQuery] = useState("");
  const [regionFilter, setRegionFilter] = useState<RegionGroup | "전체">("전체");
  const [typeFilter, setTypeFilter] = useState<UniversityType | "전체">("전체");

  const [sortKey, setSortKey] = useState<MetricKey | "rank">("rank");
  const [sortDir, setSortDir] = useState<SortDirection>("asc");

  const [selectedSlugs, setSelectedSlugs] = useState<string[]>([]);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return universities.filter((u) => {
      if (regionFilter !== "전체" && u.region !== regionFilter) return false;
      if (typeFilter !== "전체" && u.type !== typeFilter) return false;
      if (q) {
        const hay = `${u.name} ${u.shortName} ${u.englishName} ${u.city} ${u.region} ${u.tags.join(" ")}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [universities, searchQuery, regionFilter, typeFilter]);

  const sorted = useMemo(() => {
    return [...filtered].sort((a, b) => {
      const valA = sortKey === "rank" ? a.rank : a[sortKey];
      const valB = sortKey === "rank" ? b.rank : b[sortKey];
      return sortDir === "asc" ? valA - valB : valB - valA;
    });
  }, [filtered, sortKey, sortDir]);

  const handleSort = (key: MetricKey | "rank") => {
    if (sortKey === key) {
      setSortDir((prev) => (prev === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      // 순위와 등록금은 오름차순 기본, 나머지는 내림차순 기본
      setSortDir(key === "rank" || key === "tuition" ? "asc" : "desc");
    }
  };

  const toggleCompareSelection = (slug: string) => {
    setSelectedSlugs((prev) => {
      if (prev.includes(slug)) {
        return prev.filter((s) => s !== slug);
      }
      if (prev.length >= 2) {
        return [prev[1], slug];
      }
      return [...prev, slug];
    });
  };

  const resetFilters = () => {
    setSearchQuery("");
    setRegionFilter("전체");
    setTypeFilter("전체");
    setSortKey("rank");
    setSortDir("asc");
  };

  const selectedUnis = selectedSlugs
    .map((slug) => universities.find((u) => u.slug === slug))
    .filter((u): u is University => Boolean(u));

  const xMeta = METRIC_MAP[xMetric];
  const yMeta = METRIC_MAP[yMetric];

  const renderSortIcon = (key: MetricKey | "rank") => {
    if (sortKey !== key) {
      return <ArrowUpDown className="h-3.5 w-3.5 text-slate-300" />;
    }
    return sortDir === "asc" ? (
      <ArrowUp className="h-3.5 w-3.5 text-blue-600" />
    ) : (
      <ArrowDown className="h-3.5 w-3.5 text-blue-600" />
    );
  };

  const kpis = [
    {
      label: "분석 대상 대학",
      value: `${universities.length}개교`,
      sub: `국립 ${universities.filter((u) => u.type === "국립").length} · 사립 ${universities.filter((u) => u.type === "사립").length} · 특성화 ${universities.filter((u) => u.type === "이공계특성화").length}`,
    },
    {
      label: "평균 취업률",
      value: `${averages.employmentRate.toFixed(1)}%`,
      sub: "30개교 산술 평균",
    },
    {
      label: "연 평균 등록금",
      value: `${Math.round(averages.tuition).toLocaleString("ko-KR")}만원`,
      sub: "학부 평균 (참고치)",
    },
    {
      label: "평균 연구실적 지수",
      value: `${averages.researchIndex.toFixed(1)}점`,
      sub: "100점 만점 기준",
    },
  ];

  const hasActiveFilter =
    searchQuery.trim() !== "" || regionFilter !== "전체" || typeFilter !== "전체";

  return (
    <div className="space-y-8">
      {/* 상단 소개 & KPI */}
      <section className="space-y-5">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              한국 주요 대학 30개교 랭킹 &amp; 비교
            </h1>
            <p className="mt-1.5 max-w-2xl text-sm text-slate-600">
              취업률, 등록금, 1인당 교육비, 전임교원 확보율, 연구실적 등 핵심 지표를
              산점도에서 자유롭게 조합하고 대학별 상세 리포트와 1:1 비교를 확인하세요.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
            {UNIVERSITY_TYPES.map((t) => (
              <span
                key={t}
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-2.5 py-1 font-medium"
              >
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: TYPE_COLORS[t] }}
                />
                {t}
              </span>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
          {kpis.map((kpi) => (
            <div key={kpi.label} className="panel p-4 sm:p-5">
              <p className="text-xs font-medium text-slate-500">{kpi.label}</p>
              <p className="mt-1.5 text-xl font-bold tracking-tight text-slate-900 tabular-nums sm:text-2xl">
                {kpi.value}
              </p>
              <p className="mt-1 text-[11px] text-slate-400">{kpi.sub}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 인터랙티브 산점도 */}
      <section className="panel overflow-hidden" aria-labelledby="scatter-heading">
        <div className="border-b border-slate-100 p-5 sm:p-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2
                id="scatter-heading"
                className="text-lg font-bold tracking-tight text-slate-900"
              >
                지표 상관관계 산점도
              </h2>
              <p className="mt-0.5 text-xs text-slate-500">
                현재 필터 결과 <strong className="text-slate-700">{filtered.length}개교</strong> 표시 중 · 점을 클릭하면 대학 상세 페이지로 이동합니다.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <label className="flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-600">
                <span>X축</span>
                <select
                  aria-label="X축 지표 선택"
                  value={xMetric}
                  onChange={(e) => setXMetric(e.target.value as MetricKey)}
                  className="bg-transparent font-semibold text-slate-900 outline-none"
                >
                  {METRIC_LIST.map((m) => (
                    <option key={m.key} value={m.key}>
                      {m.label} ({m.unit})
                    </option>
                  ))}
                </select>
              </label>

              <label className="flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-600">
                <span>Y축</span>
                <select
                  aria-label="Y축 지표 선택"
                  value={yMetric}
                  onChange={(e) => setYMetric(e.target.value as MetricKey)}
                  className="bg-transparent font-semibold text-slate-900 outline-none"
                >
                  {METRIC_LIST.map((m) => (
                    <option key={m.key} value={m.key}>
                      {m.label} ({m.unit})
                    </option>
                  ))}
                </select>
              </label>

              <button
                type="button"
                onClick={() => {
                  const prevX = xMetric;
                  setXMetric(yMetric);
                  setYMetric(prevX);
                }}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50"
                title="X축과 Y축 바꾸기"
              >
                <ArrowLeftRight className="h-3.5 w-3.5" />
                <span>축 전환</span>
              </button>

              <button
                type="button"
                onClick={() => setShowAvgLines((v) => !v)}
                className={`rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors ${
                  showAvgLines
                    ? "border-blue-200 bg-blue-50 text-blue-700"
                    : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                }`}
              >
                평균선
              </button>

              <button
                type="button"
                onClick={() => setShowLabels((v) => !v)}
                className={`rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors ${
                  showLabels
                    ? "border-blue-200 bg-blue-50 text-blue-700"
                    : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                }`}
              >
                대학명 표시
              </button>
            </div>
          </div>
        </div>

        <div className="p-3 sm:p-5">
          {filtered.length === 0 ? (
            <div className="flex h-[360px] flex-col items-center justify-center rounded-xl border border-dashed border-slate-200 text-center">
              <p className="text-sm font-medium text-slate-700">
                조건에 맞는 대학이 없습니다.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-medium text-white hover:bg-slate-800"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                필터 초기화
              </button>
            </div>
          ) : (
            <div className="h-[390px] w-full sm:h-[440px]">
              <ResponsiveContainer width="100%" height="100%">
                <ScatterChart margin={{ top: 24, right: 32, bottom: 24, left: 12 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis
                    type="number"
                    dataKey={xMetric}
                    name={xMeta.label}
                    domain={["auto", "auto"]}
                    tick={{ fontSize: 12, fill: "#64748b" }}
                    tickFormatter={(v) =>
                      xMetric === "tuition" || xMetric === "educationCostPerStudent"
                        ? Number(v).toLocaleString("ko-KR")
                        : String(v)
                    }
                    label={{
                      value: `${xMeta.label} (${xMeta.unit})`,
                      position: "insideBottom",
                      offset: -12,
                      fontSize: 12,
                      fill: "#334155",
                      fontWeight: 600,
                    }}
                  />
                  <YAxis
                    type="number"
                    dataKey={yMetric}
                    name={yMeta.label}
                    domain={["auto", "auto"]}
                    tick={{ fontSize: 12, fill: "#64748b" }}
                    tickFormatter={(v) =>
                      yMetric === "tuition" || yMetric === "educationCostPerStudent"
                        ? Number(v).toLocaleString("ko-KR")
                        : String(v)
                    }
                    label={{
                      value: `${yMeta.label} (${yMeta.unit})`,
                      angle: -90,
                      position: "insideLeft",
                      offset: 2,
                      fontSize: 12,
                      fill: "#334155",
                      fontWeight: 600,
                      style: { textAnchor: "middle" },
                    }}
                  />

                  {showAvgLines && (
                    <>
                      <ReferenceLine
                        x={averages[xMetric]}
                        stroke="#94a3b8"
                        strokeDasharray="4 4"
                        label={{
                          value: `평균 ${Math.round(averages[xMetric] * 10) / 10}`,
                          position: "top",
                          fill: "#64748b",
                          fontSize: 11,
                        }}
                      />
                      <ReferenceLine
                        y={averages[yMetric]}
                        stroke="#94a3b8"
                        strokeDasharray="4 4"
                        label={{
                          value: `평균 ${Math.round(averages[yMetric] * 10) / 10}`,
                          position: "right",
                          fill: "#64748b",
                          fontSize: 11,
                        }}
                      />
                    </>
                  )}

                  <Tooltip
                    cursor={{ strokeDasharray: "3 3", stroke: "#cbd5e1" }}
                    content={
                      <ScatterTooltip xMetric={xMetric} yMetric={yMetric} />
                    }
                  />

                  <Scatter
                    data={filtered}
                    onClick={(point: unknown) => {
                      const p = point as { payload?: University; slug?: string };
                      const slug = p?.slug ?? p?.payload?.slug;
                      if (slug) router.push(`/univ/${slug}`);
                    }}
                    className="cursor-pointer"
                    shape={(props: unknown) => {
                      const { cx, cy, payload } = props as {
                        cx?: number;
                        cy?: number;
                        payload: University;
                      };
                      if (cx == null || cy == null) return <g />;
                      const isSelected = selectedSlugs.includes(payload.slug);
                      const color = TYPE_COLORS[payload.type];
                      return (
                        <g className="cursor-pointer">
                          <circle
                            cx={cx}
                            cy={cy}
                            r={isSelected ? 9 : 6.5}
                            fill={color}
                            fillOpacity={isSelected ? 1 : 0.88}
                            stroke={isSelected ? "#0f172a" : "#ffffff"}
                            strokeWidth={isSelected ? 2.5 : 1.5}
                          />
                          {showLabels && (
                            <text
                              x={cx}
                              y={cy - 10}
                              textAnchor="middle"
                              fill="#334155"
                              fontSize={10}
                              fontWeight={isSelected ? 700 : 500}
                              className="pointer-events-none select-none"
                            >
                              {payload.shortName}
                            </text>
                          )}
                        </g>
                      );
                    }}
                  >
                    {filtered.map((entry) => (
                      <Cell key={entry.slug} fill={TYPE_COLORS[entry.type]} />
                    ))}
                  </Scatter>
                </ScatterChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>
      </section>

      {/* 필터 / 검색 / 정렬 요약 테이블 */}
      <section className="panel overflow-hidden" aria-labelledby="table-heading">
        <div className="border-b border-slate-100 p-5 sm:p-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2
                id="table-heading"
                className="text-lg font-bold tracking-tight text-slate-900"
              >
                30개교 요약 테이블
              </h2>
              <p className="mt-0.5 text-xs text-slate-500">
                컬럼 헤더를 클릭해 정렬하고, 대학 2곳을 체크하면 바로 1:1 비교 페이지로 이동할 수 있습니다.
              </p>
            </div>

            {hasActiveFilter && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex w-fit items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                필터 초기화
              </button>
            )}
          </div>

          <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                id="univ-search-input"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="대학명, 영문명, 지역, 특성 태그 검색 (예: 서울대, 반도체, 부산)"
                className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-sm text-slate-900 outline-none transition-colors placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-500/15"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <select
                id="univ-region-filter"
                aria-label="지역 필터"
                value={regionFilter}
                onChange={(e) =>
                  setRegionFilter(e.target.value as RegionGroup | "전체")
                }
                className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 outline-none focus:border-blue-500"
              >
                <option value="전체">전체 지역</option>
                {REGIONS.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>

              <select
                id="univ-type-filter"
                aria-label="설립 유형 필터"
                value={typeFilter}
                onChange={(e) =>
                  setTypeFilter(e.target.value as UniversityType | "전체")
                }
                className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 outline-none focus:border-blue-500"
              >
                <option value="전체">전체 유형</option>
                {UNIVERSITY_TYPES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* 1:1 비교 선택 바 */}
          {selectedUnis.length > 0 && (
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-blue-200 bg-blue-50/70 px-4 py-2.5">
              <div className="flex flex-wrap items-center gap-2 text-sm">
                <span className="font-semibold text-blue-900">비교 선택:</span>
                {selectedUnis.map((u) => (
                  <button
                    key={u.slug}
                    type="button"
                    onClick={() => toggleCompareSelection(u.slug)}
                    className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-0.5 text-xs font-semibold text-slate-800 shadow-xs ring-1 ring-blue-200 hover:bg-slate-50"
                  >
                    {u.shortName}
                    <X className="h-3 w-3 text-slate-400" />
                  </button>
                ))}
                {selectedUnis.length === 1 && (
                  <span className="text-xs text-blue-700">
                    1곳 더 선택하면 1:1 비교할 수 있습니다.
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedSlugs([])}
                  className="text-xs font-medium text-blue-700 hover:text-blue-900"
                >
                  선택 해제
                </button>
                {selectedUnis.length === 2 && (
                  <Link
                    href={`/compare/${selectedUnis[0].slug}-vs-${selectedUnis[1].slug}`}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-blue-700"
                  >
                    <ArrowLeftRight className="h-3.5 w-3.5" />
                    {selectedUnis[0].shortName} vs {selectedUnis[1].shortName} 비교
                  </Link>
                )}
              </div>
            </div>
          )}
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[860px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/80 text-xs font-semibold text-slate-600">
                <th className="w-12 px-4 py-3 text-center">비교</th>
                <th className="px-3 py-3">
                  <button
                    type="button"
                    onClick={() => handleSort("rank")}
                    className="inline-flex items-center gap-1 hover:text-slate-900"
                  >
                    순위 {renderSortIcon("rank")}
                  </button>
                </th>
                <th className="px-4 py-3">대학명</th>
                <th className="px-3 py-3">유형</th>
                <th className="px-3 py-3">지역</th>
                <th className="px-3 py-3 text-right">
                  <button
                    type="button"
                    onClick={() => handleSort("overallScore")}
                    className="inline-flex items-center gap-1 hover:text-slate-900"
                  >
                    종합 {renderSortIcon("overallScore")}
                  </button>
                </th>
                <th className="px-3 py-3 text-right">
                  <button
                    type="button"
                    onClick={() => handleSort("employmentRate")}
                    className="inline-flex items-center gap-1 hover:text-slate-900"
                  >
                    취업률 {renderSortIcon("employmentRate")}
                  </button>
                </th>
                <th className="px-3 py-3 text-right">
                  <button
                    type="button"
                    onClick={() => handleSort("tuition")}
                    className="inline-flex items-center gap-1 hover:text-slate-900"
                  >
                    등록금 {renderSortIcon("tuition")}
                  </button>
                </th>
                <th className="px-3 py-3 text-right">
                  <button
                    type="button"
                    onClick={() => handleSort("educationCostPerStudent")}
                    className="inline-flex items-center gap-1 hover:text-slate-900"
                  >
                    1인당 교육비 {renderSortIcon("educationCostPerStudent")}
                  </button>
                </th>
                <th className="px-3 py-3 text-right">
                  <button
                    type="button"
                    onClick={() => handleSort("facultyRatio")}
                    className="inline-flex items-center gap-1 hover:text-slate-900"
                  >
                    교원 확보율 {renderSortIcon("facultyRatio")}
                  </button>
                </th>
                <th className="px-3 py-3 text-right">
                  <button
                    type="button"
                    onClick={() => handleSort("researchIndex")}
                    className="inline-flex items-center gap-1 hover:text-slate-900"
                  >
                    연구실적 {renderSortIcon("researchIndex")}
                  </button>
                </th>
                <th className="px-4 py-3 text-center">상세</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {sorted.map((u) => {
                const isChecked = selectedSlugs.includes(u.slug);
                return (
                  <tr
                    key={u.slug}
                    className={`transition-colors hover:bg-slate-50/90 ${
                      isChecked ? "bg-blue-50/40" : ""
                    }`}
                  >
                    <td className="px-4 py-3 text-center">
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => toggleCompareSelection(u.slug)}
                        aria-label={`${u.name} 비교 선택`}
                        className="h-4 w-4 cursor-pointer rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                      />
                    </td>
                    <td className="px-3 py-3 font-semibold text-slate-500 tabular-nums">
                      #{u.rank}
                    </td>
                    <td className="px-4 py-3">
                      <Link
                        href={`/univ/${u.slug}`}
                        className="group block font-semibold text-slate-900 hover:text-blue-700"
                      >
                        <span>{u.name}</span>
                        <span className="ml-1.5 hidden text-[11px] font-normal text-slate-400 xl:inline">
                          {u.englishName}
                        </span>
                      </Link>
                    </td>
                    <td className="px-3 py-3">
                      <span
                        className={`inline-flex rounded-full border px-2 py-0.5 text-[11px] font-medium ${TYPE_BADGE_CLASSES[u.type]}`}
                      >
                        {u.type}
                      </span>
                    </td>
                    <td className="px-3 py-3 text-xs text-slate-600">
                      {u.region}
                    </td>
                    <td className="px-3 py-3 text-right font-bold text-slate-900 tabular-nums">
                      {u.overallScore.toFixed(1)}
                    </td>
                    <td className="px-3 py-3 text-right text-slate-700 tabular-nums">
                      {u.employmentRate.toFixed(1)}%
                    </td>
                    <td className="px-3 py-3 text-right text-slate-700 tabular-nums">
                      {u.tuition.toLocaleString("ko-KR")}만
                    </td>
                    <td className="px-3 py-3 text-right text-slate-700 tabular-nums">
                      {u.educationCostPerStudent.toLocaleString("ko-KR")}만
                    </td>
                    <td className="px-3 py-3 text-right text-slate-700 tabular-nums">
                      {u.facultyRatio.toFixed(1)}%
                    </td>
                    <td className="px-3 py-3 text-right text-slate-700 tabular-nums">
                      {u.researchIndex.toFixed(1)}
                    </td>
                    <td className="px-4 py-3 text-center">
                      <Link
                        href={`/univ/${u.slug}`}
                        className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900"
                      >
                        보기
                        <ExternalLink className="h-3 w-3" />
                      </Link>
                    </td>
                  </tr>
                );
              })}
              {sorted.length === 0 && (
                <tr>
                  <td
                    colSpan={12}
                    className="px-4 py-12 text-center text-sm text-slate-500"
                  >
                    검색 조건에 해당하는 대학이 없습니다.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* 인기 1:1 비교 */}
      <section id="popular-compare" className="scroll-mt-20 space-y-4">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="text-lg font-bold tracking-tight text-slate-900">
              주요 대학 1:1 인기 비교
            </h2>
            <p className="mt-0.5 text-xs text-slate-500">
              자주 비교하는 주요 라이벌 조합의 지표 차이와 레이더 차트를 바로 확인하세요.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {POPULAR_COMPARE_PAIRS.map((pair) => (
            <Link
              key={pair.pairSlug}
              href={`/compare/${pair.pairSlug}`}
              className="panel group flex items-center justify-between px-4 py-3.5 transition-all hover:border-slate-300 hover:shadow-sm"
            >
              <span className="text-sm font-semibold text-slate-900 group-hover:text-blue-700">
                {pair.label}
              </span>
              <ArrowLeftRight className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-blue-600" />
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
