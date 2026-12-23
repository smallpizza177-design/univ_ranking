export type StudyLang = "en" | "vi" | "zh";
export type CurrencyCode = "USD" | "VND" | "CNY";
export type StudyRegion = "seoul" | "metro" | "regional";
export type EstablishmentType = "public" | "private";
export type ProgramType = "bachelor" | "master" | "language";

export interface ApplyStep {
  title: string;
  detail: string;
}

export interface StudyDictionary {
  lang: StudyLang;
  htmlLang: string;
  siteTitle: string;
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
  quickMatch: {
    heading: string;
    formulaNote: string;
    programLabel: string;
    regionLabel: string;
    anywhere: string;
    budgetLabel: string;
    budgetAll: string;
    priorityLabel: string;
    priorityTop: string;
    priorityBalanced: string;
    priorityBudget: string;
    colUniversity: string;
    colRegionType: string;
    colEstAnnual: string;
    colOfficial: string;
    emptyMessage: string;
    expandRegionBtn: string;
    closestBudgetBtn: string;
  };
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
    estHousingRange: string;
    officialWebsite: string;
    admissionsLink: string;
    scholarshipLink: string;
    selectHint: string;
    perYear: string;
    perMonth: string;
  };
  cost: {
    heading: string;
    formula: string;
    programLabel: string;
    programBachelor: string;
    programMaster: string;
    programLanguage: string;
    university: string;
    custom: string;
    stayDuration: string;
    months10: string;
    months12: string;
    presets: string;
    presetDorm: string;
    presetSeoul: string;
    presetRegional: string;
    presetBasis: string;
    annualTuition: string;
    monthlyHousing: string;
    monthlyLiving: string;
    annualTotal: string;
    fullProgramTotal: string;
    yearsSuffix: string;
    estTag: string;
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
    colBachelorTuition: string;
    colMasterTuition: string;
    colHousingRange: string;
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
    timetableHeading: string;
    timetableNote: string;
    colUniversity: string;
    colRegion: string;
    colSpring: string;
    colFall: string;
    colAdmissionsAid: string;
    colOfficialSite: string;
    officialOnly: string;
    admissionsLabel: string;
    scholarshipLabel: string;
    estSuffix: string;
  };
  footer: {
    disclaimer: string;
  };
}

