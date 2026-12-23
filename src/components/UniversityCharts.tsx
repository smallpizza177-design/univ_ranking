"use client";

import React from "react";
import {
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  Legend,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceLine,
} from "recharts";

export interface RadarDatum {
  metric: string;
  university: number;
  average: number;
}

export interface DiffBarDatum {
  metric: string;
  diff: number;
  university: number;
  average: number;
}

interface UniversityChartsProps {
  shortName: string;
  radarData: RadarDatum[];
  diffData: DiffBarDatum[];
}

export function UniversityCharts({
  shortName,
  radarData,
  diffData,
}: UniversityChartsProps) {
  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
      <div className="panel p-5 sm:p-6">
        <h3 className="text-base font-bold text-slate-900">
          50개교 평균 대비 역량 프로필
        </h3>
        <p className="mt-0.5 text-xs text-slate-500">
          6대 핵심 지표를 20~100점 기준으로 정규화한 결과입니다 (등록금은 낮을수록 고득점).
        </p>
        <div className="mt-4 h-[320px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart data={radarData} outerRadius="72%">
              <PolarGrid stroke="#e2e8f0" />
              <PolarAngleAxis
                dataKey="metric"
                tick={{ fontSize: 12, fill: "#334155", fontWeight: 500 }}
              />
              <PolarRadiusAxis
                angle={30}
                domain={[0, 100]}
                tick={{ fontSize: 10, fill: "#94a3b8" }}
              />
              <Radar
                name={shortName}
                dataKey="university"
                stroke="#1d4ed8"
                fill="#1d4ed8"
                fillOpacity={0.22}
                strokeWidth={2}
              />
              <Radar
                name="50개교 평균"
                dataKey="average"
                stroke="#64748b"
                fill="#94a3b8"
                fillOpacity={0.12}
                strokeWidth={1.5}
                strokeDasharray="4 4"
              />
              <Legend wrapperStyle={{ fontSize: "12px", paddingTop: "8px" }} />
              <Tooltip
                contentStyle={{
                  borderRadius: "10px",
                  border: "1px solid #e2e8f0",
                  fontSize: "12px",
                }}
              />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="panel p-5 sm:p-6">
        <h3 className="text-base font-bold text-slate-900">
          평균 대비 정규화 점수 차이
        </h3>
        <p className="mt-0.5 text-xs text-slate-500">
          0 기준선보다 오른쪽(+)이면 50개교 평균 대비 강점, 왼쪽(-)이면 보완 영역입니다.
        </p>
        <div className="mt-4 h-[320px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={diffData}
              layout="vertical"
              margin={{ top: 8, right: 24, bottom: 8, left: 16 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" horizontal={false} />
              <XAxis
                type="number"
                domain={[-50, 50]}
                tick={{ fontSize: 11, fill: "#64748b" }}
                tickFormatter={(v) => (v > 0 ? `+${v}` : String(v))}
              />
              <YAxis
                type="category"
                dataKey="metric"
                width={68}
                tick={{ fontSize: 12, fill: "#334155", fontWeight: 500 }}
              />
              <ReferenceLine x={0} stroke="#475569" strokeWidth={1.5} />
              <Tooltip
                contentStyle={{
                  borderRadius: "10px",
                  border: "1px solid #e2e8f0",
                  fontSize: "12px",
                }}
                formatter={(value: unknown) => {
                  const n = Number(value);
                  return [`${n > 0 ? "+" : ""}${n.toFixed(1)}점`, "평균 대비"];
                }}
              />
              <Bar
                dataKey="diff"
                name="평균 대비 차이"
                radius={[4, 4, 4, 4]}
                fill="#1d4ed8"
                barSize={20}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
