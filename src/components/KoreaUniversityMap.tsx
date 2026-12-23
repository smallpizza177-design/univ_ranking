"use client";

import React, { useMemo, useState } from "react";
import koreaMapData from "@/data/korea-provinces-svg.json";
import type { InternationalUniversityRecord } from "@/data/international-universities";
import type { StudyDictionary, StudyRegion } from "@/data/study-korea-i18n";

interface KoreaUniversityMapProps {
  universities: InternationalUniversityRecord[];
  selectedSlug: string | null;
  activeRegion: StudyRegion | "all";
  onSelect: (uni: InternationalUniversityRecord) => void;
  dict: StudyDictionary;
}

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

export function KoreaUniversityMap({
  universities,
  selectedSlug,
  activeRegion,
  onSelect,
  dict,
}: KoreaUniversityMapProps) {
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);

  const activeUni = useMemo(() => {
    const targetSlug = hoveredSlug ?? selectedSlug;
    return universities.find((u) => u.slug === targetSlug) ?? null;
  }, [universities, hoveredSlug, selectedSlug]);

  const metroUniversities = useMemo(
    () =>
      universities.filter((u) => u.region === "seoul" || u.region === "metro"),
    [universities]
  );

  const mainViewBox = getRegionViewBox(activeRegion);
  const showInset = activeRegion === "all" || activeRegion === "regional";
  const markerRadius =
    activeRegion === "seoul" ? 1.8 : activeRegion === "metro" ? 3.2 : 4.2;

  const renderMarker = (
    u: InternationalUniversityRecord,
    r: number,
    hitR: number
  ) => {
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
        <circle cx={cx} cy={cy} r={hitR} fill="transparent" />
        {(isSelected || isHovered) && (
          <circle
            cx={cx}
            cy={cy}
            r={r * 2}
            fill={fill}
            fillOpacity={0.18}
            stroke={fill}
            strokeWidth={Math.max(0.6, r * 0.25)}
          />
        )}
        <circle
          cx={cx}
          cy={cy}
          r={isSelected ? r * 1.35 : isHovered ? r * 1.2 : r}
          fill={fill}
          stroke="#FFFFFF"
          strokeWidth={Math.max(0.55, r * 0.28)}
          fillOpacity={isSelected || isHovered ? 1 : 0.86}
        />
      </g>
    );
  };

  return (
    <div className="panel flex h-full flex-col justify-between p-6 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-lg font-bold tracking-tight text-[#1F2421]">
          {dict.map.title}
        </h2>
        <div className="flex items-center gap-4 text-xs font-medium text-[#525854]">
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

      <div className="my-6 grid flex-1 grid-cols-1 items-center gap-6 sm:grid-cols-[1fr_190px]">
        <div className="flex items-center justify-center">
          <svg
            viewBox={mainViewBox}
            className="h-[380px] w-full max-w-[340px] select-none sm:h-[480px]"
            role="img"
            aria-label={dict.map.title}
          >
            {koreaMapData.provinces.map((prov) => {
              const isCapital = CAPITAL_CODES.has(prov.code);
              return (
                <path
                  key={prov.code}
                  d={prov.d}
                  fill={isCapital && activeRegion === "all" ? "#E7E2D6" : "#F1EDE4"}
                  stroke="#D3CCBC"
                  strokeWidth={
                    activeRegion === "seoul"
                      ? 0.4
                      : activeRegion === "metro"
                      ? 0.65
                      : 0.9
                  }
                  strokeLinejoin="round"
                />
              );
            })}

            {activeRegion === "all" && (
              <rect
                x={METRO_BOX.x}
                y={METRO_BOX.y}
                width={METRO_BOX.w}
                height={METRO_BOX.h}
                fill="none"
                stroke="#2B4C7E"
                strokeWidth={1.1}
                strokeDasharray="3 2"
                strokeOpacity={0.55}
              />
            )}

            {universities.map((u) =>
              renderMarker(
                u,
                markerRadius,
                activeRegion === "seoul" ? 5 : activeRegion === "metro" ? 7 : 9
              )
            )}
          </svg>
        </div>

        {showInset && (
          <div className="rounded-2xl bg-[#FAF8F3] p-3.5">
            <div className="mb-2 flex items-center justify-between text-[11px] font-semibold text-[#2B4C7E]">
              <span>
                {dict.filters.seoul} · {dict.filters.metro}
              </span>
              <span className="text-[#757975] tabular-nums">
                {metroUniversities.length}
              </span>
            </div>
            <svg
              viewBox={`${METRO_BOX.x} ${METRO_BOX.y} ${METRO_BOX.w} ${METRO_BOX.h}`}
              className="h-[175px] w-full rounded-xl bg-[#F2EEE5] sm:h-[205px]"
              aria-label="Seoul and Metropolitan Area inset map"
            >
              {koreaMapData.provinces.map((prov) => (
                <path
                  key={prov.code}
                  d={prov.d}
                  fill={prov.code === "11" ? "#E2DDD0" : "#ECE7DC"}
                  stroke="#C9C1B0"
                  strokeWidth={0.55}
                  strokeLinejoin="round"
                />
              ))}
              {metroUniversities.map((u) => renderMarker(u, 2.4, 5.5))}
            </svg>
          </div>
        )}
      </div>

      <div className="flex items-center justify-between gap-3 border-t border-[#1F2421]/6 pt-4 text-xs text-[#757975]">
        <span className="truncate font-medium text-[#1F2421]">
          {activeUni ? `${activeUni.nameEn} (${activeUni.nameKo})` : dict.map.clickHint}
        </span>
        <span className="shrink-0 text-[11px]">KOSTAT 2018</span>
      </div>
    </div>
  );
}
