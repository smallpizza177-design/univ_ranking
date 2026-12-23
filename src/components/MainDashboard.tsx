"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ResponsiveContainer,
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceLine,
  ReferenceArea,
  Cell,
} from "recharts";
import {
  Search,
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  RotateCcw,
  ExternalLink,
  ZoomIn,
  ZoomOut,
  X,
  MousePointerClick,
} from "lucide-react";
import {
  GRADES,
  GRADE_BADGE_CLASSES,
  GRADE_COLORS,
  GRADE_DESCRIPTIONS,
  GRADE_LABELS,
  type MetricKey,
  type RegionGroup,
  type University,
  type UniversityGrade,
} from "@/lib/types";
import { REGIONS } from "@/lib/universities";

interface MainDashboardProps {
  universities: University[];
  averages: Record<MetricKey, number>;
}

type SortKey = "rank" | "inputScore" | "outputScore" | "overallScore" | "diff";
type SortDirection = "asc" | "desc";

// 기본 화면에서 라벨 겹침 없이 띄울 주요 대학(각 군 대표)
const DEFAULT_VISIBLE_LABELS = new Set([
  "snu",
  "kaist",
  "postech",
  "yonsei",
  "korea",
  "skku",
  "unist",
  "sogang",
  "gist",
  "khu",
  "uos",
  "pnu",
  "sejong",
  "hongik",
  "kangwon",
]);

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{ payload: University }>;
}

function ScatterTooltip({ active, payload }: CustomTooltipProps) {
  if (!active || !payload || !payload.length) return null;
  const uni = payload[0].payload;
  const diff = uni.outputScore - uni.inputScore;

  return (
    <div className="pointer-events-none rounded-xl border border-slate-200 bg-white/95 p-3 shadow-lg backdrop-blur-sm">
      <div className="flex items-center gap-2">
        <span
          className="inline-block h-2.5 w-2.5 shrink-0 rounded-full"
          style={{ backgroundColor: GRADE_COLORS[uni.grade] }}
        />
        <span className="text-sm font-bold text-slate-900">{uni.name}</span>
        <span className="text-xs font-semibold text-slate-500 tabular-nums">
          #{uni.rank}
        </span>
      </div>
      <div className="mt-1 flex items-center gap-1.5">
        <span
          className={`inline-flex rounded-full border px-1.5 py-0.5 text-[10px] font-semibold ${GRADE_BADGE_CLASSES[uni.grade]}`}
        >
          {GRADE_LABELS[uni.grade]}
        </span>
        <span className="text-[11px] text-slate-500">{uni.region}</span>
      </div>
      <div className="mt-2 space-y-1 border-t border-slate-100 pt-2 text-xs">
        <div className="flex items-center justify-between gap-6">
          <span className="text-slate-500">인풋</span>
          <span className="font-semibold text-slate-900 tabular-nums">
            {uni.inputScore.toFixed(1)}
          </span>
        </div>
        <div className="flex items-center justify-between gap-6">
          <span className="text-slate-500">아웃풋</span>
          <span className="font-semibold text-slate-900 tabular-nums">
            {uni.outputScore.toFixed(1)}
          </span>
        </div>
        <div className="flex items-center justify-between gap-6">
          <span className="text-slate-500">아웃풋 - 인풋</span>
          <span
            className={`font-semibold tabular-nums ${
              diff >= 0 ? "text-emerald-700" : "text-amber-700"
            }`}
          >
            {diff > 0 ? "+" : ""}
            {diff.toFixed(1)}
          </span>
        </div>
      </div>
      <p className="mt-2 text-[11px] font-medium text-blue-600">
        클릭하여 비교 대상에 추가
      </p>
    </div>
  );
}

