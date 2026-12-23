export type PercentileTier = "top5" | "top10" | "top20" | "top25";

export type RegionGroup =
  | "서울"
  | "경기/인천"
  | "대전/충청"
  | "부산/경남"
  | "대구/경북"
  | "광주/전라"
  | "강원"
  | "제주";

export interface University {
  slug: string;
  name: string;
  shortName: string;
  englishName: string;
  region: RegionGroup;
  city: string;
  founded: number;
  students: number;
  website: string;
  summary: string;
  tags: string[];
  // 핵심 인풋 vs 아웃풋 점수 (참고용 정적 샘플 데이터)
  inputScore: number; // 인풋 지수 (0~100)
  outputScore: number; // 아웃풋 지수 (0~100)
  // 보조 지표 (상세 페이지 참고용)
  overallScore: number; // 종합 점수 (0~100)
  employmentRate: number; // 취업률 (%)
  tuition: number; // 연 평균 등록금 (만원)
  educationCostPerStudent: number; // 재학생 1인당 교육비 (만원)
  facultyRatio: number; // 전임교원 확보율 (%)
  researchIndex: number; // 연구실적 지수 (0~100)
  globalIndex: number; // 국제화 지수 (0~100)
  competitionRate: number; // 신입생 경쟁률 (:1)
  scholarshipRatio: number; // 장학금 수혜율 (등록금 대비 %)
  rank: number; // overallScore 기준 순위 (1~50)
  nationalPercentile: number; // 전국 4년제 200개교 기준 상위 %
  tier: PercentileTier; // 전국 4년제 기준 상위 % 그룹
}

export type MetricKey =
  | "overallScore"
  | "inputScore"
  | "outputScore"
  | "employmentRate"
  | "tuition"
  | "educationCostPerStudent"
  | "facultyRatio"
  | "researchIndex"
  | "globalIndex"
  | "competitionRate"
  | "scholarshipRatio";

export interface MetricMeta {
  key: MetricKey;
  label: string;
  shortLabel: string;
  unit: string;
  higherIsBetter: boolean;
  description: string;
  format: (value: number) => string;
}

export const METRIC_LIST: MetricMeta[] = [
  {
    key: "overallScore",
    label: "종합 점수",
    shortLabel: "종합",
    unit: "점",
    higherIsBetter: true,
    description: "인풋·아웃풋을 종합한 점수",
    format: (v) => `${v.toFixed(1)}점`,
  },
  {
    key: "inputScore",
    label: "인풋 지수",
    shortLabel: "인풋",
    unit: "점",
    higherIsBetter: true,
    description: "투입 역량 지수",
    format: (v) => `${v.toFixed(1)}점`,
  },
  {
    key: "outputScore",
    label: "아웃풋 지수",
    shortLabel: "아웃풋",
    unit: "점",
    higherIsBetter: true,
    description: "산출 성과 지수",
    format: (v) => `${v.toFixed(1)}점`,
  },
  {
    key: "employmentRate",
    label: "취업률",
    shortLabel: "취업률",
    unit: "%",
    higherIsBetter: true,
    description: "졸업생 기준 참고 취업률",
    format: (v) => `${v.toFixed(1)}%`,
  },
  {
    key: "tuition",
    label: "연 평균 등록금",
    shortLabel: "등록금",
    unit: "만원",
    higherIsBetter: false,
    description: "학부 연간 평균 등록금",
    format: (v) => `${v.toLocaleString("ko-KR")}만원`,
  },
  {
    key: "educationCostPerStudent",
    label: "1인당 교육비",
    shortLabel: "교육비",
    unit: "만원",
    higherIsBetter: true,
    description: "재학생 1인당 연간 교육비",
    format: (v) => `${v.toLocaleString("ko-KR")}만원`,
  },
  {
    key: "facultyRatio",
    label: "전임교원 확보율",
    shortLabel: "교원 확보",
    unit: "%",
    higherIsBetter: true,
    description: "법정 정원 대비 전임교원 확보 비율",
    format: (v) => `${v.toFixed(1)}%`,
  },
  {
    key: "researchIndex",
    label: "연구실적 지수",
    shortLabel: "연구",
    unit: "점",
    higherIsBetter: true,
    description: "연구 성과 기반 지수",
    format: (v) => `${v.toFixed(1)}점`,
  },
  {
    key: "globalIndex",
    label: "국제화 지수",
    shortLabel: "국제화",
    unit: "점",
    higherIsBetter: true,
    description: "국제 교류·공동연구 지수",
    format: (v) => `${v.toFixed(1)}점`,
  },
  {
    key: "competitionRate",
    label: "신입생 경쟁률",
    shortLabel: "경쟁률",
    unit: ":1",
    higherIsBetter: true,
    description: "수시·정시 평균 입시 경쟁률",
    format: (v) => `${v.toFixed(1)}:1`,
  },
  {
    key: "scholarshipRatio",
    label: "장학금 환원율",
    shortLabel: "장학금",
    unit: "%",
    higherIsBetter: true,
    description: "등록금 수입 대비 장학금 비율",
    format: (v) => `${v.toFixed(1)}%`,
  },
];

export const METRIC_MAP: Record<MetricKey, MetricMeta> = METRIC_LIST.reduce(
  (acc, item) => {
    acc[item.key] = item;
    return acc;
  },
  {} as Record<MetricKey, MetricMeta>
);

// 전국 4년제 일반대학 약 200개교 기준 구간
export const NATIONAL_TOTAL_UNIVERSITIES = 200;

export const TIERS: PercentileTier[] = ["top5", "top10", "top20", "top25"];

export const TIER_LABELS: Record<PercentileTier, string> = {
  top5: "상위 5%",
  top10: "상위 10%",
  top20: "상위 20%",
  top25: "상위 25%",
};

export const TIER_COLORS: Record<PercentileTier, string> = {
  top5: "#1D4ED8", // Blue
  top10: "#0F766E", // Teal
  top20: "#D97706", // Amber
  top25: "#64748B", // Slate
};

export const TIER_BG_COLORS: Record<PercentileTier, string> = {
  top5: "#DBEAFE", // Soft Blue tint
  top10: "#CCFBF1", // Soft Teal tint
  top20: "#FEF3C7", // Soft Amber tint
  top25: "#E2E8F0", // Soft Slate tint
};

export const TIER_BADGE_CLASSES: Record<PercentileTier, string> = {
  top5: "bg-blue-50 text-blue-700 border-blue-200",
  top10: "bg-teal-50 text-teal-700 border-teal-200",
  top20: "bg-amber-50 text-amber-800 border-amber-200",
  top25: "bg-slate-100 text-slate-700 border-slate-200",
};
