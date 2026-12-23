export type UniversityType = "국립" | "사립" | "이공계특성화";

export type RegionGroup =
  | "서울"
  | "경기/인천"
  | "대전/충청"
  | "부산/경남"
  | "대구/경북"
  | "광주/전라"
  | "강원";

export interface University {
  slug: string;
  name: string;
  shortName: string;
  englishName: string;
  type: UniversityType;
  region: RegionGroup;
  city: string;
  founded: number;
  students: number;
  website: string;
  summary: string;
  tags: string[];
  // 지표 (참고용 정적 샘플 데이터)
  overallScore: number; // 종합 점수 (100점 만점)
  employmentRate: number; // 취업률 (%)
  tuition: number; // 연 평균 등록금 (만원)
  educationCostPerStudent: number; // 재학생 1인당 교육비 (만원)
  facultyRatio: number; // 전임교원 확보율 (%)
  researchIndex: number; // 연구실적 지수 (0~100)
  globalIndex: number; // 국제화 지수 (0~100)
  competitionRate: number; // 신입생 경쟁률 (:1)
  scholarshipRatio: number; // 장학금 수혜율 (등록금 대비 %)
  rank: number; // overallScore 기준 순위 (계산됨)
}

export type MetricKey =
  | "overallScore"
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
    description: "연구, 취업, 교육 여건, 국제화를 종합한 지수",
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
    description: "학부 연간 평균 등록금 (낮을수록 경제적)",
    format: (v) => `${v.toLocaleString("ko-KR")}만원`,
  },
  {
    key: "educationCostPerStudent",
    label: "1인당 교육비",
    shortLabel: "교육비",
    unit: "만원",
    higherIsBetter: true,
    description: "재학생 1인당 연간 투자되는 교육비",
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
    description: "논문, 피인용, 산학협력 성과 기반 지수",
    format: (v) => `${v.toFixed(1)}점`,
  },
  {
    key: "globalIndex",
    label: "국제화 지수",
    shortLabel: "국제화",
    unit: "점",
    higherIsBetter: true,
    description: "외국인 학생·교원 및 국제 공동연구 지수",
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
    description: "등록금 수입 대비 학생 장학금 지급 비율",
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

export const TYPE_COLORS: Record<UniversityType, string> = {
  국립: "#1D4ED8",
  이공계특성화: "#0F766E",
  사립: "#475569",
};

export const TYPE_BADGE_CLASSES: Record<UniversityType, string> = {
  국립: "bg-blue-50 text-blue-700 border-blue-200",
  이공계특성화: "bg-teal-50 text-teal-700 border-teal-200",
  사립: "bg-slate-100 text-slate-700 border-slate-200",
};