export function MainDashboard({ universities, averages }: MainDashboardProps) {
  const [gradeFilter, setGradeFilter] = useState<UniversityGrade | "전체">("전체");
  const [regionFilter, setRegionFilter] = useState<RegionGroup | "전체">("전체");
  const [searchQuery, setSearchQuery] = useState("");
  const [showAllLabels, setShowAllLabels] = useState(false);

  // 모바일 가로 스크롤 캔버스 줌 배율 (100% ~ 200%)
  const [zoomPercent, setZoomPercent] = useState(100);

  const [sortKey, setSortKey] = useState<SortKey>("rank");
  const [sortDir, setSortDir] = useState<SortDirection>("asc");

  // 그래프에서 클릭해 선택된 2개 대학 slug
  const [selectedSlugs, setSelectedSlugs] = useState<string[]>([]);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return universities.filter((u) => {
      if (gradeFilter !== "전체" && u.grade !== gradeFilter) return false;
      if (regionFilter !== "전체" && u.region !== regionFilter) return false;
      if (q) {
        const hay = `${u.name} ${u.shortName} ${u.englishName} ${u.city} ${u.region} ${GRADE_LABELS[u.grade]}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [universities, gradeFilter, regionFilter, searchQuery]);

  const sorted = useMemo(() => {
    return [...filtered].sort((a, b) => {
      const getVal = (u: University) => {
        if (sortKey === "rank") return u.rank;
        if (sortKey === "diff") return u.outputScore - u.inputScore;
        return u[sortKey];
      };
      const valA = getVal(a);
      const valB = getVal(b);
      return sortDir === "asc" ? valA - valB : valB - valA;
    });
  }, [filtered, sortKey, sortDir]);

  const gradeCounts = useMemo(() => {
    const counts: Record<UniversityGrade, number> = { S: 0, A: 0, B: 0, C: 0 };
    universities.forEach((u) => {
      counts[u.grade] += 1;
    });
    return counts;
  }, [universities]);

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDir((prev) => (prev === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      setSortDir(key === "rank" ? "asc" : "desc");
    }
  };

  const toggleSelectUniversity = (slug: string) => {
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
    setGradeFilter("전체");
    setSortKey("rank");
    setSortDir("asc");
  };

  const selectedUnis = selectedSlugs
    .map((slug) => universities.find((u) => u.slug === slug))
    .filter((u): u is University => Boolean(u));

  const renderSortIcon = (key: SortKey) => {
    if (sortKey !== key) {
      return <ArrowUpDown className="h-3.5 w-3.5 text-slate-300" />;
    }
    return sortDir === "asc" ? (
      <ArrowUp className="h-3.5 w-3.5 text-blue-600" />
    ) : (
      <ArrowDown className="h-3.5 w-3.5 text-blue-600" />
    );
  };

  const avgInput = Number(averages.inputScore.toFixed(1));
  const avgOutput = Number(averages.outputScore.toFixed(1));

  // 도메인 여백을 넉넉히 두어 외곽 점과 라벨이 잘리지 않게 설정
  const xMin = 68;
  const xMax = 99;
  const yMin = 70;
  const yMax = 100;

  const minCanvasWidth = Math.round(640 * (zoomPercent / 100));

  const hasActiveFilter =
    searchQuery.trim() !== "" ||
    regionFilter !== "전체" ||
    gradeFilter !== "전체";

  const uniA = selectedUnis[0];
  const uniB = selectedUnis[1];

  return (
    <div className="space-y-6">
      {/* 컴팩트 헤더 */}
      <section className="space-y-3">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              대학 순위: 인풋 vs 아웃풋
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              한국 주요 30개 대학을 그룹군(S·A·B·C)별 색상으로 한눈에 보고, 그래프에서 대학 2개를 클릭해 바로 비교하세요.
            </p>
          </div>
          <p className="text-xs text-slate-500 tabular-nums">
            기준선 평균 · 인풋 <strong className="text-slate-700">{avgInput}</strong> / 아웃풋{" "}
            <strong className="text-slate-700">{avgOutput}</strong>
          </p>
        </div>

        {/* 그룹군 범례 & 필터: 모바일에서 1~2줄 컴팩트 배치 */}
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={() => setGradeFilter("전체")}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold transition-colors ${
              gradeFilter === "전체"
                ? "border-slate-900 bg-slate-900 text-white"
                : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
            }`}
          >
            <span>전체</span>
            <span className="opacity-75 tabular-nums">{universities.length}</span>
          </button>

          {GRADES.map((g) => {
            const active = gradeFilter === g;
            return (
              <button
                key={g}
                type="button"
                onClick={() => setGradeFilter(active ? "전체" : g)}
                title={GRADE_DESCRIPTIONS[g]}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold transition-colors ${
                  active
                    ? "border-slate-900 bg-slate-900 text-white"
                    : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                }`}
              >
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: GRADE_COLORS[g] }}
                />
                <span>{GRADE_LABELS[g]}</span>
                <span className="hidden text-[11px] font-normal opacity-70 sm:inline">
                  {GRADE_DESCRIPTIONS[g]}
                </span>
                <span className="opacity-75 tabular-nums">{gradeCounts[g]}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* 핵심: 인풋-아웃풋 산점도 그래프 */}
      <section className="panel overflow-hidden" aria-labelledby="scatter-heading">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 px-4 py-3 sm:px-5">
          <div className="flex items-center gap-2">
            <h2
              id="scatter-heading"
              className="text-sm font-bold text-slate-900 sm:text-base"
            >
              인풋–아웃풋 분포도
            </h2>
            <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600 tabular-nums">
              {filtered.length}개교
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setShowAllLabels((v) => !v)}
              className={`rounded-lg border px-2.5 py-1 text-[11px] font-medium transition-colors sm:text-xs ${
                showAllLabels
                  ? "border-blue-200 bg-blue-50 text-blue-700"
                  : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
              }`}
            >
              전체 대학명
            </button>

            <div className="inline-flex items-center rounded-lg border border-slate-200 bg-white p-0.5">
              <button
                type="button"
                onClick={() => setZoomPercent((z) => Math.max(100, z - 25))}
                disabled={zoomPercent <= 100}
                aria-label="그래프 축소"
                className="rounded p-1 text-slate-600 transition-colors hover:bg-slate-100 disabled:opacity-35"
              >
                <ZoomOut className="h-3.5 w-3.5" />
              </button>
              <span className="min-w-[40px] text-center text-[11px] font-semibold text-slate-700 tabular-nums">
                {zoomPercent}%
              </span>
              <button
                type="button"
                onClick={() => setZoomPercent((z) => Math.min(200, z + 25))}
                disabled={zoomPercent >= 200}
                aria-label="그래프 확대"
                className="rounded p-1 text-slate-600 transition-colors hover:bg-slate-100 disabled:opacity-35"
              >
                <ZoomIn className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* 모바일 가로 스크롤 hint */}
        <div className="flex items-center justify-between bg-slate-50/70 px-4 py-1.5 text-[11px] text-slate-500 sm:hidden">
          <span>← 좌우로 밀어 확대 그래프 탐색</span>
          <span>점을 탭해 2개 비교</span>
        </div>

        {/* 가로 스크롤 가능한 넉넉한 높이의 캔버스 */}
        <div className="overflow-x-auto px-1 pb-2 pt-3 sm:px-3">
          {filtered.length === 0 ? (
            <div className="flex h-[400px] flex-col items-center justify-center rounded-xl border border-dashed border-slate-200 mx-3 my-2 text-center">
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
            <div
              style={{
                minWidth: `${minCanvasWidth}px`,
                width: zoomPercent > 100 ? `${zoomPercent}%` : "100%",
              }}
              className="h-[420px] sm:h-[500px]"
            >
              <ResponsiveContainer width="100%" height="100%">
                <ScatterChart
                  margin={{ top: 28, right: 32, bottom: 32, left: 16 }}
                >
                  {/* 사분면 은은한 배경 음영 */}
                  <ReferenceArea
                    x1={avgInput}
                    x2={xMax}
                    y1={avgOutput}
                    y2={yMax}
                    fill="#eff6ff"
                    fillOpacity={0.55}
                    ifOverflow="hidden"
                  />
                  <ReferenceArea
                    x1={xMin}
                    x2={avgInput}
                    y1={avgOutput}
                    y2={yMax}
                    fill="#f0fdfa"
                    fillOpacity={0.5}
                    ifOverflow="hidden"
                  />

                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />

                  <XAxis
                    type="number"
                    dataKey="inputScore"
                    name="인풋 지수"
                    domain={[xMin, xMax]}
                    tickCount={7}
                    tick={{ fontSize: 12, fill: "#64748b" }}
                    label={{
                      value: "인풋 지수 (Input →)",
                      position: "insideBottom",
                      offset: -18,
                      fontSize: 12,
                      fill: "#334155",
                      fontWeight: 700,
                    }}
                  />
                  <YAxis
                    type="number"
                    dataKey="outputScore"
                    name="아웃풋 지수"
                    domain={[yMin, yMax]}
                    tickCount={7}
                    tick={{ fontSize: 12, fill: "#64748b" }}
                    label={{
                      value: "아웃풋 지수 (Output ↑)",
                      angle: -90,
                      position: "insideLeft",
                      offset: 2,
                      fontSize: 12,
                      fill: "#334155",
                      fontWeight: 700,
                      style: { textAnchor: "middle" },
                    }}
                  />

                  {/* 가로·세로 평균 기준선 */}
                  <ReferenceLine
                    x={avgInput}
                    stroke="#334155"
                    strokeWidth={1.5}
                    strokeDasharray="6 4"
                    label={{
                      value: `인풋 평균 ${avgInput}`,
                      position: "top",
                      fill: "#334155",
                      fontSize: 11,
                      fontWeight: 600,
                    }}
                  />
                  <ReferenceLine
                    y={avgOutput}
                    stroke="#334155"
                    strokeWidth={1.5}
                    strokeDasharray="6 4"
                    label={{
                      value: `아웃풋 평균 ${avgOutput}`,
                      position: "insideTopRight",
                      fill: "#334155",
                      fontSize: 11,
                      fontWeight: 600,
                    }}
                  />

                  {/* 우상단 사분면 가이드 */}
                  <ReferenceLine
                    x={xMax - 0.8}
                    stroke="transparent"
                    label={{
                      value: "최상위 균형",
                      position: "insideTopRight",
                      fill: "#1d4ed8",
                      fontSize: 11,
                      fontWeight: 600,
                    }}
                  />
                  {/* 좌상단 사분면 가이드 */}
                  <ReferenceLine
                    x={xMin + 0.8}
                    stroke="transparent"
                    label={{
                      value: "고효율 (아웃풋↑)",
                      position: "insideTopLeft",
                      fill: "#0f766e",
                      fontSize: 11,
                      fontWeight: 600,
                    }}
                  />
                  {/* 우하단 사분면 가이드 */}
                  <ReferenceLine
                    x={xMax - 0.8}
                    y={yMin + 1}
                    stroke="transparent"
                    label={{
                      value: "잠재력 (인풋↑)",
                      position: "insideBottomRight",
                      fill: "#64748b",
                      fontSize: 11,
                      fontWeight: 500,
                    }}
                  />

                  <Tooltip
                    cursor={{ strokeDasharray: "3 3", stroke: "#94a3b8" }}
                    content={<ScatterTooltip />}
                  />

                  <Scatter
                    data={filtered}
                    onClick={(point: unknown) => {
                      const p = point as { payload?: University; slug?: string };
                      const slug = p?.slug ?? p?.payload?.slug;
                      if (slug) toggleSelectUniversity(slug);
                    }}
                    className="cursor-pointer"
                    shape={(props: unknown) => {
                      const { cx, cy, payload } = props as {
                        cx?: number;
                        cy?: number;
                        payload: University;
                      };
                      if (cx == null || cy == null) return <g />;

                      const selectedIdx = selectedSlugs.indexOf(payload.slug);
                      const isSelected = selectedIdx !== -1;
                      const color = GRADE_COLORS[payload.grade];
                      const showLabel =
                        isSelected ||
                        showAllLabels ||
                        DEFAULT_VISIBLE_LABELS.has(payload.slug);

                      return (
                        <g className="cursor-pointer">
                          {/* 모바일 터치 편의를 위한 넓은 투명 hit target */}
                          <circle cx={cx} cy={cy} r={16} fill="transparent" />

                          {/* 선택 시 외곽 강조 링 */}
                          {isSelected && (
                            <circle
                              cx={cx}
                              cy={cy}
                              r={13}
                              fill={color}
                              fillOpacity={0.16}
                              stroke="#0f172a"
                              strokeWidth={2}
                            />
                          )}

                          {/* 실제 노드 */}
                          <circle
                            cx={cx}
                            cy={cy}
                            r={isSelected ? 8 : 6}
                            fill={color}
                            fillOpacity={
                              selectedSlugs.length > 0 && !isSelected ? 0.55 : 0.92
                            }
                            stroke="#ffffff"
                            strokeWidth={1.8}
                          />

                          {/* 라벨 */}
                          {showLabel && (
                            <text
                              x={cx}
                              y={cy - (isSelected ? 16 : 10)}
                              textAnchor="middle"
                              fill={isSelected ? "#0f172a" : "#334155"}
                              fontSize={isSelected ? 12 : 10.5}
                              fontWeight={isSelected ? 800 : 600}
                              className="pointer-events-none select-none"
                              style={{
                                paintOrder: "stroke",
                                stroke: "#ffffff",
                                strokeWidth: "3px",
                                strokeLinejoin: "round",
                              }}
                            >
                              {isSelected ? `${selectedIdx + 1}. ` : ""}
                              {payload.shortName}
                            </text>
                          )}
                        </g>
                      );
                    }}
                  >
                    {filtered.map((entry) => (
                      <Cell key={entry.slug} fill={GRADE_COLORS[entry.grade]} />
                    ))}
                  </Scatter>
                </ScatterChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>

        {/* 그래프 2개 클릭 간편 1:1 비교 패널 */}
        <div className="border-t border-slate-200 bg-slate-50/80 p-4 sm:p-5">
          {selectedUnis.length === 0 && (
            <div className="flex flex-col items-center justify-center gap-1.5 py-2 text-center sm:flex-row sm:gap-2.5">
              <MousePointerClick className="h-4 w-4 text-blue-600" />
              <p className="text-xs font-medium text-slate-600 sm:text-sm">
                위 산점도에서 궁금한 <strong className="text-slate-900">대학 2개를 클릭</strong>하면 이곳에 핵심 수치가 나란히 비교됩니다.
              </p>
            </div>
          )}

          {selectedUnis.length === 1 && uniA && (
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2 text-sm">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 bg-white px-3 py-1 font-bold text-slate-900 shadow-xs">
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: GRADE_COLORS[uniA.grade] }}
                  />
                  1. {uniA.name}
                  <span className="text-xs font-normal text-slate-500">
                    ({GRADE_LABELS[uniA.grade]} · #{uniA.rank})
                  </span>
                </span>
                <span className="text-xs font-medium text-blue-700 sm:text-sm">
                  그래프에서 대학 1곳을 더 클릭해 비교해보세요.
                </span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedSlugs([])}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900"
              >
                <X className="h-3.5 w-3.5" />
                선택 해제
              </button>
            </div>
          )}

          {selectedUnis.length === 2 && uniA && uniB && (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <h3 className="text-sm font-bold text-slate-900 sm:text-base">
                    1:1 간편 비교
                  </h3>
                  <span className="text-[11px] text-slate-500">
                    다른 대학을 클릭하면 자동으로 교체됩니다.
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedSlugs([])}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  선택 해제(초기화)
                </button>
              </div>

              <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                {[uniA, uniB].map((u, idx) => {
                  const other = idx === 0 ? uniB : uniA;
                  const diff = u.outputScore - u.inputScore;
                  const inputHigher = u.inputScore > other.inputScore;
                  const outputHigher = u.outputScore > other.outputScore;
                  const rankHigher = u.rank < other.rank;

                  return (
                    <div
                      key={u.slug}
                      className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <div className="flex items-center gap-1.5">
                            <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-slate-900 text-[11px] font-bold text-white">
                              {idx + 1}
                            </span>
                            <span
                              className={`rounded-full border px-2 py-0.5 text-[11px] font-semibold ${GRADE_BADGE_CLASSES[u.grade]}`}
                            >
                              {GRADE_LABELS[u.grade]}
                            </span>
                            <span
                              className={`text-xs font-semibold tabular-nums ${
                                rankHigher ? "text-blue-700" : "text-slate-500"
                              }`}
                            >
                              종합 #{u.rank}
                            </span>
                          </div>
                          <h4 className="mt-1.5 text-lg font-bold text-slate-900">
                            {u.name}
                          </h4>
                          <p className="text-[11px] text-slate-500">{u.city}</p>
                        </div>

                        <Link
                          href={`/univ/${u.slug}`}
                          className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-900"
                        >
                          상세
                          <ExternalLink className="h-3 w-3" />
                        </Link>
                      </div>

                      <div className="mt-3 grid grid-cols-3 gap-2 border-t border-slate-100 pt-3">
                        <div className="rounded-lg bg-slate-50 px-2.5 py-2 text-center">
                          <span className="block text-[10px] font-medium text-slate-500">
                            인풋 지수
                          </span>
                          <span
                            className={`mt-0.5 block text-base font-bold tabular-nums ${
                              inputHigher ? "text-blue-700" : "text-slate-900"
                            }`}
                          >
                            {u.inputScore.toFixed(1)}
                          </span>
                        </div>
                        <div className="rounded-lg bg-slate-50 px-2.5 py-2 text-center">
                          <span className="block text-[10px] font-medium text-slate-500">
                            아웃풋 지수
                          </span>
                          <span
                            className={`mt-0.5 block text-base font-bold tabular-nums ${
                              outputHigher ? "text-teal-700" : "text-slate-900"
                            }`}
                          >
                            {u.outputScore.toFixed(1)}
                          </span>
                        </div>
                        <div className="rounded-lg bg-slate-50 px-2.5 py-2 text-center">
                          <span className="block text-[10px] font-medium text-slate-500">
                            차이 (Out-In)
                          </span>
                          <span
                            className={`mt-0.5 block text-base font-bold tabular-nums ${
                              diff >= 0 ? "text-emerald-700" : "text-amber-700"
                            }`}
                          >
                            {diff > 0 ? "+" : ""}
                            {diff.toFixed(1)}
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 30개교 요약 테이블 (국립/사립 제거, 그룹군만 표시) */}
      <section className="panel overflow-hidden" aria-labelledby="table-heading">
        <div className="border-b border-slate-100 p-4 sm:p-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2
                id="table-heading"
                className="text-base font-bold text-slate-900 sm:text-lg"
              >
                30개교 순위 목록
              </h2>
              <p className="mt-0.5 text-xs text-slate-500">
                체크박스로 선택해도 위 그래프의 1:1 간편 비교와 즉시 연동됩니다.
              </p>
            </div>

            {hasActiveFilter && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex w-fit items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                필터 초기화
              </button>
            )}
          </div>

          <div className="mt-3 flex flex-col gap-2.5 sm:flex-row sm:items-center">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                id="univ-search-input"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="대학명, 지역 검색 (예: 서울대, 부산)"
                className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-sm text-slate-900 outline-none transition-colors placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-500/15"
              />
            </div>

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
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[680px] border-collapse text-left text-sm">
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
                <th className="px-3 py-3">그룹군</th>
                <th className="px-3 py-3">지역</th>
                <th className="px-3 py-3 text-right">
                  <button
                    type="button"
                    onClick={() => handleSort("inputScore")}
                    className="inline-flex items-center gap-1 hover:text-slate-900"
                  >
                    인풋 {renderSortIcon("inputScore")}
                  </button>
                </th>
                <th className="px-3 py-3 text-right">
                  <button
                    type="button"
                    onClick={() => handleSort("outputScore")}
                    className="inline-flex items-center gap-1 hover:text-slate-900"
                  >
                    아웃풋 {renderSortIcon("outputScore")}
                  </button>
                </th>
                <th className="px-3 py-3 text-right">
                  <button
                    type="button"
                    onClick={() => handleSort("diff")}
                    className="inline-flex items-center gap-1 hover:text-slate-900"
                  >
                    차이 {renderSortIcon("diff")}
                  </button>
                </th>
                <th className="px-3 py-3 text-right">
                  <button
                    type="button"
                    onClick={() => handleSort("overallScore")}
                    className="inline-flex items-center gap-1 hover:text-slate-900"
                  >
                    종합 {renderSortIcon("overallScore")}
                  </button>
                </th>
                <th className="px-4 py-3 text-center">상세</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {sorted.map((u) => {
                const isChecked = selectedSlugs.includes(u.slug);
                const diff = u.outputScore - u.inputScore;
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
                        onChange={() => toggleSelectUniversity(u.slug)}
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
                        className="font-semibold text-slate-900 hover:text-blue-700"
                      >
                        {u.name}
                      </Link>
                    </td>
                    <td className="px-3 py-3">
                      <span
                        className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-semibold ${GRADE_BADGE_CLASSES[u.grade]}`}
                      >
                        <span
                          className="h-1.5 w-1.5 rounded-full"
                          style={{ backgroundColor: GRADE_COLORS[u.grade] }}
                        />
                        {GRADE_LABELS[u.grade]}
                      </span>
                    </td>
                    <td className="px-3 py-3 text-xs text-slate-600">
                      {u.region}
                    </td>
                    <td className="px-3 py-3 text-right font-medium text-slate-700 tabular-nums">
                      {u.inputScore.toFixed(1)}
                    </td>
                    <td className="px-3 py-3 text-right font-medium text-slate-700 tabular-nums">
                      {u.outputScore.toFixed(1)}
                    </td>
                    <td
                      className={`px-3 py-3 text-right text-xs font-semibold tabular-nums ${
                        diff >= 0 ? "text-emerald-700" : "text-amber-700"
                      }`}
                    >
                      {diff > 0 ? "+" : ""}
                      {diff.toFixed(1)}
                    </td>
                    <td className="px-3 py-3 text-right font-bold text-slate-900 tabular-nums">
                      {u.overallScore.toFixed(1)}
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
                    colSpan={10}
                    className="px-4 py-10 text-center text-sm text-slate-500"
                  >
                    검색 조건에 해당하는 대학이 없습니다.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
