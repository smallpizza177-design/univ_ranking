import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowLeftRight,
  ExternalLink,
  MapPin,
  Calendar,
  Users,
} from "lucide-react";
import {
  METRIC_LIST,
  TYPE_BADGE_CLASSES,
  type MetricKey,
} from "@/lib/types";
import {
  UNIVERSITIES,
  getAllAverages,
  getPercentile,
  getSuggestedRivals,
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
  "employmentRate",
  "researchIndex",
  "globalIndex",
  "educationCostPerStudent",
  "facultyRatio",
  "tuition",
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
    title: `${uni.name} (${uni.shortName}) 지표·랭킹 분석`,
    description: `${uni.name}의 종합 점수(${uni.overallScore}점, #${uni.rank}), 취업률(${uni.employmentRate}%), 연 평균 등록금(${uni.tuition}만원), 연구실적 및 30개교 평균 대비 차트를 확인하세요.`,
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
  const rivals = getSuggestedRivals(uni);

  const radarData: RadarDatum[] = RADAR_KEYS.map((key) => {
    const labelMap: Partial<Record<MetricKey, string>> = {
      employmentRate: "취업률",
      researchIndex: "연구실적",
      globalIndex: "국제화",
      educationCostPerStudent: "1인당 교육비",
      facultyRatio: "교원 확보율",
      tuition: "등록금 부담↓",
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
          전체 랭킹으로 돌아가기
        </Link>
      </div>

      {/* 대학 헤더 카드 */}
      <section className="panel p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-start">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-slate-900 px-2.5 py-0.5 text-xs font-bold text-white tabular-nums">
                종합 #{uni.rank}
              </span>
              <span
                className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${TYPE_BADGE_CLASSES[uni.type]}`}
              >
                {uni.type}
              </span>
              {uni.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-xs text-slate-600"
                >
                  #{tag}
                </span>
              ))}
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

          <div className="flex shrink-0 flex-col items-start rounded-xl border border-slate-200 bg-slate-50/80 px-5 py-4 lg:items-end">
            <span className="text-xs font-medium text-slate-500">종합 점수</span>
            <span className="mt-0.5 text-4xl font-bold tracking-tight text-slate-900 tabular-nums">
              {uni.overallScore.toFixed(1)}
            </span>
            <span className="mt-1 text-xs font-medium text-blue-700 tabular-nums">
              평균 대비 {uni.overallScore >= averages.overallScore ? "+" : ""}
              {(uni.overallScore - averages.overallScore).toFixed(1)}점
            </span>
          </div>
        </div>
      </section>

      {/* 지표 카드 그리드 */}
      <section aria-labelledby="metrics-heading" className="space-y-3">
        <h2 id="metrics-heading" className="text-lg font-bold text-slate-900">
          핵심 지표 상세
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

      {/* 평균 대비 차트 */}
      <UniversityCharts
        shortName={uni.shortName}
        radarData={radarData}
        diffData={diffData}
      />

      {/* 투표 위젯 */}
      <VoteWidget
        slug={uni.slug}
        universityName={uni.name}
        initialUp={initialVotes.up}
        initialDown={initialVotes.down}
      />

      {/* 1:1 비교 추천 */}
      <section className="space-y-3">
        <h2 className="text-lg font-bold text-slate-900">
          {uni.shortName}와(과) 1:1 비교해보기
        </h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {rivals.map((rival) => (
            <Link
              key={rival.slug}
              href={`/compare/${uni.slug}-vs-${rival.slug}`}
              className="panel group flex items-center justify-between px-4 py-3.5 transition-all hover:border-slate-300 hover:shadow-sm"
            >
              <div>
                <span className="block text-sm font-semibold text-slate-900 group-hover:text-blue-700">
                  {uni.shortName} vs {rival.shortName}
                </span>
                <span className="block text-[11px] text-slate-500">
                  #{rival.rank} · {rival.type} · {rival.region}
                </span>
              </div>
              <ArrowLeftRight className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-blue-600" />
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
