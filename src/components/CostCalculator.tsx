"use client";

import React, { useState } from "react";
import fxRates from "@/data/fx-rates.json";
import type { InternationalUniversityRecord } from "@/data/international-universities";
import type { CurrencyCode, StudyDictionary } from "@/data/study-korea-i18n";

interface CostCalculatorProps {
  universities: InternationalUniversityRecord[];
  selectedSlug: string | null;
  onSelectUniversity: (slug: string | null) => void;
  annualTuition: number;
  setAnnualTuition: (v: number) => void;
  monthlyHousing: number;
  setMonthlyHousing: (v: number) => void;
  monthlyLiving: number;
  setMonthlyLiving: (v: number) => void;
  months: number;
  setMonths: (v: number) => void;
  dict: StudyDictionary;
}

type PresetId = "dorm" | "seoul" | "regional" | null;

const PRESETS = [
  { id: "dorm" as const, housing: 350000, living: 500000 },
  { id: "seoul" as const, housing: 750000, living: 650000 },
  { id: "regional" as const, housing: 450000, living: 500000 },
];

function formatConverted(krw: number, currency: CurrencyCode): string {
  const rate = fxRates.rates[currency];
  const converted = krw * rate;
  if (currency === "VND") {
    return `${Math.round(converted).toLocaleString("en-US")} VND`;
  }
  if (currency === "CNY") {
    return `¥${Math.round(converted).toLocaleString("en-US")} CNY`;
  }
  return `$${Math.round(converted).toLocaleString("en-US")} USD`;
}