export const STUDY_DICTIONARIES: Record<StudyLang, StudyDictionary> = {
  en: {
    lang: "en",
    htmlLang: "en",
    siteTitle: "Studying in Korea",
    currency: "USD",
    metaTitle: "Studying in Korea — 50 Universities",
    metaDescription:
      "50 Korean universities — tuition estimates, cost calculator, intake windows, and official links.",
    nav: {
      map: "Map",
      cost: "Cost",
      directory: "Universities",
      apply: "Apply & Aid",
    },
    heroTitle: "Studying in Korea",
    heroSummary:
      "50 Korean universities — tuition, location, intake schedule, and official links.",
    quickMatch: {
      heading: "Quick Match",
      formulaNote:
        "Basis: program tuition + regional monthly housing & living est. × 10 months.",
      programLabel: "Program",
      regionLabel: "Region",
      anywhere: "Anywhere",
      budgetLabel: "Annual Budget",
      budgetAll: "Any",
      priorityLabel: "Priority",
      priorityTop: "Top-tier",
      priorityBalanced: "Balanced",
      priorityBudget: "Budget-friendly",
      colUniversity: "University",
      colRegionType: "Region / Type",
      colEstAnnual: "Est. Annual Total",
      colOfficial: "Official",
      emptyMessage: "No match in this budget/region.",
      expandRegionBtn: "Expand to Anywhere",
      closestBudgetBtn: "Show closest budget",
    },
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
      estHousingRange: "Est. Monthly Housing",
      officialWebsite: "Official Website",
      admissionsLink: "Admissions",
      scholarshipLink: "Scholarships",
      selectHint: "Select a marker on the map.",
      perYear: "/ yr",
      perMonth: "/ mo",
    },
    cost: {
      heading: "Cost Estimator",
      formula: "Annual Tuition + (Monthly Housing + Monthly Living) × Months/yr",
      programLabel: "Program",
      programBachelor: "Bachelor's (4 yrs)",
      programMaster: "Master's (2 yrs)",
      programLanguage: "Language (1 yr)",
      university: "University",
      custom: "Custom input",
      stayDuration: "Annual Stay",
      months10: "10 mo/yr (leaving during breaks)",
      months12: "12 mo/yr (staying year-round)",
      presets: "Living Presets (Est.)",
      presetDorm: "Dormitory",
      presetSeoul: "Off-campus (Seoul)",
      presetRegional: "Off-campus (Regional)",
      presetBasis:
        "Basis (Est., not official statistics): Dormitory (₩350k housing + ₩500k food/transit/phone); Off-campus Seoul (₩750k rent/utilities + ₩650k living); Off-campus Regional (₩450k rent/utilities + ₩500k living).",
      annualTuition: "Annual Tuition (KRW)",
      monthlyHousing: "Monthly Housing (KRW)",
      monthlyLiving: "Monthly Living (KRW)",
      annualTotal: "Annual Total",
      fullProgramTotal: "Full Program Total",
      yearsSuffix: "yrs",
      estTag: "Est.",
      ratioTuition: "Tuition",
      ratioHousing: "Housing",
      ratioLiving: "Living",
      updatedPrefix: "FX updated",
    },
    directory: {
      heading: "University Reference",
      colUniversity: "University",
      colRegion: "Region",
      colType: "Type",
      colBachelorTuition: "Bachelor's (Est.)",
      colMasterTuition: "Master's (Est.)",
      colHousingRange: "Housing / mo (Est.)",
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
          detail:
            "Submit online form and documents via each university's admissions guide.",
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
      gksTitle: "GKS — Global Korea Scholarship",
      gksText: "Korean government scholarship program run by NIIED.",
      gksLinkLabel: "Study in Korea GKS",
      portalTitle: "Study in Korea Official Portal",
      portalText: "Official Korean government portal for international students.",
      portalLinkLabel: "studyinkorea.go.kr",
      timetableHeading: "Application Timetable",
      timetableNote:
        "Typical international intake windows based on past cycles. Always verify exact dates on each university's official site.",
      colUniversity: "University",
      colRegion: "Region",
      colSpring: "Spring Intake (Mar) Window",
      colFall: "Fall Intake (Sep) Window",
      colAdmissionsAid: "Admissions / Scholarship",
      colOfficialSite: "Official Site",
      officialOnly: "—",
      admissionsLabel: "Admissions",
      scholarshipLabel: "Scholarship",
      estSuffix: "(est.)",
    },
    footer: {
      disclaimer:
        "All tuition, living cost estimates, and application windows are for reference only. Always verify the latest official requirements, fees, and scholarships directly on each university's official website.",
    },
  },
  vi: {
    lang: "vi",
    htmlLang: "vi",
    siteTitle: "Du học Hàn Quốc",
    currency: "VND",
    metaTitle: "Du học Hàn Quốc — 50 Trường đại học",
    metaDescription:
      "50 trường đại học Hàn Quốc — ước tính học phí, chi phí sinh hoạt, lịch tuyển sinh và trang chính thức.",
    nav: {
      map: "Bản đồ",
      cost: "Chi phí",
      directory: "Danh sách",
      apply: "Hồ sơ & Học bổng",
    },
    heroTitle: "Du học Hàn Quốc",
    heroSummary:
      "50 trường đại học Hàn Quốc — học phí, vị trí, lịch tuyển sinh và liên kết chính thức.",
    quickMatch: {
      heading: "Gợi ý nhanh",
      formulaNote:
        "Cơ sở: học phí theo hệ + nhà ở & sinh hoạt ước tính theo khu vực × 10 tháng.",
      programLabel: "Hệ đào tạo",
      regionLabel: "Khu vực",
      anywhere: "Mọi nơi",
      budgetLabel: "Ngân sách năm",
      budgetAll: "Không giới hạn",
      priorityLabel: "Ưu tiên",
      priorityTop: "Top đầu",
      priorityBalanced: "Cân bằng",
      priorityBudget: "Tiết kiệm",
      colUniversity: "Trường",
      colRegionType: "Khu vực / Loại",
      colEstAnnual: "Ước tính / năm",
      colOfficial: "Chính thức",
      emptyMessage: "Không có trường phù hợp với ngân sách/khu vực này.",
      expandRegionBtn: "Mở rộng ra mọi nơi",
      closestBudgetBtn: "Xem mức ngân sách gần nhất",
    },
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
      avgTuition: "Học phí năm (TK)",
      estHousingRange: "Nhà ở / tháng (Est.)",
      officialWebsite: "Trang chính thức",
      admissionsLink: "Tuyển sinh",
      scholarshipLink: "Học bổng",
      selectHint: "Chọn một điểm trên bản đồ.",
      perYear: "/ năm",
      perMonth: "/ tháng",
    },
    cost: {
      heading: "Tính chi phí",
      formula: "Học phí năm + (Nhà ở/tháng + Sinh hoạt/tháng) × Số tháng/năm",
      programLabel: "Hệ đào tạo",
      programBachelor: "Cử nhân (4 năm)",
      programMaster: "Thạc sĩ (2 năm)",
      programLanguage: "Hệ tiếng (1 năm)",
      university: "Trường",
      custom: "Tự nhập",
      stayDuration: "Thời gian ở / năm",
      months10: "10 tháng/năm (về nước kỳ nghỉ)",
      months12: "12 tháng/năm (ở lại cả năm)",
      presets: "Mức gợi ý (Est.)",
      presetDorm: "Ký túc xá",
      presetSeoul: "Thuê ngoài (Seoul)",
      presetRegional: "Thuê ngoài (Tỉnh)",
      presetBasis:
        "Cơ sở ước tính (không phải thống kê chính thức): Ký túc xá (₩350k phòng + ₩500k ăn/đi lại/điện thoại); Thuê ngoài Seoul (₩750k nhà/điện nước + ₩650k sinh hoạt); Thuê ngoài tỉnh khác (₩450k nhà/điện nước + ₩500k sinh hoạt).",
      annualTuition: "Học phí năm (KRW)",
      monthlyHousing: "Nhà ở / tháng (KRW)",
      monthlyLiving: "Sinh hoạt / tháng (KRW)",
      annualTotal: "Tổng / năm",
      fullProgramTotal: "Tổng toàn khóa",
      yearsSuffix: "năm",
      estTag: "Est.",
      ratioTuition: "Học phí",
      ratioHousing: "Nhà ở",
      ratioLiving: "Sinh hoạt",
      updatedPrefix: "Tỷ giá cập nhật",
    },
    directory: {
      heading: "Thông tin tham khảo",
      colUniversity: "Trường",
      colRegion: "Khu vực",
      colType: "Loại hình",
      colBachelorTuition: "Cử nhân (Est.)",
      colMasterTuition: "Thạc sĩ (Est.)",
      colHousingRange: "Nhà ở/tháng (Est.)",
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
      gksTitle: "GKS — Học bổng Chính phủ Hàn Quốc",
      gksText: "Chương trình học bổng do NIIED điều phối.",
      gksLinkLabel: "Study in Korea GKS",
      portalTitle: "Cổng Study in Korea chính thức",
      portalText: "Cổng thông tin du học chính thức của Chính phủ Hàn Quốc.",
      portalLinkLabel: "studyinkorea.go.kr",
      timetableHeading: "Lịch tuyển sinh dự kiến",
      timetableNote:
        "Khung thời gian tuyển sinh phổ biến dựa trên các kỳ trước. Luôn kiểm tra lịch chính xác trên trang chủ của trường.",
      colUniversity: "Trường",
      colRegion: "Khu vực",
      colSpring: "Kỳ Xuân (T3)",
      colFall: "Kỳ Thu (T9)",
      colAdmissionsAid: "Tuyển sinh / Học bổng",
      colOfficialSite: "Trang chủ",
      officialOnly: "—",
      admissionsLabel: "Tuyển sinh",
      scholarshipLabel: "Học bổng",
      estSuffix: "(est.)",
    },
    footer: {
      disclaimer:
        "Mọi số liệu học phí, ước tính chi phí sinh hoạt và khung thời gian nộp hồ sơ chỉ mang tính tham khảo. Vui lòng luôn kiểm tra yêu cầu, học phí và học bổng mới nhất trực tiếp trên trang web chính thức của từng trường.",
    },
  },
  zh: {
    lang: "zh",
    htmlLang: "zh-CN",
    siteTitle: "韩国留学指南",
    currency: "CNY",
    metaTitle: "韩国留学指南 — 50所大学信息",
    metaDescription:
      "韩国50所主要大学 — 参考学费、费用测算、申请时间表与官网直达链接。",
    nav: {
      map: "地图",
      cost: "费用",
      directory: "大学列表",
      apply: "申请与奖学金",
    },
    heroTitle: "韩国留学指南",
    heroSummary: "韩国50所主要大学 — 参考学费、位置、申请窗口与官网链接。",
    quickMatch: {
      heading: "快速筛选",
      formulaNote: "估算口径：阶段学费 + 地区月住宿与生活费估算 × 10个月。",
      programLabel: "就读阶段",
      regionLabel: "目标地区",
      anywhere: "不限地区",
      budgetLabel: "年度预算上限",
      budgetAll: "不限",
      priorityLabel: "优先级",
      priorityTop: "顶尖优先",
      priorityBalanced: "均衡",
      priorityBudget: "预算优先",
      colUniversity: "大学",
      colRegionType: "地区 / 性质",
      colEstAnnual: "年度估算总计",
      colOfficial: "官方",
      emptyMessage: "当前预算或地区下暂无匹配大学。",
      expandRegionBtn: "扩展至不限地区",
      closestBudgetBtn: "查看最接近预算的大学",
    },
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
      estHousingRange: "月住宿费 (Est.)",
      officialWebsite: "官方网站",
      admissionsLink: "招生页面",
      scholarshipLink: "奖学金",
      selectHint: "请在地图上选择一个节点。",
      perYear: "/ 年",
      perMonth: "/ 月",
    },
    cost: {
      heading: "费用测算",
      formula: "年学费 + (月住宿费 + 月生活费) × 每年居住月数",
      programLabel: "就读阶段",
      programBachelor: "本科 (4年)",
      programMaster: "硕士 (2年)",
      programLanguage: "语学堂 (1年)",
      university: "大学",
      custom: "自定义",
      stayDuration: "每年居住月数",
      months10: "10个月/年 (假期回国)",
      months12: "12个月/年 (全年留韩)",
      presets: "生活预设 (Est.)",
      presetDorm: "宿舍",
      presetSeoul: "租房(首尔)",
      presetRegional: "租房(地方)",
      presetBasis:
        "估算依据（非官方统计）：宿舍（住宿₩35万 + 餐食/交通/通讯₩50万）；首尔租房（房租水电₩75万 + 生活费₩65万）；地方租房（房租水电₩45万 + 生活费₩50万）。",
      annualTuition: "年学费 (KRW)",
      monthlyHousing: "月住宿费 (KRW)",
      monthlyLiving: "月生活费 (KRW)",
      annualTotal: "年度总费用",
      fullProgramTotal: "全程预计总费用",
      yearsSuffix: "年",
      estTag: "Est.",
      ratioTuition: "学费",
      ratioHousing: "住宿",
      ratioLiving: "生活费",
      updatedPrefix: "汇率更新",
    },
    directory: {
      heading: "大学参考信息",
      colUniversity: "大学",
      colRegion: "地区",
      colType: "性质",
      colBachelorTuition: "本科 (Est.)",
      colMasterTuition: "硕士 (Est.)",
      colHousingRange: "月住宿 (Est.)",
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
      gksTitle: "GKS — 韩国政府奖学金",
      gksText: "由国立国际教育院 (NIIED) 负责的政府奖学金项目。",
      gksLinkLabel: "Study in Korea GKS",
      portalTitle: "Study in Korea 官方门户",
      portalText: "韩国政府官方留学信息与申请平台。",
      portalLinkLabel: "studyinkorea.go.kr",
      timetableHeading: "申请时间表",
      timetableNote:
        "根据往年周期整理的常规申请窗口，具体截止日期请务必以各大学官网最新公告为准。",
      colUniversity: "大学",
      colRegion: "地区",
      colSpring: "春季入学 (3月) 窗口",
      colFall: "秋季入学 (9月) 窗口",
      colAdmissionsAid: "招生 / 奖学金",
      colOfficialSite: "官网",
      officialOnly: "—",
      admissionsLabel: "招生",
      scholarshipLabel: "奖学金",
      estSuffix: "(est.)",
    },
    footer: {
      disclaimer:
        "所有学费、生活费估算及申请时间窗口仅供参考。请务必在各大学官方网站核实最新的官方申请要求、费用标准与奖学金信息。",
    },
  },
};

export const STUDY_LANGS: StudyLang[] = ["en", "vi", "zh"];

export function isStudyLang(value: string): value is StudyLang {
  return value === "en" || value === "vi" || value === "zh";
}
