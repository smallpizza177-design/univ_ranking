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
} from "lucide-react";
import {
  TIERS,
  TIER_BADGE_CLASSES,
  TIER_BG_COLORS,
  TIER_COLORS,
  TIER_LABELS,
  type MetricKey,
  type PercentileTier,
  type RegionGroup,
  type University,
} from "@/lib/types";
import { REGIONS } from "@/lib/universities";
import { CompactVoteButtons } from "@/components/CompactVoteButtons";

interface MainDashboardProps {
  universities: University[];
  averages: Record<MetricKey, number>;
}

type SortKey = "rank" | "inputScore" | "outputScore" | "overallScore" | "diff";
type SortDirection = "asc" | "desc";

// 기본 화면에서 라벨 겹침 없이 띄울 주요 대학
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
  "cnu",
  "seoultech",
  "kangwon",
  "jnu-jeju",
  "hansung",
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
          style={{ backgroundColor: TIER_COLORS[uni.tier] }}
        />
        <span className="text-sm font-bold text-slate-900">{uni.name}</span>
        <span className="text-xs font-semibold text-slate-500 tabular-nums">
          #{uni.rank}
        </span>
      </div>
      <div className="mt-1 flex items-center gap-1.5">
        <span
          className={`inline-flex rounded-full border px-1.5 py-0.5 text-[10px] font-semibold ${TIER_BADGE_CLASSES[uni.tier]}`}
        >
          {TIER_LABELS[uni.tier]}
        </span>
        <span className="text-[11px] text-slate-500 tabular-nums">
          전국 상위 {uni.nationalPercentile}% · {uni.region}
        </span>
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
          <span className="text-slate-500">차이</span>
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
    </div>
  );
}

