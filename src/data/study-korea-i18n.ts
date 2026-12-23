export type StudyLang = "ko" | "en" | "vi" | "zh";
export type CurrencyCode = "KRW" | "USD" | "VND" | "CNY";
export type StudyRegion = "seoul" | "metro" | "regional";
export type EstablishmentType = "public" | "private";

export interface ApplyStep {
  title: string;
  detail: string;
}

export interface StudyDictionary {
  lang: StudyLang;
  htmlLang: string;
  currency: CurrencyCode;
  metaTitle: string;
  metaDescription: string;
  nav: {
    map: string;
    cost: string;
    directory: string;
    apply: string;
  };
  heroTitle: string;
  heroSummary: string;
  filters: {
    all: string;
    seoul: string;
    metro: string;
    regional: string;
    public: string;
    private: string;
    searchPlaceholder: string;
    countSuffix: string;
  };
  map: {
    heading: string;
    insetLabel: string;
    avgTuition: string;
    officialWebsite: string;
    selectHint: string;
    perYear: string;
  };
  cost: {
    heading: string;
    formula: string;
    university: string;
    custom: string;
    stayDuration: string;
    months10: string;
    months12: string;
    presets: string;
    presetDorm: string;
    presetSeoul: string;
    presetRegional: string;
    presetNote: string;
    annualTuition: string;
    monthlyHousing: string;
    monthlyLiving: string;
    annualTotal: string;
    ratioTuition: string;
    ratioHousing: string;
    ratioLiving: string;
    updatedPrefix: string;
  };
  directory: {
    heading: string;
    colUniversity: string;
    colRegion: string;
    colType: string;
    colTuition: string;
    colIntl: string;
    colDorm: string;
    colLink: string;
    officialLink: string;
    empty: string;
  };
  apply: {
    heading: string;
    steps: ApplyStep[];
    gksTitle: string;
    gksText: string;
    gksLinkLabel: string;
    portalTitle: string;
    portalText: string;
    portalLinkLabel: string;
  };
  footer: {
    note: string;
  };
}

