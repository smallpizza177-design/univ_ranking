export type UniversityGrade = "S" | "A" | "B" | "C";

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
  grade: UniversityGrade;
  region: RegionGroup;
  city: string;
  founded: number;
  students: number;
  website: string;
  summary: string;
  tags: string[];
  // 핵심 인풋 vs 아웃풋 점수 (참고용 정적 샘플 데이터)
  inputScore: number; // 인풋 지수 (입시·교육 여건 등 투입 역량, 0~100)
  outputScore: number; // 아웃풋 지수 (취업·연구·글로벌 성과 등 산출 역량, 0~100)
  // 보조 지표 (상세 페이지 참고용)
  overallScore: number; // 종합 점수 (인풋·아웃풋 평균 기반, 0~100)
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
    description: "교육비 투자, 교원 확보, 선발 경쟁력 등 투입 지표",
    format: (v) => `${v.toFixed(1)}점`,
  },
  {
    key: "outputScore",
    label: "아웃풋 지수",
    shortLabel: "아웃풋",
    unit: "점",
    higherIsBetter: true,
    description: "취업률, 연구실적, 국제화 성과 등 산출 지표",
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

export const GRADES: UniversityGrade[] = ["S", "A", "B", "C"];

export const GRADE_LABELS: Record<UniversityGrade, string> = {
  S: "S군",
  A: "A군",
  B: "B군",
  C: "C군",
};

export const GRADE_DESCRIPTIONS: Record<UniversityGrade, string> = {
  S: "최상위 그룹",
  A: "상위 그룹",
  B: "중상위 그룹",
  C: "중견·거점 그룹",
};

export const GRADE_COLORS: Record<UniversityGrade, string> = {
  S: "#1D4ED8", // Royal Blue
  A: "#0F766E", // Deep Teal
  B: "#D97706", // Amber
  C: "#64748B", // Slate
};

export const GRADE_BADGE_CLASSES: Record<UniversityGrade, string> = {
  S: "bg-blue-50 text-blue-700 border-blue-200",
  A: "bg-teal-50 text-teal-700 border-teal-200",
  B: "bg-amber-50 text-amber-800 border-amber-200",
  C: "bg-slate-100 text-slate-700 border-slate-200",
};
