"use client";

import React from "react";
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
  const safeTuition = Math.max(0, annualTuition);
  const safeHousingTotal = Math.max(0, monthlyHousing) * months;
  const safeLivingTotal = Math.max(0, monthlyLiving) * months;
  const totalKRW = safeTuition + safeHousingTotal + safeLivingTotal;

  const pctTuition = totalKRW > 0 ? Math.round((safeTuition / totalKRW) * 100) : 0;
  const pctHousing = totalKRW > 0 ? Math.round((safeHousingTotal / totalKRW) * 100) : 0;
  const pctLiving = Math.max(0, 100 - pctTuition - pctHousing);

  return (
    <div className="hanji-card flex flex-col overflow-hidden">
      <div className="border-b border-[#E5E0D5] px-5 py-4">
        <h2 className="text-base font-bold text-[#1F2421]">
          {dict.calculator.title}
        </h2>
        <p className="mt-0.5 text-xs text-[#5B605C]">
          {dict.calculator.subtitle}
        </p>
      </div>

      <div className="flex flex-1 flex-col justify-between gap-5 p-5">
        <div className="space-y-4">
          <label className="block space-y-1.5">
            <span className="text-xs font-semibold text-[#3C423E]">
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
              className="w-full rounded-lg border border-[#DCD6C8] bg-[#FAF8F3] px-3 py-2 text-sm text-[#1F2421] outline-none focus:border-[#2B4C7E]"
            >
              <option value="custom">{dict.calculator.customInputOption}</option>
              {universities.map((u) => (
                <option key={u.slug} value={u.slug}>
                  {u.nameEn} ({u.nameKo})
                </option>
              ))}
            </select>
          </label>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <label className="block space-y-1.5">
              <span className="text-xs font-semibold text-[#3C423E]">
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
                className="w-full rounded-lg border border-[#DCD6C8] bg-white px-3 py-2 text-sm text-[#1F2421] tabular-nums outline-none focus:border-[#2B4C7E]"
              />
            </label>

            <label className="block space-y-1.5">
              <span className="text-xs font-semibold text-[#3C423E]">
                {dict.calculator.monthsPerYear}
              </span>
              <input
                type="number"
                min={1}
                max={12}
                value={months}
                onChange={(e) =>
                  setMonths(Math.min(12, Math.max(1, Number(e.target.value) || 12)))
                }
                className="w-full rounded-lg border border-[#DCD6C8] bg-white px-3 py-2 text-sm text-[#1F2421] tabular-nums outline-none focus:border-[#2B4C7E]"
              />
            </label>

            <label className="block space-y-1.5">
              <span className="text-xs font-semibold text-[#3C423E]">
                {dict.calculator.monthlyHousing}
              </span>
              <input
                type="number"
                min={0}
                step={50000}
                value={monthlyHousing}
                onChange={(e) => setMonthlyHousing(Number(e.target.value) || 0)}
                className="w-full rounded-lg border border-[#DCD6C8] bg-white px-3 py-2 text-sm text-[#1F2421] tabular-nums outline-none focus:border-[#2B4C7E]"
              />
            </label>

            <label className="block space-y-1.5">
              <span className="text-xs font-semibold text-[#3C423E]">
                {dict.calculator.monthlyLiving}
              </span>
              <input
                type="number"
                min={0}
                step={50000}
                value={monthlyLiving}
                onChange={(e) => setMonthlyLiving(Number(e.target.value) || 0)}
                className="w-full rounded-lg border border-[#DCD6C8] bg-white px-3 py-2 text-sm text-[#1F2421] tabular-nums outline-none focus:border-[#2B4C7E]"
              />
            </label>
          </div>
        </div>

        {/* Summary total */}
        <div className="space-y-3 rounded-lg border border-[#E5E0D5] bg-[#F6F2EA] p-4">
          <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-end">
            <div>
              <span className="block text-[11px] font-semibold uppercase tracking-wide text-[#5B605C]">
                {dict.calculator.estimatedTotal}
              </span>
              <p className="mt-1 text-2xl font-bold tracking-tight text-[#1F2421] tabular-nums">
                ₩{totalKRW.toLocaleString("en-US")}{" "}
                <span className="text-xs font-medium text-[#5B605C]">
                  {dict.calculator.krwUnit}
                </span>
              </p>
            </div>
            <p className="text-lg font-bold text-[#2B4C7E] tabular-nums">
              ≈ {formatConverted(totalKRW, dict.currency)}
            </p>
          </div>

          <div className="flex h-2 w-full overflow-hidden rounded-full bg-[#E5E0D5]">
            <div
              className="bg-[#2B4C7E] transition-all"
              style={{ width: `${pctTuition}%` }}
            />
            <div
              className="bg-[#3D7A74] transition-all"
              style={{ width: `${pctHousing}%` }}
            />
            <div
              className="bg-[#B84A39] transition-all"
              style={{ width: `${pctLiving}%` }}
            />
          </div>

          <div className="grid grid-cols-3 gap-2 text-[11px]">
            <div>
              <span className="inline-flex items-center gap-1 font-medium text-[#4A504C]">
                <span className="h-2 w-2 rounded-full bg-[#2B4C7E]" />
                {dict.calculator.breakdownTuition}
              </span>
              <span className="block font-semibold text-[#1F2421] tabular-nums">
                {pctTuition}%
              </span>
            </div>
            <div>
              <span className="inline-flex items-center gap-1 font-medium text-[#4A504C]">
                <span className="h-2 w-2 rounded-full bg-[#3D7A74]" />
                {dict.calculator.breakdownHousing}
              </span>
              <span className="block font-semibold text-[#1F2421] tabular-nums">
                {pctHousing}%
              </span>
            </div>
            <div>
              <span className="inline-flex items-center gap-1 font-medium text-[#4A504C]">
                <span className="h-2 w-2 rounded-full bg-[#B84A39]" />
                {dict.calculator.breakdownLiving}
              </span>
              <span className="block font-semibold text-[#1F2421] tabular-nums">
                {pctLiving}%
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#E5E0D5] pt-2 text-[11px] text-[#6B706C]">
            <span>{dict.calculator.fxNote(fxRates.updatedAt)}</span>
            <span className="font-medium text-[#4A504C] tabular-nums">
              Updated: {fxRates.updatedAt}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