export const STUDY_DICTIONARIES: Record<StudyLang, StudyDictionary> = {
  ko: {
    lang: "ko",
    htmlLang: "ko",
    currency: "KRW",
    metaTitle: "Studying in Korea — 한국 50개 대학 정보",
    metaDescription:
      "한국 주요 50개 대학의 위치, 참고 등록금, 비용 계산기, 공식 홈페이지 링크.",
    nav: {
      map: "지도",
      cost: "비용",
      directory: "대학 목록",
      apply: "지원·장학금",
    },
    heroTitle: "Studying in Korea",
    heroSummary: "한국 50개 대학 — 등록금, 위치, 공식 링크.",
    filters: {
      all: "전체",
      seoul: "서울",
      metro: "수도권",
      regional: "지방",
      public: "국공립",
      private: "사립",
      searchPlaceholder: "대학명 또는 도시 검색",
      countSuffix: "개교",
    },
    map: {
      heading: "위치",
      insetLabel: "서울·수도권",
      avgTuition: "참고 연 등록금",
      officialWebsite: "공식 홈페이지",
      selectHint: "지도에서 대학 점을 선택하세요.",
      perYear: "/ 년",
    },
    cost: {
      heading: "학비·생활비 계산",
      formula: "등록금 + (월 주거비 + 월 생활비) × 체류 개월",
      university: "대학",
      custom: "직접 입력",
      stayDuration: "체류 기간",
      months10: "10개월",
      months12: "12개월",
      presets: "생활 프리셋",
      presetDorm: "기숙사",
      presetSeoul: "자취(서울)",
      presetRegional: "자취(지방)",
      presetNote: "프리셋은 공식 통계가 아닌 참고용 추정치입니다.",
      annualTuition: "연 등록금 (KRW)",
      monthlyHousing: "월 주거비 (KRW)",
      monthlyLiving: "월 생활비 (KRW)",
      annualTotal: "총 예상 비용",
      ratioTuition: "등록금",
      ratioHousing: "주거비",
      ratioLiving: "생활비",
      updatedPrefix: "Updated",
    },
    directory: {
      heading: "외국인 친화 지표",
      colUniversity: "대학",
      colRegion: "지역",
      colType: "설립",
      colTuition: "참고 등록금",
      colIntl: "외국인 학생",
      colDorm: "기숙사",
      colLink: "공식",
      officialLink: "홈페이지",
      empty: "일치하는 대학이 없습니다.",
    },
    apply: {
      heading: "지원 절차 및 장학금",
      steps: [
        {
          title: "어학 / TOPIK",
          detail: "지원 대학·학과별 TOPIK 또는 영어 성적 기준 확인",
        },
        {
          title: "지원",
          detail: "대학 공식 국제처 모집요강에 따라 온라인 접수 및 서류 제출",
        },
        {
          title: "비자 (D-2 / D-4)",
          detail: "표준입학허가서 발급 후 재외공관에서 유학·어학연수 비자 신청",
        },
        {
          title: "입국",
          detail: "기숙사·주거 확정 및 외국인등록증(ARC) 신청",
        },
      ],
      gksTitle: "정부초청장학금 (GKS)",
      gksText: "국립국제교육원 주관 외국인 장학 프로그램 안내.",
      gksLinkLabel: "Study in Korea GKS",
      portalTitle: "Study in Korea 공식 포털",
      portalText: "한국 정부 공식 유학 정보·지원 안내 포털.",
      portalLinkLabel: "studyinkorea.go.kr",
    },
    footer: {
      note: "등록금은 참고용 정적 데이터입니다. 미연동 공공데이터 항목은 '-'로 표시합니다.",
    },
  },
  en: {
    lang: "en",
    htmlLang: "en",
    currency: "USD",
    metaTitle: "Studying in Korea — 50 Universities",
    metaDescription:
      "50 Korean universities — tuition, location, cost estimate, and official links.",
    nav: {
      map: "Map",
      cost: "Cost",
      directory: "Directory",
      apply: "Apply & Aid",
    },
    heroTitle: "Studying in Korea",
    heroSummary: "50 Korean universities — tuition, location, and official links.",
    filters: {
      all: "All",
      seoul: "Seoul",
      metro: "Metro",
      regional: "Regional",
      public: "Public",
      private: "Private",
      searchPlaceholder: "Search university or city",
      countSuffix: "universities",
    },
    map: {
      heading: "Location",
      insetLabel: "Seoul & Metro",
      avgTuition: "Ref. Annual Tuition",
      officialWebsite: "Official Website",
      selectHint: "Select a marker on the map.",
      perYear: "/ yr",
    },
    cost: {
      heading: "Cost Estimator",
      formula: "Tuition + (Monthly Housing + Monthly Living) × Months",
      university: "University",
      custom: "Custom input",
      stayDuration: "Stay Duration",
      months10: "10 mo",
      months12: "12 mo",
      presets: "Living Presets",
      presetDorm: "Dormitory",
      presetSeoul: "Off-campus (Seoul)",
      presetRegional: "Off-campus (Regional)",
      presetNote: "Preset figures are reference estimates, not official statistics.",
      annualTuition: "Annual Tuition (KRW)",
      monthlyHousing: "Monthly Housing (KRW)",
      monthlyLiving: "Monthly Living (KRW)",
      annualTotal: "Estimated Total",
      ratioTuition: "Tuition",
      ratioHousing: "Housing",
      ratioLiving: "Living",
      updatedPrefix: "Updated",
    },
    directory: {
      heading: "International Indicators",
      colUniversity: "University",
      colRegion: "Region",
      colType: "Type",
      colTuition: "Ref. Tuition",
      colIntl: "Intl. Students",
      colDorm: "Dormitory",
      colLink: "Official",
      officialLink: "Website",
      empty: "No matching universities.",
    },
    apply: {
      heading: "Apply & Aid",
      steps: [
        {
          title: "Language / TOPIK",
          detail: "Check TOPIK or English score requirements per program.",
        },
        {
          title: "Application",
          detail: "Submit online form and documents via each university's admissions guide.",
        },
        {
          title: "Visa (D-2 / D-4)",
          detail: "Apply at a Korean embassy with your Certificate of Admission.",
        },
        {
          title: "Arrival",
          detail: "Confirm housing and register for an Alien Registration Card (ARC).",
        },
      ],
      gksTitle: "Global Korea Scholarship (GKS)",
      gksText: "Korean government scholarship program run by NIIED.",
      gksLinkLabel: "Study in Korea GKS",
      portalTitle: "Study in Korea Portal",
      portalText: "Official Korean government portal for international students.",
      portalLinkLabel: "studyinkorea.go.kr",
    },
    footer: {
      note: "Tuition figures are static reference estimates. Unlinked public data fields display '-'.",
    },
  },
  vi: {
    lang: "vi",
    htmlLang: "vi",
    currency: "VND",
    metaTitle: "Studying in Korea — 50 Trường đại học Hàn Quốc",
    metaDescription:
      "50 trường đại học Hàn Quốc — học phí, vị trí, chi phí dự kiến và liên kết chính thức.",
    nav: {
      map: "Bản đồ",
      cost: "Chi phí",
      directory: "Danh sách",
      apply: "Hồ sơ & Học bổng",
    },
    heroTitle: "Studying in Korea",
    heroSummary: "50 trường đại học Hàn Quốc — học phí, vị trí và trang chính thức.",
    filters: {
      all: "Tất cả",
      seoul: "Seoul",
      metro: "Vùng thủ đô",
      regional: "Tỉnh khác",
      public: "Công lập",
      private: "Tư thục",
      searchPlaceholder: "Tìm tên trường hoặc thành phố",
      countSuffix: "trường",
    },
    map: {
      heading: "Vị trí",
      insetLabel: "Seoul & Vùng thủ đô",
      avgTuition: "Học phí tham khảo",
      officialWebsite: "Trang chính thức",
      selectHint: "Chọn một điểm trên bản đồ.",
      perYear: "/ năm",
    },
    cost: {
      heading: "Tính chi phí",
      formula: "Học phí + (Nhà ở/tháng + Sinh hoạt/tháng) × Số tháng",
      university: "Trường",
      custom: "Tự nhập",
      stayDuration: "Thời gian ở",
      months10: "10 tháng",
      months12: "12 tháng",
      presets: "Mức gợi ý",
      presetDorm: "Ký túc xá",
      presetSeoul: "Thuê ngoài (Seoul)",
      presetRegional: "Thuê ngoài (Tỉnh)",
      presetNote: "Các mức gợi ý chỉ mang tính tham khảo, không phải thống kê chính thức.",
      annualTuition: "Học phí năm (KRW)",
      monthlyHousing: "Nhà ở / tháng (KRW)",
      monthlyLiving: "Sinh hoạt / tháng (KRW)",
      annualTotal: "Tổng dự kiến",
      ratioTuition: "Học phí",
      ratioHousing: "Nhà ở",
      ratioLiving: "Sinh hoạt",
      updatedPrefix: "Updated",
    },
    directory: {
      heading: "Chỉ số cho du học sinh",
      colUniversity: "Trường",
      colRegion: "Khu vực",
      colType: "Loại hình",
      colTuition: "Học phí TK",
      colIntl: "Du học sinh",
      colDorm: "Ký túc xá",
      colLink: "Chính thức",
      officialLink: "Trang chủ",
      empty: "Không tìm thấy trường phù hợp.",
    },
    apply: {
      heading: "Quy trình & Học bổng",
      steps: [
        {
          title: "Ngoại ngữ / TOPIK",
          detail: "Kiểm tra yêu cầu TOPIK hoặc tiếng Anh theo từng ngành.",
        },
        {
          title: "Nộp hồ sơ",
          detail: "Đăng ký trực tuyến và nộp giấy tờ theo hướng dẫn của trường.",
        },
        {
          title: "Visa (D-2 / D-4)",
          detail: "Nộp xin visa tại đại sứ quán với giấy báo nhập học chuẩn.",
        },
        {
          title: "Nhập cảnh",
          detail: "Ổn định chỗ ở và đăng ký thẻ người nước ngoài (ARC).",
        },
      ],
      gksTitle: "Học bổng Chính phủ (GKS)",
      gksText: "Chương trình học bổng do NIIED điều phối.",
      gksLinkLabel: "Study in Korea GKS",
      portalTitle: "Cổng Study in Korea",
      portalText: "Cổng thông tin du học chính thức của Chính phủ Hàn Quốc.",
      portalLinkLabel: "studyinkorea.go.kr",
    },
    footer: {
      note: "Học phí là số liệu mẫu tham khảo. Các mục chưa kết nối dữ liệu công khai hiển thị '-'.",
    },
  },
  zh: {
    lang: "zh",
    htmlLang: "zh-CN",
    currency: "CNY",
    metaTitle: "Studying in Korea — 韩国50所大学信息",
    metaDescription:
      "韩国50所大学 — 学费、位置、费用测算与官网直达链接。",
    nav: {
      map: "地图",
      cost: "费用",
      directory: "大学列表",
      apply: "申请与奖学金",
    },
    heroTitle: "Studying in Korea",
    heroSummary: "韩国50所大学 — 学费、位置与官方链接。",
    filters: {
      all: "全部",
      seoul: "首尔",
      metro: "首都圈",
      regional: "地方",
      public: "国公立",
      private: "私立",
      searchPlaceholder: "搜索大学名称或城市",
      countSuffix: "所",
    },
    map: {
      heading: "位置",
      insetLabel: "首尔·首都圈",
      avgTuition: "参考年学费",
      officialWebsite: "官方网站",
      selectHint: "请在地图上选择一个节点。",
      perYear: "/ 年",
    },
    cost: {
      heading: "费用测算",
      formula: "学费 + (月住宿费 + 月生活费) × 居住月数",
      university: "大学",
      custom: "自定义",
      stayDuration: "居住月数",
      months10: "10个月",
      months12: "12个月",
      presets: "参考预设",
      presetDorm: "宿舍",
      presetSeoul: "租房(首尔)",
      presetRegional: "租房(地方)",
      presetNote: "预设值为参考估算，非官方统计数据。",
      annualTuition: "年学费 (KRW)",
      monthlyHousing: "月住宿费 (KRW)",
      monthlyLiving: "月生活费 (KRW)",
      annualTotal: "预计总费用",
      ratioTuition: "学费",
      ratioHousing: "住宿",
      ratioLiving: "生活费",
      updatedPrefix: "Updated",
    },
    directory: {
      heading: "国际生参考指标",
      colUniversity: "大学",
      colRegion: "地区",
      colType: "性质",
      colTuition: "参考学费",
      colIntl: "留学生数",
      colDorm: "宿舍",
      colLink: "官方",
      officialLink: "官网",
      empty: "没有匹配的大学。",
    },
    apply: {
      heading: "申请流程与奖学金",
      steps: [
        {
          title: "语言 / TOPIK",
          detail: "确认各大学与专业的 TOPIK 或英语成绩要求。",
        },
        {
          title: "提交申请",
          detail: "按大学国际处招生简章完成网申与材料提交。",
        },
        {
          title: "签证 (D-2 / D-4)",
          detail: "凭标准入学许可书向韩国使领馆申请留学签证。",
        },
        {
          title: "入境",
          detail: "确认住宿并办理外国人登录证 (ARC)。",
        },
      ],
      gksTitle: "韩国政府奖学金 (GKS)",
      gksText: "由国立国际教育院 (NIIED) 负责的政府奖学金项目。",
      gksLinkLabel: "Study in Korea GKS",
      portalTitle: "Study in Korea 官方门户",
      portalText: "韩国政府官方留学信息与申请平台。",
      portalLinkLabel: "studyinkorea.go.kr",
    },
    footer: {
      note: "学费为静态参考估算。未接入的公开数据项显示为 '-'。",
    },
  },
};

export const STUDY_LANGS: StudyLang[] = ["ko", "en", "vi", "zh"];

export function isStudyLang(value: string): value is StudyLang {
  return value === "ko" || value === "en" || value === "vi" || value === "zh";
}