export function MainDashboard({ universities }: MainDashboardProps) {
  const [tierFilter, setTierFilter] = useState<PercentileTier | "전체">("전체");
  const [regionFilter, setRegionFilter] = useState<RegionGroup | "전체">("전체");
  const [searchQuery, setSearchQuery] = useState("");
  const [showAllLabels, setShowAllLabels] = useState(false);

  // 모바일 가로 스크롤 캔버스 줌 배율 (100% ~ 200%)
  const [zoomPercent, setZoomPercent] = useState(100);

  const [sortKey, setSortKey] = useState<SortKey>("rank");
  const [sortDir, setSortDir] = useState<SortDirection>("asc");

  // 그래프에서 클릭해 선택된 2개 대학 slug
  const [selectedSlugs, setSelectedSlugs] = useState<string[]>([]);

  const isHighlighted = (u: University) => {
    if (tierFilter !== "전체" && u.tier !== tierFilter) return false;
    if (regionFilter !== "전체" && u.region !== regionFilter) return false;
    const q = searchQuery.trim().toLowerCase();
    if (q) {
      const hay = `${u.name} ${u.shortName} ${u.englishName} ${u.city} ${u.region} ${TIER_LABELS[u.tier]}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  };

  const hasAnyHighlightFilter =
    tierFilter !== "전체" ||
    regionFilter !== "전체" ||
    searchQuery.trim() !== "";

  const xMin = 64;
  const xMax = 99;
  const yMin = 64;
  const yMax = 100;

  // 각 그룹군(상위 %)이 차지하는 실제 그래프 배경 영역(bounding box + padding) 계산
  const tierBounds = useMemo(() => {
    const padX = 1.0;
    const padY = 1.1;
    // 낮은 구간부터 높은 구간 순으로 그려서 상위 그룹 강조가 위에 오도록 정렬
    const order: PercentileTier[] = ["top25", "top20", "top10", "top5"];
    return order.map((tier) => {
      const members = universities.filter((u) => u.tier === tier);
      const minX = Math.max(xMin, Math.min(...members.map((u) => u.inputScore)) - padX);
      const maxX = Math.min(xMax, Math.max(...members.map((u) => u.inputScore)) + padX);
      const minY = Math.max(yMin, Math.min(...members.map((u) => u.outputScore)) - padY);
      const maxY = Math.min(yMax, Math.max(...members.map((u) => u.outputScore)) + padY);
      return { tier, x1: minX, x2: maxX, y1: minY, y2: maxY };
    });
  }, [universities]);

  const tableRows = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const matched = universities.filter((u) => {
      if (regionFilter !== "전체" && u.region !== regionFilter) return false;
      if (q) {
        const hay = `${u.name} ${u.shortName} ${u.englishName} ${u.city} ${u.region} ${TIER_LABELS[u.tier]}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    return [...matched].sort((a, b) => {
      const getVal = (u: University) => {
        if (sortKey === "rank") return u.rank;
        if (sortKey === "diff") return u.outputScore - u.inputScore;
        return u[sortKey];
      };
      const valA = getVal(a);
      const valB = getVal(b);
      return sortDir === "asc" ? valA - valB : valB - valA;
    });
  }, [universities, regionFilter, searchQuery, sortKey, sortDir]);

  const tierCounts = useMemo(() => {
    const counts: Record<PercentileTier, number> = {
      top5: 0,
      top10: 0,
      top20: 0,
      top25: 0,
    };
    universities.forEach((u) => {
      counts[u.tier] += 1;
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
    setTierFilter("전체");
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

  const minCanvasWidth = Math.round(640 * (zoomPercent / 100));

  const uniA = selectedUnis[0];
  const uniB = selectedUnis[1];

  return (
    <div className="space-y-5">
      {/* 담백한 타이틀 + 전국 200개교 기준 상위 % 그룹 버튼 */}
      <section className="space-y-3">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            대학 순위 비교
          </h1>
          <span className="text-xs text-slate-500">
            전국 4년제 200개교 기준 상위 %
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={() => setTierFilter("전체")}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold transition-colors ${
              tierFilter === "전체"
                ? "border-slate-900 bg-slate-900 text-white"
                : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
            }`}
          >
            <span>전체</span>
            <span className="opacity-75 tabular-nums">{universities.length}</span>
          </button>

          {TIERS.map((t) => {
            const active = tierFilter === t;
            return (
              <button
                key={t}
                type="button"
                onClick={() => setTierFilter(active ? "전체" : t)}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold transition-colors ${
                  active
                    ? "border-slate-900 bg-slate-900 text-white"
                    : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                }`}
              >
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: TIER_COLORS[t] }}
                />
                <span>{TIER_LABELS[t]}</span>
                <span className="opacity-75 tabular-nums">{tierCounts[t]}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* 인풋-아웃풋 산점도 (기준선 제거, 그룹군 배경 음영 + Dimming) */}
      <section className="panel overflow-hidden" aria-label="인풋 아웃풋 산점도">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 px-4 py-3 sm:px-5">
          <span className="text-xs font-bold text-slate-900 sm:text-sm">
            인풋–아웃풋
          </span>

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

        {/* 가로 스크롤 가능한 확대 캔버스 */}
        <div className="overflow-x-auto px-1 pb-2 pt-3 sm:px-3">
          <div
            style={{
              minWidth: `${minCanvasWidth}px`,
              width: zoomPercent > 100 ? `${zoomPercent}%` : "100%",
            }}
            className="h-[420px] sm:h-[520px]"
          >
            <ResponsiveContainer width="100%" height="100%">
              <ScatterChart
                margin={{ top: 24, right: 28, bottom: 32, left: 16 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />

                {/* 그룹군별 그래프 배경 음영 (선택 시 강조, 비선택 시 Dimming) */}
                {tierBounds.map((box) => {
                  const isFocused = tierFilter === box.tier;
                  const isDimmedArea = tierFilter !== "전체" && !isFocused;

                  return (
                    <ReferenceArea
                      key={box.tier}
                      x1={box.x1}
                      x2={box.x2}
                      y1={box.y1}
                      y2={box.y2}
                      fill={TIER_BG_COLORS[box.tier]}
                      fillOpacity={
                        isFocused ? 0.55 : isDimmedArea ? 0.08 : 0.32
                      }
                      stroke={TIER_COLORS[box.tier]}
                      strokeOpacity={
                        isFocused ? 0.85 : isDimmedArea ? 0.08 : 0.35
                      }
                      strokeWidth={isFocused ? 1.8 : 1}
                      strokeDasharray={isFocused ? undefined : "4 3"}
                      ifOverflow="hidden"
                      label={
                        isDimmedArea
                          ? undefined
                          : {
                              value: TIER_LABELS[box.tier],
                              position: "insideTopLeft",
                              fill: TIER_COLORS[box.tier],
                              fontSize: isFocused ? 12 : 10.5,
                              fontWeight: 700,
                              offset: 6,
                            }
                      }
                    />
                  );
                })}

                <XAxis
                  type="number"
                  dataKey="inputScore"
                  name="인풋 지수"
                  domain={[xMin, xMax]}
                  tickCount={8}
                  tick={{ fontSize: 12, fill: "#64748b" }}
                  label={{
                    value: "인풋 (Input)",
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
                  tickCount={8}
                  tick={{ fontSize: 12, fill: "#64748b" }}
                  label={{
                    value: "아웃풋 (Output)",
                    angle: -90,
                    position: "insideLeft",
                    offset: 2,
                    fontSize: 12,
                    fill: "#334155",
                    fontWeight: 700,
                    style: { textAnchor: "middle" },
                  }}
                />

                <Tooltip
                  cursor={{ strokeDasharray: "3 3", stroke: "#94a3b8" }}
                  content={<ScatterTooltip />}
                />

                <Scatter
                  data={universities}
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
                    const highlighted = isHighlighted(payload);
                    const dimmed =
                      hasAnyHighlightFilter && !highlighted && !isSelected;

                    const baseColor = TIER_COLORS[payload.tier];
                    const fillColor = dimmed ? "#94a3b8" : baseColor;
                    const fillOpacity = dimmed
                      ? 0.14
                      : hasAnyHighlightFilter
                      ? 1
                      : 0.92;
                    const radius = isSelected
                      ? 8.5
                      : dimmed
                      ? 4.5
                      : hasAnyHighlightFilter
                      ? 7.5
                      : 5.8;

                    const showLabel =
                      isSelected ||
                      (!dimmed &&
                        (showAllLabels ||
                          (tierFilter !== "전체" && highlighted) ||
                          DEFAULT_VISIBLE_LABELS.has(payload.slug)));

                    return (
                      <g className="cursor-pointer">
                        {/* 모바일 터치 영역 확대 */}
                        <circle cx={cx} cy={cy} r={16} fill="transparent" />

                        {/* 2클릭 선택 시 외곽 강조 링 */}
                        {isSelected && (
                          <circle
                            cx={cx}
                            cy={cy}
                            r={13.5}
                            fill={baseColor}
                            fillOpacity={0.16}
                            stroke="#0f172a"
                            strokeWidth={2}
                          />
                        )}

                        {/* 실제 노드 */}
                        <circle
                          cx={cx}
                          cy={cy}
                          r={radius}
                          fill={fillColor}
                          fillOpacity={fillOpacity}
                          stroke={
                            dimmed
                              ? "transparent"
                              : hasAnyHighlightFilter && !isSelected
                              ? "#0f172a"
                              : "#ffffff"
                          }
                          strokeWidth={
                            hasAnyHighlightFilter && !dimmed && !isSelected
                              ? 1.2
                              : 1.6
                          }
                        />

                        {/* 라벨 */}
                        {showLabel && (
                          <text
                            x={cx}
                            y={cy - (isSelected ? 16 : radius + 4)}
                            textAnchor="middle"
                            fill={isSelected ? "#0f172a" : "#334155"}
                            fontSize={isSelected ? 12 : 10}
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
                  {universities.map((entry) => (
                    <Cell key={entry.slug} fill={TIER_COLORS[entry.tier]} />
                  ))}
                </Scatter>
              </ScatterChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* 그래프 2클릭 간편 비교 카드 (따봉/안따봉 복원) */}
        <div className="border-t border-slate-200 bg-slate-50/80 p-4 sm:p-5">
          {selectedUnis.length === 0 && (
            <p className="py-1 text-center text-xs font-medium text-slate-500 sm:text-sm">
              대학 2개를 클릭해 비교
            </p>
          )}

          {selectedUnis.length === 1 && uniA && (
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2 text-sm">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 bg-white px-3 py-1 font-bold text-slate-900 shadow-xs">
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: TIER_COLORS[uniA.tier] }}
                  />
                  1. {uniA.name}
                  <span className="text-xs font-normal text-slate-500">
                    ({TIER_LABELS[uniA.tier]} · #{uniA.rank})
                  </span>
                </span>
                <CompactVoteButtons slug={uniA.slug} universityName={uniA.name} />
                <span className="text-xs text-slate-500">1곳 더 선택</span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedSlugs([])}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-100"
              >
                <X className="h-3.5 w-3.5" />
                선택 해제
              </button>
            </div>
          )}

          {selectedUnis.length === 2 && uniA && uniB && (
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-sm font-bold text-slate-900">1:1 비교</h2>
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
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-slate-900 text-[11px] font-bold text-white">
                              {idx + 1}
                            </span>
                            <span
                              className={`rounded-full border px-2 py-0.5 text-[11px] font-semibold ${TIER_BADGE_CLASSES[u.tier]}`}
                            >
                              {TIER_LABELS[u.tier]}
                            </span>
                            <span
                              className={`text-xs font-semibold tabular-nums ${
                                rankHigher ? "text-blue-700" : "text-slate-500"
                              }`}
                            >
                              #{u.rank} (상위 {u.nationalPercentile}%)
                            </span>
                          </div>
                          <h3 className="mt-1.5 text-lg font-bold text-slate-900">
                            {u.name}
                          </h3>
                          <p className="text-[11px] text-slate-500">{u.city}</p>
                        </div>

                        <Link
                          href={`/univ/${u.slug}`}
                          className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100"
                        >
                          상세
                          <ExternalLink className="h-3 w-3" />
                        </Link>
                      </div>

                      <div className="mt-3 grid grid-cols-3 gap-2 border-t border-slate-100 pt-3">
                        <div className="rounded-lg bg-slate-50 px-2.5 py-2 text-center">
                          <span className="block text-[10px] font-medium text-slate-500">
                            인풋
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
                            아웃풋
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
                            차이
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

                      <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-2.5">
                        <span className="text-[11px] font-medium text-slate-500">
                          공감·비공감
                        </span>
                        <CompactVoteButtons
                          slug={u.slug}
                          universityName={u.name}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 50개교 순위 테이블 */}
      <section className="panel overflow-hidden" aria-label="대학 순위 목록">
        <div className="border-b border-slate-100 p-4 sm:p-5">
          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                id="univ-search-input"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="대학명, 지역 검색"
                className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-sm text-slate-900 outline-none transition-colors placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-500/15"
              />
            </div>

            <div className="flex items-center gap-2">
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

              {hasAnyHighlightFilter && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-600 hover:bg-slate-50"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  초기화
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] border-collapse text-left text-sm">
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
                <th className="px-3 py-3">전국 상위 %</th>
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
                <th className="px-3 py-3 text-center">공감</th>
                <th className="px-4 py-3 text-center">상세</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {tableRows.map((u) => {
                const isChecked = selectedSlugs.includes(u.slug);
                const dimmedRow = tierFilter !== "전체" && u.tier !== tierFilter;
                const diff = u.outputScore - u.inputScore;

                return (
                  <tr
                    key={u.slug}
                    className={`transition-opacity hover:bg-slate-50/90 ${
                      isChecked ? "bg-blue-50/40" : ""
                    } ${dimmedRow && !isChecked ? "opacity-35" : ""}`}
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
                        className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-semibold ${TIER_BADGE_CLASSES[u.tier]}`}
                      >
                        <span
                          className="h-1.5 w-1.5 rounded-full"
                          style={{ backgroundColor: TIER_COLORS[u.tier] }}
                        />
                        {TIER_LABELS[u.tier]}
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
                    <td className="px-3 py-3 text-center">
                      <CompactVoteButtons
                        slug={u.slug}
                        universityName={u.name}
                      />
                    </td>
                    <td className="px-4 py-3 text-center">
                      <Link
                        href={`/univ/${u.slug}`}
                        className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50"
                      >
                        보기
                        <ExternalLink className="h-3 w-3" />
                      </Link>
                    </td>
                  </tr>
                );
              })}
              {tableRows.length === 0 && (
                <tr>
                  <td
                    colSpan={11}
                    className="px-4 py-10 text-center text-sm text-slate-500"
                  >
                    검색 결과 없음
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
