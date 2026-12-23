"use client";

import React, { useMemo, useState } from "react";
import type { InternationalUniversityRecord } from "@/data/international-universities";
import type { StudyDictionary } from "@/data/study-korea-i18n";

interface KoreaUniversityMapProps {
  universities: InternationalUniversityRecord[];
  selectedSlug: string | null;
  onSelect: (uni: InternationalUniversityRecord) => void;
  dict: StudyDictionary;
}

// SVG projection bounding box covering South Korea + Jeju Island
const SVG_W = 360;
const SVG_H = 440;
const LNG_MIN = 125.6;
const LNG_MAX = 129.9;
const LAT_MIN = 33.0;
const LAT_MAX = 38.4;

function project(lat: number, lng: number): [number, number] {
  const x = ((lng - LNG_MIN) / (LNG_MAX - LNG_MIN)) * (SVG_W - 44) + 22;
  const y = ((LAT_MAX - lat) / (LAT_MAX - LAT_MIN)) * (SVG_H - 44) + 22;
  return [x, y];
}

// Lightweight South Korea mainland & Jeju outline expressed in approximate [lat, lng]
const MAINLAND_LATLNG: Array<[number, number]> = [
  [37.98, 126.68],
  [38.28, 127.08],
  [38.3, 127.78],
  [38.6, 128.36],
  [38.06, 128.66],
  [37.65, 129.06],
  [37.24, 129.36],
  [36.74, 129.46],
  [36.05, 129.56],
  [35.42, 129.36],
  [35.1, 129.06],
  [34.86, 128.62],
  [34.82, 128.08],
  [34.72, 127.64],
  [34.48, 127.08],
  [34.34, 126.58],
  [34.62, 126.32],
  [35.06, 126.34],
  [35.48, 126.42],
  [35.98, 126.62],
  [36.34, 126.5],
  [36.72, 126.18],
  [37.02, 126.66],
  [37.42, 126.62],
  [37.74, 126.42],
];

const JEJU_LATLNG: Array<[number, number]> = [
  [33.54, 126.52],
  [33.52, 126.86],
  [33.36, 126.92],
  [33.24, 126.66],
  [33.24, 126.32],
  [33.36, 126.18],
];

