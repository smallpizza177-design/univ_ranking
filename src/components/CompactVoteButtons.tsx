"use client";

import React from "react";
import { useVote } from "@/lib/use-vote";

interface CompactVoteButtonsProps {
  slug: string;
  universityName: string;
}

export function CompactVoteButtons({
  slug,
  universityName,
}: CompactVoteButtonsProps) {
  const { up, down, userVote, submitting, vote } = useVote(slug);

  return (
    <div
      className="inline-flex items-center gap-1"
      role="group"
      aria-label={`${universityName} 공감·비공감`}
    >
      <button
        type="button"
        disabled={submitting}
        onClick={(e) => {
          e.stopPropagation();
          vote("up");
        }}
        aria-pressed={userVote === "up"}
        aria-label={`${universityName} 따봉`}
        className={`inline-flex items-center gap-1 rounded-md border px-1.5 py-0.5 text-[11px] font-semibold transition-colors tabular-nums ${
          userVote === "up"
            ? "border-blue-600 bg-blue-600 text-white"
            : "border-slate-200 bg-white text-slate-700 hover:border-blue-300 hover:bg-blue-50"
        }`}
      >
        <span aria-hidden="true">👍</span>
        <span>{up}</span>
      </button>

      <button
        type="button"
        disabled={submitting}
        onClick={(e) => {
          e.stopPropagation();
          vote("down");
        }}
        aria-pressed={userVote === "down"}
        aria-label={`${universityName} 안따봉`}
        className={`inline-flex items-center gap-1 rounded-md border px-1.5 py-0.5 text-[11px] font-semibold transition-colors tabular-nums ${
          userVote === "down"
            ? "border-slate-800 bg-slate-800 text-white"
            : "border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-100"
        }`}
      >
        <span aria-hidden="true">👎</span>
        <span>{down}</span>
      </button>
    </div>
  );
}