export function CostCalculator({
  universities,
  selectedSlug,
  onSelectUniversity,
  annualTuition,
  setAnnualTuition,
  monthlyHousing,
  setMonthlyHousing,
  monthlyLiving,
  setMonthlyLiving,
  months,
  setMonths,
  dict,
}: CostCalculatorProps) {
  const [activePreset, setActivePreset] = useState<PresetId>("dorm");

  const safeTuition = Math.max(0, annualTuition);
  const safeHousing = Math.max(0, monthlyHousing);
  const safeLiving = Math.max(0, monthlyLiving);
  const safeHousingTotal = safeHousing * months;
  const safeLivingTotal = safeLiving * months;
  const totalKRW = safeTuition + (safeHousing + safeLiving) * months;

  const pctTuition = totalKRW > 0 ? Math.round((safeTuition / totalKRW) * 100) : 0;
  const pctHousing = totalKRW > 0 ? Math.round((safeHousingTotal / totalKRW) * 100) : 0;
  const pctLiving = Math.max(0, 100 - pctTuition - pctHousing);

  const applyPreset = (id: Exclude<PresetId, null>) => {
    const found = PRESETS.find((p) => p.id === id);
    if (!found) return;
    setActivePreset(id);
    setMonthlyHousing(found.housing);
    setMonthlyLiving(found.living);
  };

  const presetLabels: Record<Exclude<PresetId, null>, string> = {
    dorm: dict.calculator.presetDorm,
    seoul: dict.calculator.presetSeoulStudio,
    regional: dict.calculator.presetRegionalStudio,
  };

  return (
    <div className="panel flex flex-col gap-6 p-6 sm:p-7">
      {/* Large KPI Total */}
      <div className="space-y-2 border-b border-[#1F2421]/6 pb-5">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-[#757975]">
            {dict.calculator.title} · {months} mo
          </h2>
          <span className="text-[11px] font-medium text-[#757975] tabular-nums">
            Updated: {fxRates.updatedAt}
          </span>
        </div>

        <p className="text-3xl font-bold tracking-tight text-[#1F2421] tabular-nums sm:text-4xl">
          ₩{totalKRW.toLocaleString("en-US")}
        </p>
        <p className="text-xl font-semibold text-[#2B4C7E] tabular-nums">
          ≈ {formatConverted(totalKRW, dict.currency)}
        </p>

        <p className="pt-1 text-xs text-[#757975] tabular-nums">
          {dict.calculator.formulaText}
        </p>

        {/* Ratio bar */}
        <div className="flex h-2 w-full overflow-hidden rounded-full bg-[#F2EEE5] pt-0">
          <div className="bg-[#2B4C7E] transition-all" style={{ width: `${pctTuition}%` }} />
          <div className="bg-[#3D7A74] transition-all" style={{ width: `${pctHousing}%` }} />
          <div className="bg-[#B84A39] transition-all" style={{ width: `${pctLiving}%` }} />
        </div>

        <div className="flex flex-wrap items-center gap-4 pt-0.5 text-[11px] font-medium text-[#525854] tabular-nums">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#2B4C7E]" />
            {dict.calculator.breakdownTuition} {pctTuition}%
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#3D7A74]" />
            {dict.calculator.breakdownHousing} {pctHousing}%
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#B84A39]" />
            {dict.calculator.breakdownLiving} {pctLiving}%
          </span>
        </div>
      </div>

      {/* Controls */}
      <div className="space-y-4">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-[1.3fr_1fr]">
          <label className="block space-y-1.5">
            <span className="text-[11px] font-semibold text-[#525854]">
              {dict.calculator.selectUniversity}
            </span>
            <select
              value={selectedSlug ?? "custom"}
              onChange={(e) => {
                const val = e.target.value;
                if (val === "custom") {
                  onSelectUniversity(null);
                  return;
                }
                const found = universities.find((u) => u.slug === val);
                if (found) {
                  onSelectUniversity(found.slug);
                  setAnnualTuition(found.annualTuitionKRW);
                }
              }}
              className="w-full rounded-xl bg-[#FAF8F3] px-3 py-2.5 text-sm font-medium text-[#1F2421] outline-none ring-1 ring-inset ring-transparent transition-shadow focus:ring-[#2B4C7E]"
            >
              <option value="custom">{dict.calculator.customInputOption}</option>
              {universities.map((u) => (
                <option key={u.slug} value={u.slug}>
                  {u.nameEn}
                </option>
              ))}
            </select>
          </label>

          <div className="space-y-1.5">
            <span className="block text-[11px] font-semibold text-[#525854]">
              {dict.calculator.durationLabel}
            </span>
            <div className="grid grid-cols-2 gap-1.5 rounded-xl bg-[#FAF8F3] p-1">
              {([10, 12] as const).map((m) => {
                const active = months === m;
                return (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setMonths(m)}
                    className={`rounded-lg py-1.5 text-xs font-semibold transition-colors ${
                      active
                        ? "bg-[#3D7A74] text-white"
                        : "text-[#525854] hover:text-[#1F2421]"
                    }`}
                  >
                    {m} mo
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center justify-between gap-1">
            <span className="text-[11px] font-semibold text-[#525854]">
              {dict.calculator.presetLabel}
            </span>
            <span className="text-[10px] text-[#757975]">
              {dict.calculator.presetNotice}
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {PRESETS.map((p) => {
              const active = activePreset === p.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => applyPreset(p.id)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    active
                      ? "bg-[#2B4C7E] text-white"
                      : "bg-[#FAF8F3] text-[#525854] hover:bg-[#EEEAE0] hover:text-[#1F2421]"
                  }`}
                >
                  {presetLabels[p.id]}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <label className="block space-y-1">
            <span className="text-[11px] font-semibold text-[#525854]">
              {dict.calculator.annualTuition}
            </span>
            <input
              type="number"
              min={0}
              step={100000}
              value={annualTuition}
              onChange={(e) => {
                onSelectUniversity(null);
                setAnnualTuition(Number(e.target.value) || 0);
              }}
              className="w-full rounded-xl bg-[#FAF8F3] px-3 py-2 text-sm font-medium text-[#1F2421] tabular-nums outline-none ring-1 ring-inset ring-transparent focus:ring-[#2B4C7E]"
            />
          </label>

          <label className="block space-y-1">
            <span className="text-[11px] font-semibold text-[#525854]">
              {dict.calculator.monthlyHousing}
            </span>
            <input
              type="number"
              min={0}
              step={50000}
              value={monthlyHousing}
              onChange={(e) => {
                setActivePreset(null);
                setMonthlyHousing(Number(e.target.value) || 0);
              }}
              className="w-full rounded-xl bg-[#FAF8F3] px-3 py-2 text-sm font-medium text-[#1F2421] tabular-nums outline-none ring-1 ring-inset ring-transparent focus:ring-[#2B4C7E]"
            />
          </label>

          <label className="block space-y-1">
            <span className="text-[11px] font-semibold text-[#525854]">
              {dict.calculator.monthlyLiving}
            </span>
            <input
              type="number"
              min={0}
              step={50000}
              value={monthlyLiving}
              onChange={(e) => {
                setActivePreset(null);
                setMonthlyLiving(Number(e.target.value) || 0);
              }}
              className="w-full rounded-xl bg-[#FAF8F3] px-3 py-2 text-sm font-medium text-[#1F2421] tabular-nums outline-none ring-1 ring-inset ring-transparent focus:ring-[#2B4C7E]"
            />
          </label>
        </div>
      </div>
    </div>
  );
}