function toPolygonPoints(coords: Array<[number, number]>): string {
  return coords
    .map(([lat, lng]) => {
      const [x, y] = project(lat, lng);
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(" ");
}

export function KoreaUniversityMap({
  universities,
  selectedSlug,
  onSelect,
  dict,
}: KoreaUniversityMapProps) {
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);

  const mainlandPoints = useMemo(() => toPolygonPoints(MAINLAND_LATLNG), []);
  const jejuPoints = useMemo(() => toPolygonPoints(JEJU_LATLNG), []);

  const activeUni = useMemo(() => {
    const targetSlug = hoveredSlug ?? selectedSlug;
    return universities.find((u) => u.slug === targetSlug) ?? null;
  }, [universities, hoveredSlug, selectedSlug]);

  const [ulX, ulY] = project(37.48, 130.86);
  const clampedUlX = Math.min(SVG_W - 14, ulX);

  const regionText = (region: InternationalUniversityRecord["region"]) => {
    if (region === "seoul") return dict.filters.seoul;
    if (region === "metro") return dict.filters.metro;
    return dict.filters.regional;
  };

  return (
    <div className="hanji-card flex flex-col overflow-hidden">
      <div className="flex items-start justify-between gap-3 border-b border-[#E5E0D5] px-5 py-4">
        <div>
          <h2 className="text-base font-bold text-[#1F2421]">{dict.map.title}</h2>
          <p className="mt-0.5 text-xs text-[#5B605C]">{dict.map.subtitle}</p>
        </div>
        <div className="flex shrink-0 items-center gap-3 text-[11px] font-medium text-[#4A504C]">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#3D7A74]" />
            {dict.filters.public}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#2B4C7E]" />
            {dict.filters.private}
          </span>
        </div>
      </div>

      <div className="relative flex flex-1 flex-col items-center justify-center bg-[#F6F2EA] px-4 py-5">
        <svg
          viewBox={`0 0 ${SVG_W} ${SVG_H}`}
          className="h-[340px] w-full max-w-[320px] select-none sm:h-[380px]"
          role="img"
          aria-label={dict.map.title}
        >
          {/* Mainland & Jeju silhouettes */}
          <polygon
            points={mainlandPoints}
            fill="#EDE8DC"
            stroke="#CFC7B6"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <polygon
            points={jejuPoints}
            fill="#EDE8DC"
            stroke="#CFC7B6"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          {/* Ulleungdo reference dot */}
          <circle cx={clampedUlX} cy={ulY} r={2.2} fill="#CFC7B6" />

          {/* Subtle region labels */}
          <text
            x={project(37.56, 126.97)[0] - 28}
            y={project(37.56, 126.97)[1] - 10}
            fontSize="9.5"
            fill="#767268"
            fontWeight="600"
          >
            Seoul
          </text>
          <text
            x={project(35.18, 129.07)[0] - 14}
            y={project(35.18, 129.07)[1] + 18}
            fontSize="9.5"
            fill="#767268"
            fontWeight="600"
          >
            Busan
          </text>
          <text
            x={project(33.36, 126.55)[0]}
            y={project(33.36, 126.55)[1] + 22}
            textAnchor="middle"
            fontSize="9"
            fill="#767268"
            fontWeight="600"
          >
            Jeju
          </text>

          {/* University markers */}
          {universities.map((u) => {
            const [cx, cy] = project(u.lat, u.lng);
            const isSelected = selectedSlug === u.slug;
            const isHovered = hoveredSlug === u.slug;
            const fill = isSelected
              ? "#B84A39"
              : u.establishment === "public"
              ? "#3D7A74"
              : "#2B4C7E";

            return (
              <g
                key={u.slug}
                className="cursor-pointer"
                onMouseEnter={() => setHoveredSlug(u.slug)}
                onMouseLeave={() => setHoveredSlug(null)}
                onClick={() => onSelect(u)}
              >
                <circle cx={cx} cy={cy} r={10} fill="transparent" />
                {(isSelected || isHovered) && (
                  <circle
                    cx={cx}
                    cy={cy}
                    r={isSelected ? 9 : 7.5}
                    fill={fill}
                    fillOpacity={0.2}
                    stroke={fill}
                    strokeWidth={1.2}
                  />
                )}
                <circle
                  cx={cx}
                  cy={cy}
                  r={isSelected ? 5.2 : isHovered ? 4.8 : 3.6}
                  fill={fill}
                  stroke="#FAF8F3"
                  strokeWidth={1.2}
                  fillOpacity={isSelected || isHovered ? 1 : 0.85}
                />
              </g>
            );
          })}
        </svg>

        {/* Compact info footer inside map */}
        <div className="mt-3 w-full rounded-lg border border-[#E5E0D5] bg-[#FFFDF9] px-4 py-3">
          {activeUni ? (
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span
                    className={`h-2 w-2 shrink-0 rounded-full ${
                      selectedSlug === activeUni.slug
                        ? "bg-[#B84A39]"
                        : activeUni.establishment === "public"
                        ? "bg-[#3D7A74]"
                        : "bg-[#2B4C7E]"
                    }`}
                  />
                  <span className="truncate text-sm font-bold text-[#1F2421]">
                    {activeUni.nameEn}
                  </span>
                </div>
                <p className="mt-0.5 text-xs text-[#5B605C]">
                  {activeUni.nameKo} · {regionText(activeUni.region)} ·{" "}
                  {activeUni.establishment === "public"
                    ? dict.filters.public
                    : dict.filters.private}
                </p>
              </div>
              <div className="text-right">
                <span className="block text-[10px] font-medium text-[#6B706C]">
                  {dict.map.avgTuition}
                </span>
                <span className="text-sm font-bold text-[#2B4C7E] tabular-nums">
                  ₩{activeUni.annualTuitionKRW.toLocaleString("en-US")}{" "}
                  <span className="text-[11px] font-normal text-[#5B605C]">
                    {dict.map.tuitionUnit}
                  </span>
                </span>
              </div>
            </div>
          ) : (
            <p className="text-center text-xs text-[#6B706C]">
              {dict.map.clickHint}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
