"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeftRight } from "lucide-react";
import type { University } from "@/lib/types";

interface CompareSelectorProps {
  universities: University[];
  slugA: string;
  slugB: string;
}

export function CompareSelector({
  universities,
  slugA,
  slugB,
}: CompareSelectorProps) {
  const router = useRouter();
  const [a, setA] = useState(slugA);
  const [b, setB] = useState(slugB);

  const navigate = (nextA: string, nextB: string) => {
    if (nextA && nextB && nextA !== nextB) {
      router.push(`/compare/${nextA}-vs-${nextB}`);
    }
  };

  return (
    <div className="panel p-4 sm:p-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-1 flex-col gap-2 sm:flex-row sm:items-center">
          <select
            aria-label="첫 번째 비교 대학 선택"
            value={a}
            onChange={(e) => {
              const val = e.target.value;
              setA(val);
              navigate(val, b);
            }}
            className="w-full rounded-lg border border-blue-200 bg-blue-50/50 px-3 py-2 text-sm font-semibold text-blue-900 outline-none focus:border-blue-500 sm:max-w-[240px]"
          >
            {universities.map((u) => (
              <option key={u.slug} value={u.slug} disabled={u.slug === b}>
                #{u.rank} {u.name}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={() => {
              setA(b);
              setB(a);
              navigate(b, a);
            }}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center self-center rounded-full border border-slate-200 bg-white text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900"
            title="비교 대상 위치 바꾸기"
          >
            <ArrowLeftRight className="h-4 w-4" />
          </button>

          <select
            aria-label="두 번째 비교 대학 선택"
            value={b}
            onChange={(e) => {
              const val = e.target.value;
              setB(val);
              navigate(a, val);
            }}
            className="w-full rounded-lg border border-teal-200 bg-teal-50/50 px-3 py-2 text-sm font-semibold text-teal-900 outline-none focus:border-teal-500 sm:max-w-[240px]"
          >
            {universities.map((u) => (
              <option key={u.slug} value={u.slug} disabled={u.slug === a}>
                #{u.rank} {u.name}
              </option>
            ))}
          </select>
        </div>

        <p className="text-xs text-slate-500">
          30개교 중 원하는 두 대학을 선택하면 즉시 비교합니다.
        </p>
      </div>
    </div>
  );
}
