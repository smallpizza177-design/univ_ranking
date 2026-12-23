import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink, MapPin, Calendar, Users } from "lucide-react";
import {
  GRADE_BADGE_CLASSES,
  GRADE_COLORS,
  GRADE_DESCRIPTIONS,
  GRADE_LABELS,
  METRIC_LIST,
  type MetricKey,
} from "@/lib/types";
import {
  UNIVERSITIES,
  getAllAverages,
  getPercentile,
  getUniversityBySlug,
  normalizeMetric,
} from "@/lib/universities";
import { getVotes } from "@/lib/vote-store";
import {
  UniversityCharts,
  type DiffBarDatum,
  type RadarDatum,
} from "@/components/UniversityCharts";
import { VoteWidget } from "@/components/VoteWidget";

interface PageProps {
  params: Promise<{ slug: string }>;
}

const RADAR_KEYS: MetricKey[] = [
  "inputScore",
  "outputScore",
  "employmentRate",
  "researchIndex",
  "globalIndex",
  "facultyRatio",
];

export async function generateStaticParams() {
  return UNIVERSITIES.map((u) => ({ slug: u.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const uni = getUniversityBySlug(slug);
  if (!uni) {
    return { title: "대학을 찾을 수 없습니다" };
  }
  return {
    title: `${uni.name} (${GRADE_LABELS[uni.grade]}) 인풋·아웃풋 분석`,
    description: `${uni.name}의 그룹군(${GRADE_LABELS[uni.grade]}), 종합 순위(#${uni.rank}), 인풋(${uni.inputScore}점) 및 아웃풋(${uni.outputScore}점) 지표를 확인하세요.`,
  };
}

export default async function UniversityDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const uni = getUniversityBySlug(slug);
  if (!uni) {
    notFound();
  }

  const averages = getAllAverages();
  const initialVotes = getVotes(uni.slug);
  const outInDiff = uni.outputScore - uni.inputScore;

  const radarData: RadarDatum[] = RADAR_KEYS.map((key) => {
    const labelMap: Partial<Record<MetricKey, string>> = {
      inputScore: "인풋",
      outputScore: "아웃풋",
      employmentRate: "취업률",
      researchIndex: "연구실적",
      globalIndex: "국제화",
      facultyRatio: "교원 확보",
    };
    return {
      metric: labelMap[key] ?? key,
      university: normalizeMetric(key, uni[key]),
      average: normalizeMetric(key, averages[key]),
    };
  });

  const diffData: DiffBarDatum[] = radarData.map((d) => ({
    metric: d.metric,
    university: d.university,
    average: d.average,
    diff: Math.round((d.university - d.average) * 10) / 10,
  }));

  return (
    <div className="space-y-6">
      <div>
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 transition-colors hover:text-slate-900"
        >
          <ArrowLeft className="h-4 w-4" />
          인풋–아웃풋 분포도로 돌아가기
        </Link>
      </div>

      {/* 대학 헤더 카드 (국립/사립 제거, 그룹군만 표시) */}
      <section className="panel p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-start">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-slate-900 px-2.5 py-0.5 text-xs font-bold text-white tabular-nums">
                종합 #{uni.rank}
              </span>
              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${GRADE_BADGE_CLASSES[uni.grade]}`}
              >
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: GRADE_COLORS[uni.grade] }}
                />
                {GRADE_LABELS[uni.grade]} · {GRADE_DESCRIPTIONS[uni.grade]}
              </span>
            </div>

            <div>
              <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                {uni.name}
              </h1>
              <p className="mt-0.5 text-sm font-medium text-slate-500">
                {uni.englishName}
              </p>
            </div>

            <p className="max-w-2xl text-sm leading-relaxed text-slate-600">
              {uni.summary}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-1 text-xs text-slate-500">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-slate-400" />
                {uni.city}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5 text-slate-400" />
                설립 {uni.founded}년
              </span>
              <span className="inline-flex items-center gap-1.5 tabular-nums">
                <Users className="h-3.5 w-3.5 text-slate-400" />
                재학생 약 {uni.students.toLocaleString("ko-KR")}명
              </span>
              <a
                href={uni.website}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-blue-600 hover:underline"
              >
                공식 홈페이지
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>

          <div className="grid shrink-0 grid-cols-3 gap-2.5 sm:gap-3">
            <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-center">
              <span className="block text-[11px] font-medium text-slate-500">
                인풋
              </span>
              <span className="mt-0.5 block text-2xl font-bold text-slate-900 tabular-nums">
                {uni.inputScore.toFixed(1)}
              </span>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-center">
              <span className="block text-[11px] font-medium text-slate-500">
                아웃풋
              </span>
              <span className="mt-0.5 block text-2xl font-bold text-slate-900 tabular-nums">
                {uni.outputScore.toFixed(1)}
              </span>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-center">
              <span className="block text-[11px] font-medium text-slate-500">
                Out-In
              </span>
              <span
                className={`mt-0.5 block text-2xl font-bold tabular-nums ${
                  outInDiff >= 0 ? "text-emerald-700" : "text-amber-700"
                }`}
              >
                {outInDiff > 0 ? "+" : ""}
                {outInDiff.toFixed(1)}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 평균 대비 차트 */}
      <UniversityCharts
        shortName={uni.shortName}
        radarData={radarData}
        diffData={diffData}
      />

      {/* 참고 지표 카드 */}
      <section aria-labelledby="metrics-heading" className="space-y-3">
        <h2 id="metrics-heading" className="text-lg font-bold text-slate-900">
          세부 지표 참고
        </h2>
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-3 lg:gap-4">
          {METRIC_LIST.map((m) => {
            const val = uni[m.key];
            const avg = averages[m.key];
            const rawDiff = val - avg;
            const isPositive = m.higherIsBetter ? rawDiff >= 0 : rawDiff <= 0;
            const pct = getPercentile(m.key, val);

            return (
              <div key={m.key} className="panel p-4 sm:p-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-medium text-slate-500">
                    {m.label}
                  </span>
                  <span className="rounded-md bg-slate-100 px-1.5 py-0.5 text-[10px] font-semibold text-slate-600 tabular-nums">
                    상위 {Math.max(1, 100 - pct + 1)}%
                  </span>
                </div>
                <p className="mt-2 text-2xl font-bold tracking-tight text-slate-900 tabular-nums">
                  {m.format(val)}
                </p>
                <div className="mt-2 flex items-center justify-between border-t border-slate-100 pt-2 text-[11px]">
                  <span className="text-slate-400 tabular-nums">
                    평균 {m.format(Number(avg.toFixed(1)))}
                  </span>
                  <span
                    className={`font-semibold tabular-nums ${
                      isPositive ? "text-emerald-700" : "text-rose-600"
                    }`}
                  >
                    {rawDiff > 0 ? "+" : ""}
                    {m.key === "tuition" || m.key === "educationCostPerStudent"
                      ? `${Math.round(rawDiff).toLocaleString("ko-KR")}${m.unit}`
                      : `${rawDiff.toFixed(1)}${m.unit}`}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 투표 위젯 */}
      <VoteWidget
        slug={uni.slug}
        universityName={uni.name}
        initialUp={initialVotes.up}
        initialDown={initialVotes.down}
      />
    </div>
  );
}
