"use client";

import React, { useEffect, useState } from "react";

interface VoteWidgetProps {
  slug: string;
  universityName: string;
  initialUp: number;
  initialDown: number;
}

type VoteChoice = "up" | "down" | null;

const STORAGE_KEY_PREFIX = "univ_ranking_vote_";
const COUNTS_KEY_PREFIX = "univ_ranking_vote_counts_";

export function VoteWidget({
  slug,
  universityName,
  initialUp,
  initialDown,
}: VoteWidgetProps) {
  const [up, setUp] = useState(initialUp);
  const [down, setDown] = useState(initialDown);
  const [userVote, setUserVote] = useState<VoteChoice>(null);
  const [submitting, setSubmitting] = useState(false);
  const [mode, setMode] = useState<"server" | "local">("server");

  useEffect(() => {
    let active = true;
    try {
      const savedVote = localStorage.getItem(`${STORAGE_KEY_PREFIX}${slug}`);
      if (savedVote === "up" || savedVote === "down") {
        setUserVote(savedVote);
      }
    } catch {
      // localStorage 접근 불가 환경 무시
    }

    fetch(`/api/votes?slug=${encodeURIComponent(slug)}`)
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error("fail"))))
      .then((data: { up: number; down: number }) => {
        if (!active) return;
        setUp(data.up);
        setDown(data.down);
        setMode("server");
      })
      .catch(() => {
        if (!active) return;
        setMode("local");
        try {
          const savedCounts = localStorage.getItem(`${COUNTS_KEY_PREFIX}${slug}`);
          if (savedCounts) {
            const parsed = JSON.parse(savedCounts) as { up: number; down: number };
            if (typeof parsed.up === "number" && typeof parsed.down === "number") {
              setUp(parsed.up);
              setDown(parsed.down);
            }
          }
        } catch {
          // ignore
        }
      });

    return () => {
      active = false;
    };
  }, [slug]);

  const handleVote = async (choice: "up" | "down") => {
    if (submitting) return;
    setSubmitting(true);

    const prevVote = userVote;
    const nextVote: VoteChoice = prevVote === choice ? null : choice;

    // 낙관적 업데이트
    let nextUp = up;
    let nextDown = down;
    if (prevVote === "up") nextUp = Math.max(0, nextUp - 1);
    if (prevVote === "down") nextDown = Math.max(0, nextDown - 1);
    if (nextVote === "up") nextUp += 1;
    if (nextVote === "down") nextDown += 1;

    setUp(nextUp);
    setDown(nextDown);
    setUserVote(nextVote);

    try {
      if (nextVote) {
        localStorage.setItem(`${STORAGE_KEY_PREFIX}${slug}`, nextVote);
      } else {
        localStorage.removeItem(`${STORAGE_KEY_PREFIX}${slug}`);
      }
      localStorage.setItem(
        `${COUNTS_KEY_PREFIX}${slug}`,
        JSON.stringify({ up: nextUp, down: nextDown })
      );
    } catch {
      // ignore
    }

    try {
      const res = await fetch("/api/votes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug, vote: choice, prevVote }),
      });
      if (res.ok) {
        const data = (await res.json()) as {
          up: number;
          down: number;
          userVote: VoteChoice;
        };
        setUp(data.up);
        setDown(data.down);
        setUserVote(data.userVote);
        setMode("server");
      } else {
        setMode("local");
      }
    } catch {
      setMode("local");
    } finally {
      setSubmitting(false);
    }
  };

  const total = up + down;
  const upRatio = total > 0 ? Math.round((up / total) * 100) : 50;

  return (
    <div className="panel p-5 sm:p-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h3 className="text-base font-bold text-slate-900">
            {universityName} 만족도·추천 투표
          </h3>
          <p className="mt-0.5 text-xs text-slate-500">
            이 대학의 지표와 이미지에 대한 의견을 남겨보세요.{" "}
            <span className="text-slate-400">
              ({mode === "server" ? "인메모리 API 연동" : "로컬 저장 폴백"} · 재투표/취소 가능)
            </span>
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            disabled={submitting}
            onClick={() => handleVote("up")}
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
            onClick={() => handleVote("down")}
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
            긍정 {upRatio}%
          </span>
          <span className="text-slate-500 tabular-nums">
            총 {total.toLocaleString("ko-KR")}표 참여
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
