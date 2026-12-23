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
} from "recharts";

export interface CompareChartDatum {
  metric: string;
  a: number;
  b: number;
}

interface CompareChartsProps {
  nameA: string;
  nameB: string;
  data: CompareChartDatum[];
}

export function CompareCharts({ nameA, nameB, data }: CompareChartsProps) {
  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
      <div className="panel p-5 sm:p-6">
        <h3 className="text-base font-bold text-slate-900">
          6대 핵심 영역 오버레이 비교
        </h3>
        <p className="mt-0.5 text-xs text-slate-500">
          30개교 기준 20~100점 정규화 점수입니다 (등록금은 낮을수록 높은 점수).
        </p>
        <div className="mt-4 h-[340px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart data={data} outerRadius="72%">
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
                name={nameA}
                dataKey="a"
                stroke="#1d4ed8"
                fill="#1d4ed8"
                fillOpacity={0.22}
                strokeWidth={2}
              />
              <Radar
                name={nameB}
                dataKey="b"
                stroke="#0f766e"
                fill="#0f766e"
                fillOpacity={0.2}
                strokeWidth={2}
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
          영역별 정규화 점수 막대 비교
        </h3>
        <p className="mt-0.5 text-xs text-slate-500">
          각 지표에서 어느 대학이 상대적으로 우위인지 직관적으로 비교합니다.
        </p>
        <div className="mt-4 h-[340px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={data}
              margin={{ top: 12, right: 16, bottom: 8, left: 0 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
              <XAxis
                dataKey="metric"
                tick={{ fontSize: 11, fill: "#334155", fontWeight: 500 }}
              />
              <YAxis
                domain={[0, 100]}
                tick={{ fontSize: 11, fill: "#64748b" }}
              />
              <Tooltip
                contentStyle={{
                  borderRadius: "10px",
                  border: "1px solid #e2e8f0",
                  fontSize: "12px",
                }}
              />
              <Legend wrapperStyle={{ fontSize: "12px", paddingTop: "8px" }} />
              <Bar
                dataKey="a"
                name={nameA}
                fill="#1d4ed8"
                radius={[4, 4, 0, 0]}
                barSize={18}
              />
              <Bar
                dataKey="b"
                name={nameB}
                fill="#0f766e"
                radius={[4, 4, 0, 0]}
                barSize={18}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
