import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowLeftRight } from "lucide-react";
import {
  METRIC_LIST,
  TYPE_BADGE_CLASSES,
  type MetricKey,
} from "@/lib/types";
import {
  POPULAR_COMPARE_PAIRS,
  UNIVERSITIES,
  normalizeMetric,
  parsePairSlug,
} from "@/lib/universities";
import {
  CompareCharts,
  type CompareChartDatum,
} from "@/components/CompareCharts";
import { CompareSelector } from "@/components/CompareSelector";

interface PageProps {
  params: Promise<{ pair: string }>;
}

const RADAR_KEYS: MetricKey[] = [
  "employmentRate",
  "researchIndex",
  "globalIndex",
  "educationCostPerStudent",
  "facultyRatio",
  "tuition",
];

export const dynamicParams = true;

export async function generateStaticParams() {
  return POPULAR_COMPARE_PAIRS.map((p) => ({ pair: p.pairSlug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { pair } = await params;
  const parsed = parsePairSlug(pair);
  if (!parsed) {
    return { title: "비교 대상을 찾을 수 없습니다" };
  }
  const [uniA, uniB] = parsed;
  return {
    title: `${uniA.name} vs ${uniB.name} 1:1 비교`,
    description: `${uniA.name}와 ${uniB.name}의 종합 점수, 취업률, 등록금, 1인당 교육비, 전임교원 확보율, 연구실적, 국제화 지수를 1:1 비교표와 차트로 분석합니다.`,
  };
}

export default async function ComparePage({ params }: PageProps) {
  const { pair } = await params;
  const parsed = parsePairSlug(pair);
  if (!parsed) {
    notFound();
  }

  const [uniA, uniB] = parsed;

  const labelMap: Partial<Record<MetricKey, string>> = {
    employmentRate: "취업률",
    researchIndex: "연구실적",
    globalIndex: "국제화",
    educationCostPerStudent: "1인당 교육비",
    facultyRatio: "교원 확보율",
    tuition: "등록금 부담↓",
  };

  const chartData: CompareChartDatum[] = RADAR_KEYS.map((key) => ({
    metric: labelMap[key] ?? key,
    a: normalizeMetric(key, uniA[key]),
    b: normalizeMetric(key, uniB[key]),
  }));

  // 지표별 우위 카운트
  let winsA = 0;
  let winsB = 0;
  METRIC_LIST.forEach((m) => {
    const valA = uniA[m.key];
    const valB = uniB[m.key];
    if (valA === valB) return;
    const aBetter = m.higherIsBetter ? valA > valB : valA < valB;
    if (aBetter) winsA += 1;
    else winsB += 1;
  });

  const otherPairs = POPULAR_COMPARE_PAIRS.filter(
    (p) =>
      p.pairSlug !== `${uniA.slug}-vs-${uniB.slug}` &&
      p.pairSlug !== `${uniB.slug}-vs-${uniA.slug}`
  ).slice(0, 4);

  return (
    <div className="space-y-6">
      <div>
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 transition-colors hover:text-slate-900"
        >
          <ArrowLeft className="h-4 w-4" />
          전체 랭킹으로 돌아가기
        </Link>
      </div>

      {/* 상단 요약 */}
      <section className="panel p-6 sm:p-8">
        <h1 className="text-center text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          {uniA.shortName} <span className="text-slate-300">vs</span> {uniB.shortName}
        </h1>
        <p className="mt-1.5 text-center text-sm text-slate-500">
          {METRIC_LIST.length}개 핵심 지표 기준 1:1 정밀 비교
        </p>

        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
          <Link
            href={`/univ/${uniA.slug}`}
            className="rounded-xl border border-blue-200 bg-blue-50/40 p-5 transition-colors hover:bg-blue-50/70"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <span className="rounded-full bg-blue-600 px-2 py-0.5 text-[11px] font-bold text-white tabular-nums">
                    #{uniA.rank}
                  </span>
                  <span
                    className={`rounded-full border px-2 py-0.5 text-[11px] font-medium ${TYPE_BADGE_CLASSES[uniA.type]}`}
                  >
                    {uniA.type}
                  </span>
                </div>
                <h2 className="mt-2 text-xl font-bold text-slate-900">
                  {uniA.name}
                </h2>
                <p className="text-xs text-slate-500">{uniA.city}</p>
              </div>
              <div className="text-right">
                <p className="text-xs text-slate-500">종합 점수</p>
                <p className="text-3xl font-bold text-blue-700 tabular-nums">
                  {uniA.overallScore.toFixed(1)}
                </p>
                <p className="mt-1 text-xs font-semibold text-blue-700">
                  {winsA}개 지표 우위
                </p>
              </div>
            </div>
          </Link>

          <Link
            href={`/univ/${uniB.slug}`}
            className="rounded-xl border border-teal-200 bg-teal-50/40 p-5 transition-colors hover:bg-teal-50/70"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <span className="rounded-full bg-teal-700 px-2 py-0.5 text-[11px] font-bold text-white tabular-nums">
                    #{uniB.rank}
                  </span>
                  <span
                    className={`rounded-full border px-2 py-0.5 text-[11px] font-medium ${TYPE_BADGE_CLASSES[uniB.type]}`}
                  >
                    {uniB.type}
                  </span>
                </div>
                <h2 className="mt-2 text-xl font-bold text-slate-900">
                  {uniB.name}
                </h2>
                <p className="text-xs text-slate-500">{uniB.city}</p>
              </div>
              <div className="text-right">
                <p className="text-xs text-slate-500">종합 점수</p>
                <p className="text-3xl font-bold text-teal-700 tabular-nums">
                  {uniB.overallScore.toFixed(1)}
                </p>
                <p className="mt-1 text-xs font-semibold text-teal-700">
                  {winsB}개 지표 우위
                </p>
              </div>
            </div>
          </Link>
        </div>
      </section>

      {/* 대학 조합 변경 드롭다운 */}
      <CompareSelector
        universities={UNIVERSITIES}
        slugA={uniA.slug}
        slugB={uniB.slug}
      />

      {/* 비교 차트 */}
      <CompareCharts
        nameA={uniA.shortName}
        nameB={uniB.shortName}
        data={chartData}
      />

      {/* 항목별 1:1 비교표 */}
      <section className="panel overflow-hidden" aria-labelledby="compare-table-heading">
        <div className="border-b border-slate-100 px-5 py-4 sm:px-6">
          <h2 id="compare-table-heading" className="text-lg font-bold text-slate-900">
            항목별 상세 비교표
          </h2>
          <p className="mt-0.5 text-xs text-slate-500">
            우위 지표가 강조 표시됩니다. 등록금은 낮을수록 유리한 항목으로 판정합니다.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px] border-collapse text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/80 text-xs font-semibold text-slate-600">
                <th className="px-5 py-3 text-right text-blue-700">
                  {uniA.shortName}
                </th>
                <th className="px-4 py-3 text-center">지표 항목</th>
                <th className="px-5 py-3 text-left text-teal-700">
                  {uniB.shortName}
                </th>
                <th className="px-4 py-3 text-right">격차 (A - B)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {METRIC_LIST.map((m) => {
                const valA = uniA[m.key];
                const valB = uniB[m.key];
                const diff = valA - valB;
                const aWins =
                  valA !== valB && (m.higherIsBetter ? valA > valB : valA < valB);
                const bWins =
                  valA !== valB && (m.higherIsBetter ? valB > valA : valB < valA);

                const maxVal = Math.max(valA, valB, 1);
                const widthA = Math.round((valA / maxVal) * 100);
                const widthB = Math.round((valB / maxVal) * 100);

                return (
                  <tr key={m.key} className="hover:bg-slate-50/60">
                    <td className="w-[30%] px-5 py-3.5 text-right">
                      <div className="flex flex-col items-end gap-1.5">
                        <span
                          className={`tabular-nums ${
                            aWins
                              ? "font-bold text-blue-700"
                              : "font-medium text-slate-600"
                          }`}
                        >
                          {aWins && (
                            <span className="mr-1.5 rounded bg-blue-100 px-1.5 py-0.5 text-[10px] font-bold text-blue-700">
                              우위
                            </span>
                          )}
                          {m.format(valA)}
                        </span>
                        <div className="h-1.5 w-full max-w-[160px] overflow-hidden rounded-full bg-slate-100">
                          <div
                            className="ml-auto h-full rounded-full bg-blue-600"
                            style={{ width: `${widthA}%` }}
                          />
                        </div>
                      </div>
                    </td>

                    <td className="w-[24%] px-4 py-3.5 text-center">
                      <span className="block text-sm font-semibold text-slate-900">
                        {m.label}
                      </span>
                      <span className="block text-[11px] text-slate-400">
                        {m.higherIsBetter ? "높을수록 유리" : "낮을수록 유리"}
                      </span>
                    </td>

                    <td className="w-[30%] px-5 py-3.5 text-left">
                      <div className="flex flex-col items-start gap-1.5">
                        <span
                          className={`tabular-nums ${
                            bWins
                              ? "font-bold text-teal-700"
                              : "font-medium text-slate-600"
                          }`}
                        >
                          {m.format(valB)}
                          {bWins && (
                            <span className="ml-1.5 rounded bg-teal-100 px-1.5 py-0.5 text-[10px] font-bold text-teal-700">
                              우위
                            </span>
                          )}
                        </span>
                        <div className="h-1.5 w-full max-w-[160px] overflow-hidden rounded-full bg-slate-100">
                          <div
                            className="h-full rounded-full bg-teal-600"
                            style={{ width: `${widthB}%` }}
                          />
                        </div>
                      </div>
                    </td>

                    <td className="w-[16%] px-4 py-3.5 text-right text-xs font-medium text-slate-500 tabular-nums">
                      {diff > 0 ? "+" : ""}
                      {m.key === "tuition" || m.key === "educationCostPerStudent"
                        ? `${Math.round(diff).toLocaleString("ko-KR")}${m.unit}`
                        : `${diff.toFixed(1)}${m.unit}`}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* 다른 인기 비교 */}
      <section className="space-y-3">
        <h2 className="text-lg font-bold text-slate-900">다른 인기 1:1 비교</h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {otherPairs.map((item) => (
            <Link
              key={item.pairSlug}
              href={`/compare/${item.pairSlug}`}
              className="panel group flex items-center justify-between px-4 py-3.5 transition-all hover:border-slate-300 hover:shadow-sm"
            >
              <span className="text-sm font-semibold text-slate-900 group-hover:text-blue-700">
                {item.label}
              </span>
              <ArrowLeftRight className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-blue-600" />
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
