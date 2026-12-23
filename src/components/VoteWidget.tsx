"use client";

import React from "react";
import { useVote } from "@/lib/use-vote";

interface VoteWidgetProps {
  slug: string;
  universityName: string;
  initialUp: number;
  initialDown: number;
}

export function VoteWidget({
  slug,
  universityName,
  initialUp,
  initialDown,
}: VoteWidgetProps) {
  const { up, down, userVote, submitting, vote } = useVote(
    slug,
    initialUp,
    initialDown
  );

  const total = up + down;
  const upRatio = total > 0 ? Math.round((up / total) * 100) : 50;

  return (
    <div className="panel p-5 sm:p-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h3 className="text-base font-bold text-slate-900">
            {universityName} 공감 · 비공감
          </h3>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            disabled={submitting}
            onClick={() => vote("up")}
            aria-pressed={userVote === "up"}
            className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition-all ${
              userVote === "up"
                ? "border-blue-600 bg-blue-600 text-white shadow-sm"
                : "border-slate-200 bg-white text-slate-800 hover:border-blue-300 hover:bg-blue-50"
            }`}
          >
            <span aria-hidden="true">👍</span>
            <span className="tabular-nums">{up.toLocaleString("ko-KR")}</span>
          </button>

          <button
            type="button"
            disabled={submitting}
            onClick={() => vote("down")}
            aria-pressed={userVote === "down"}
            className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition-all ${
              userVote === "down"
                ? "border-slate-800 bg-slate-800 text-white shadow-sm"
                : "border-slate-200 bg-white text-slate-800 hover:border-slate-300 hover:bg-slate-100"
            }`}
          >
            <span aria-hidden="true">👎</span>
            <span className="tabular-nums">{down.toLocaleString("ko-KR")}</span>
          </button>
        </div>
      </div>

      <div className="mt-4">
        <div className="mb-1.5 flex items-center justify-between text-xs">
          <span className="font-medium text-blue-700 tabular-nums">
            👍 {upRatio}%
          </span>
          <span className="text-slate-500 tabular-nums">
            총 {total.toLocaleString("ko-KR")}표
          </span>
        </div>
        <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full rounded-full bg-blue-600 transition-all duration-300"
            style={{ width: `${upRatio}%` }}
          />
        </div>
      </div>
    </div>
  );
}
