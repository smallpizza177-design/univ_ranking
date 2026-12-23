export type StudyLang = "en" | "vi" | "zh" | "uz" | "mn" | "ne" | "ja";
export type CurrencyCode = "USD" | "VND" | "CNY" | "UZS" | "MNT" | "NPR" | "JPY";
export type StudyRegion = "seoul" | "metro" | "regional";
export type EstablishmentType = "public" | "private";
export type ProgramType = "bachelor" | "master" | "language";

export const LANGUAGE_OPTIONS: Array<{
  code: StudyLang;
  shortLabel: string;
  nativeLabel: string;
  currency: CurrencyCode;
  hrefLang: string;
}> = [
  { code: "en", shortLabel: "EN", nativeLabel: "English", currency: "USD", hrefLang: "en" },
  { code: "vi", shortLabel: "VI", nativeLabel: "Tiếng Việt", currency: "VND", hrefLang: "vi" },
  { code: "zh", shortLabel: "ZH", nativeLabel: "中文", currency: "CNY", hrefLang: "zh-CN" },
  { code: "uz", shortLabel: "UZ", nativeLabel: "Oʻzbekcha", currency: "UZS", hrefLang: "uz" },
  { code: "mn", shortLabel: "MN", nativeLabel: "Монгол", currency: "MNT", hrefLang: "mn" },
  { code: "ne", shortLabel: "NE", nativeLabel: "नेपाली", currency: "NPR", hrefLang: "ne" },
  { code: "ja", shortLabel: "JA", nativeLabel: "日本語", currency: "JPY", hrefLang: "ja" },
];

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
  uz: {
    lang: "uz",
    htmlLang: "uz",
    siteTitle: "Koreyada oʻqish",
    currency: "UZS",
    metaTitle: "Koreyada oʻqish — 50 ta universitet",
    metaDescription:
      "Koreyadagi 50 ta universitet — kontrakt, xarajat hisoblagichi, qabul muddatlari va rasmiy havolalar.",
    nav: {
      map: "Xarita",
      cost: "Xarajat",
      directory: "Universitetlar",
      apply: "Qabul va grant",
    },
    heroTitle: "Koreyada oʻqish",
    heroSummary:
      "Koreyadagi 50 ta universitet — kontrakt, joylashuv, qabul jadvali va rasmiy havolalar.",
    quickMatch: {
      heading: "Tezkor tanlov",
      formulaNote:
        "Asos: dastur kontrakti + hududiy oylik turar joy va yashash × 10 oy.",
      programLabel: "Dastur",
      regionLabel: "Hudud",
      anywhere: "Istalgan",
      budgetLabel: "Yillik byudjet",
      budgetAll: "Cheklovsiz",
      priorityLabel: "Ustuvorlik",
      priorityTop: "Top daraja",
      priorityBalanced: "Muvozanatli",
      priorityBudget: "Tejamkor",
      colUniversity: "Universitet",
      colRegionType: "Hudud / Tur",
      colEstAnnual: "Taxminiy yillik",
      colOfficial: "Rasmiy",
      emptyMessage: "Bu byudjet yoki hududda mos universitet topilmadi.",
      expandRegionBtn: "Istalgan hududni tanlash",
      closestBudgetBtn: "Eng yaqin byudjetni koʻrsatish",
    },
    filters: {
      all: "Barchasi",
      seoul: "Seul",
      metro: "Poytaxt atrofi",
      regional: "Hududiy",
      public: "Davlat",
      private: "Xususiy",
      searchPlaceholder: "Universitet yoki shahar",
      countSuffix: "ta universitet",
    },
    map: {
      heading: "Joylashuv",
      insetLabel: "Seul va atrof",
      avgTuition: "Yillik kontrakt",
      estHousingRange: "Oylik turar joy (Est.)",
      officialWebsite: "Rasmiy sayt",
      admissionsLink: "Qabul",
      scholarshipLink: "Grantlar",
      selectHint: "Xaritadan nuqta tanlang.",
      perYear: "/ yil",
      perMonth: "/ oy",
    },
    cost: {
      heading: "Xarajat hisoblagichi",
      formula: "Yillik kontrakt + (Oylik turar joy + Oylik yashash) × Oy/yil",
      programLabel: "Dastur",
      programBachelor: "Bakalavr (4 yil)",
      programMaster: "Magistratura (2 yil)",
      programLanguage: "Til kursi (1 yil)",
      university: "Universitet",
      custom: "Qoʻlda kiritish",
      stayDuration: "Yillik yashash muddati",
      months10: "10 oy/yil (taʼtilda ketish)",
      months12: "12 oy/yil (butun yil)",
      presets: "Yashash variantlari (Est.)",
      presetDorm: "Yotoqxona",
      presetSeoul: "Ijara (Seul)",
      presetRegional: "Ijara (Hudud)",
      presetBasis:
        "Asos (rasmiy statistika emas): Yotoqxona (₩350k turar joy + ₩500k ovqat/transport/aloqa); Seul ijara (₩750k ijara/kommunal + ₩650k yashash); Hududiy ijara (₩450k ijara/kommunal + ₩500k yashash).",
      annualTuition: "Yillik kontrakt (KRW)",
      monthlyHousing: "Oylik turar joy (KRW)",
      monthlyLiving: "Oylik yashash (KRW)",
      annualTotal: "Yillik jami",
      fullProgramTotal: "Butun dastur jami",
      yearsSuffix: "yil",
      estTag: "Est.",
      ratioTuition: "Kontrakt",
      ratioHousing: "Turar joy",
      ratioLiving: "Yashash",
      updatedPrefix: "Kurs yangilangan",
    },
    directory: {
      heading: "Universitetlar maʼlumoti",
      colUniversity: "Universitet",
      colRegion: "Hudud",
      colType: "Tur",
      colBachelorTuition: "Bakalavr (Est.)",
      colMasterTuition: "Magistratura (Est.)",
      colHousingRange: "Turar joy/oy (Est.)",
      colLink: "Rasmiy",
      officialLink: "Sayt",
      empty: "Mos universitet topilmadi.",
    },
    apply: {
      heading: "Qabul va grantlar",
      steps: [
        {
          title: "Til / TOPIK",
          detail: "Har bir dastur uchun TOPIK yoki ingliz tili talabini tekshiring.",
        },
        {
          title: "Ariza topshirish",
          detail: "Universitet qabul qoʻllanmasi boʻyicha onlayn hujjat topshiring.",
        },
        {
          title: "Viza (D-2 / D-4)",
          detail: "Qabul xati bilan Koreya elchixonasida viza uchun ariza bering.",
        },
        {
          title: "Yetib kelish",
          detail: "Turar joyni tasdiqlang va chet ellik kartasini (ARC) rasmiylashtiring.",
        },
      ],
      gksTitle: "GKS — Koreya davlat granti",
      gksText: "NIIED tomonidan yuritiladigan davlat stipendiya dasturi.",
      gksLinkLabel: "Study in Korea GKS",
      portalTitle: "Study in Korea rasmiy portali",
      portalText: "Xalqaro talabalar uchun Koreya hukumatining rasmiy portali.",
      portalLinkLabel: "studyinkorea.go.kr",
      timetableHeading: "Qabul muddatlari jadvali",
      timetableNote:
        "Oldingi yillar asosidagi taxminiy muddatlar. Aniq sanalarni universitetning rasmiy saytida tekshiring.",
      colUniversity: "Universitet",
      colRegion: "Hudud",
      colSpring: "Bahorgi qabul (Mart)",
      colFall: "Kuzgi qabul (Sentyabr)",
      colAdmissionsAid: "Qabul / Grant",
      colOfficialSite: "Rasmiy sayt",
      officialOnly: "—",
      admissionsLabel: "Qabul",
      scholarshipLabel: "Grant",
      estSuffix: "(est.)",
    },
    footer: {
      disclaimer:
        "Barcha kontrakt, yashash xarajatlari va qabul muddatlari faqat maʼlumot uchun berilgan. Eng soʻnggi talablar, toʻlovlar va grantlarni har doim har bir universitetning rasmiy saytida tekshiring.",
    },
  },
  mn: {
    lang: "mn",
    htmlLang: "mn",
    siteTitle: "Солонгост суралцах",
    currency: "MNT",
    metaTitle: "Солонгост суралцах — 50 их сургууль",
    metaDescription:
      "Солонгосын 50 их сургууль — сургалтын төлбөр, зардал тооцоолуур, элсэлтийн хугацаа ба албан ёсны холбоосууд.",
    nav: {
      map: "Газрын зураг",
      cost: "Зардал",
      directory: "Сургуулиуд",
      apply: "Элсэлт ба тэтгэлэг",
    },
    heroTitle: "Солонгост суралцах",
    heroSummary:
      "Солонгосын 50 их сургууль — төлбөр, байршил, элсэлтийн хуваарь ба албан ёсны холбоос.",
    quickMatch: {
      heading: "Шуурхай шүүлт",
      formulaNote:
        "Үндэслэл: хөтөлбөрийн төлбөр + бүсийн сарын байр, амьжиргаа × 10 сар.",
      programLabel: "Хөтөлбөр",
      regionLabel: "Бүс нутаг",
      anywhere: "Бүх бүс",
      budgetLabel: "Жилийн төсөв",
      budgetAll: "Хязгааргүй",
      priorityLabel: "Эрэмбэ",
      priorityTop: "Тэргүүлэх",
      priorityBalanced: "Тэнцвэртэй",
      priorityBudget: "Хэмнэлттэй",
      colUniversity: "Их сургууль",
      colRegionType: "Бүс / Төрөл",
      colEstAnnual: "Жилийн дүн (Est.)",
      colOfficial: "Албан ёсны",
      emptyMessage: "Энэ төсөв/бүсэд тохирох сургууль алга.",
      expandRegionBtn: "Бүх бүсэд тэлэх",
      closestBudgetBtn: "Ойр төсвийн сонголтыг харах",
    },
    filters: {
      all: "Бүгд",
      seoul: "Сөүл",
      metro: "Нийслэл орчим",
      regional: "Орон нутаг",
      public: "Улсын",
      private: "Хувийн",
      searchPlaceholder: "Сургууль эсвэл хот хайх",
      countSuffix: "сургууль",
    },
    map: {
      heading: "Байршил",
      insetLabel: "Сөүл ба орчим",
      avgTuition: "Жилийн төлбөр",
      estHousingRange: "Сарын байр (Est.)",
      officialWebsite: "Албан ёсны вэб",
      admissionsLink: "Элсэлт",
      scholarshipLink: "Тэтгэлэг",
      selectHint: "Газрын зураг дээрээс цэг сонгоно уу.",
      perYear: "/ жил",
      perMonth: "/ сар",
    },
    cost: {
      heading: "Зардал тооцоолуур",
      formula: "Жилийн төлбөр + (Сарын байр + Сарын амьжиргаа) × Сар/жил",
      programLabel: "Хөтөлбөр",
      programBachelor: "Бакалавр (4 жил)",
      programMaster: "Магистр (2 жил)",
      programLanguage: "Хэлний бэлтгэл (1 жил)",
      university: "Их сургууль",
      custom: "Өөрөө оруулах",
      stayDuration: "Жилд байх хугацаа",
      months10: "10 сар/жил (амралтаар буцах)",
      months12: "12 сар/жил (бүтэн жил)",
      presets: "Амьдрах сонголт (Est.)",
      presetDorm: "Дотуур байр",
      presetSeoul: "Түрээс (Сөүл)",
      presetRegional: "Түрээс (Орон нутаг)",
      presetBasis:
        "Үндэслэл (албан ёсны статистик биш): Дотуур байр (₩350k байр + ₩500k хоол/унаа/утас); Сөүл түрээс (₩750k байр/коммунал + ₩650k амьжиргаа); Орон нутаг (₩450k байр/коммунал + ₩500k амьжиргаа).",
      annualTuition: "Жилийн төлбөр (KRW)",
      monthlyHousing: "Сарын байр (KRW)",
      monthlyLiving: "Сарын амьжиргаа (KRW)",
      annualTotal: "Жилийн нийт",
      fullProgramTotal: "Бүтэн хөтөлбөрийн дүн",
      yearsSuffix: "жил",
      estTag: "Est.",
      ratioTuition: "Төлбөр",
      ratioHousing: "Байр",
      ratioLiving: "Амьжиргаа",
      updatedPrefix: "Ханш шинэчилсэн",
    },
    directory: {
      heading: "Сургуулиудын лавлагаа",
      colUniversity: "Их сургууль",
      colRegion: "Бүс",
      colType: "Төрөл",
      colBachelorTuition: "Бакалавр (Est.)",
      colMasterTuition: "Магистр (Est.)",
      colHousingRange: "Байр/сар (Est.)",
      colLink: "Албан ёсны",
      officialLink: "Вэбсайт",
      empty: "Тохирох сургууль олдсонгүй.",
    },
    apply: {
      heading: "Элсэлт ба тэтгэлэг",
      steps: [
        {
          title: "Хэл / TOPIK",
          detail: "Хөтөлбөр бүрийн TOPIK эсвэл англи хэлний шаардлагыг шалгана.",
        },
        {
          title: "Бүртгэл",
          detail: "Сургуулийн албан ёсны удирдамжийн дагуу материалаа илгээнэ.",
        },
        {
          title: "Виз (D-2 / D-4)",
          detail: "Урилгатайгаа хамт Элчин сайдын яаманд виз мэдүүлнэ.",
        },
        {
          title: "Ирэх",
          detail: "Байраа баталгаажуулж, гадаадын иргэний үнэмлэх (ARC) авна.",
        },
      ],
      gksTitle: "GKS — Солонгосын Засгийн газрын тэтгэлэг",
      gksText: "NIIED-ээс хэрэгжүүлдэг Засгийн газрын тэтгэлэгт хөтөлбөр.",
      gksLinkLabel: "Study in Korea GKS",
      portalTitle: "Study in Korea албан ёсны портал",
      portalText: "Гадаад оюутнуудад зориулсан БНСУ-ын албан ёсны портал.",
      portalLinkLabel: "studyinkorea.go.kr",
      timetableHeading: "Элсэлтийн хугацааны хүснэгт",
      timetableNote:
        "Өмнөх жилүүд дээр үндэслэсэн жишиг хугацаа. Нарийн огноог тухайн сургуулийн албан ёсны вэбсайтаас шалгана уу.",
      colUniversity: "Их сургууль",
      colRegion: "Бүс",
      colSpring: "Хаврын элсэлт (3-р сар)",
      colFall: "Намрын элсэлт (9-р сар)",
      colAdmissionsAid: "Элсэлт / Тэтгэлэг",
      colOfficialSite: "Албан ёсны вэб",
      officialOnly: "—",
      admissionsLabel: "Элсэлт",
      scholarshipLabel: "Тэтгэлэг",
      estSuffix: "(est.)",
    },
    footer: {
      disclaimer:
        "Бүх төлбөр, амьжиргааны зардлын тооцоо болон элсэлтийн хугацаа нь зөвхөн лавлагаанд зориулагдсан. Хамгийн сүүлийн үеийн шаардлага, төлбөр, тэтгэлгийн мэдээллийг сургуулийн албан ёсны вэбсайтаас заавал шалгана уу.",
    },
  },
  ne: {
    lang: "ne",
    htmlLang: "ne",
    siteTitle: "कोरियामा अध्ययन",
    currency: "NPR",
    metaTitle: "कोरियामा अध्ययन — ५० विश्वविद्यालय",
    metaDescription:
      "कोरियाका ५० प्रमुख विश्वविद्यालय — शिक्षण शुल्क, खर्च अनुमान, भर्ना समयतालिका र आधिकारिक लिङ्कहरू।",
    nav: {
      map: "नक्सा",
      cost: "खर्च",
      directory: "विश्वविद्यालय",
      apply: "आवेदन र छात्रवृत्ति",
    },
    heroTitle: "कोरियामा अध्ययन",
    heroSummary:
      "कोरियाका ५० विश्वविद्यालय — शुल्क, स्थान, भर्ना तालिका र आधिकारिक लिङ्कहरू।",
    quickMatch: {
      heading: "छिटो छनोट",
      formulaNote:
        "आधार: कार्यक्रम शुल्क + क्षेत्रीय मासिक आवास र जीवनयापन × १० महिना।",
      programLabel: "कार्यक्रम",
      regionLabel: "क्षेत्र",
      anywhere: "कुनै पनि",
      budgetLabel: "वार्षिक बजेट",
      budgetAll: "सीमा छैन",
      priorityLabel: "प्राथमिकता",
      priorityTop: "शीर्ष स्तर",
      priorityBalanced: "सन्तुलित",
      priorityBudget: "किफायती",
      colUniversity: "विश्वविद्यालय",
      colRegionType: "क्षेत्र / प्रकार",
      colEstAnnual: "वार्षिक अनुमान",
      colOfficial: "आधिकारिक",
      emptyMessage: "यस बजेट वा क्षेत्रमा मिल्ने विश्वविद्यालय भेटिएन।",
      expandRegionBtn: "सबै क्षेत्र हेर्नुहोस्",
      closestBudgetBtn: "नजिकको बजेट देखाउनुहोस्",
    },
    filters: {
      all: "सबै",
      seoul: "सियोल",
      metro: "उपत्यका वरपर",
      regional: "क्षेत्रीय",
      public: "सरकारी",
      private: "निजी",
      searchPlaceholder: "विश्वविद्यालय वा सहर खोज्नुहोस्",
      countSuffix: "विश्वविद्यालय",
    },
    map: {
      heading: "स्थान",
      insetLabel: "सियोल र वरपर",
      avgTuition: "वार्षिक शुल्क (सन्दर्भ)",
      estHousingRange: "मासिक आवास (Est.)",
      officialWebsite: "आधिकारिक वेबसाइट",
      admissionsLink: "भर्ना",
      scholarshipLink: "छात्रवृत्ति",
      selectHint: "नक्सामा कुनै बिन्दु छान्नुहोस्।",
      perYear: "/ वर्ष",
      perMonth: "/ महिना",
    },
    cost: {
      heading: "खर्च अनुमानक",
      formula: "वार्षिक शुल्क + (मासिक आवास + मासिक जीवनयापन) × महिना/वर्ष",
      programLabel: "कार्यक्रम",
      programBachelor: "स्नातक (४ वर्ष)",
      programMaster: "स्नातकोत्तर (२ वर्ष)",
      programLanguage: "भाषा कोर्स (१ वर्ष)",
      university: "विश्वविद्यालय",
      custom: "आफैं भर्नुहोस्",
      stayDuration: "वार्षिक बसाइ",
      months10: "१० महिना/वर्ष (बिदामा फर्कने)",
      months12: "१२ महिना/वर्ष (वर्षभरि बस्ने)",
      presets: "आवास विकल्प (Est.)",
      presetDorm: "होस्टल",
      presetSeoul: "कोठा (सियोल)",
      presetRegional: "कोठा (क्षेत्रीय)",
      presetBasis:
        "आधार (आधिकारिक तथ्याङ्क होइन): होस्टल (₩350k आवास + ₩500k खाना/यातायात/फोन); सियोल कोठा (₩750k भाडा/बत्तीपानी + ₩650k खर्च); क्षेत्रीय कोठा (₩450k भाडा/बत्तीपानी + ₩500k खर्च)।",
      annualTuition: "वार्षिक शुल्क (KRW)",
      monthlyHousing: "मासिक आवास (KRW)",
      monthlyLiving: "मासिक खर्च (KRW)",
      annualTotal: "वार्षिक जम्मा",
      fullProgramTotal: "पूरा कार्यक्रम जम्मा",
      yearsSuffix: "वर्ष",
      estTag: "Est.",
      ratioTuition: "शुल्क",
      ratioHousing: "आवास",
      ratioLiving: "खर्च",
      updatedPrefix: "विनिमय दर अद्यावधिक",
    },
    directory: {
      heading: "विश्वविद्यालय सन्दर्भ",
      colUniversity: "विश्वविद्यालय",
      colRegion: "क्षेत्र",
      colType: "प्रकार",
      colBachelorTuition: "स्नातक (Est.)",
      colMasterTuition: "स्नातकोत्तर (Est.)",
      colHousingRange: "आवास/महिना (Est.)",
      colLink: "आधिकारिक",
      officialLink: "वेबसाइट",
      empty: "मिल्ने विश्वविद्यालय भेटिएन।",
    },
    apply: {
      heading: "आवेदन र छात्रवृत्ति",
      steps: [
        {
          title: "भाषा / TOPIK",
          detail: "प्रत्येक कार्यक्रमको TOPIK वा अङ्ग्रेजी स्कोर आवश्यकता हेर्नुहोस्।",
        },
        {
          title: "आवेदन",
          detail: "विश्वविद्यालयको आधिकारिक निर्देशनअनुसार अनलाइन आवेदन दिनुहोस्।",
        },
        {
          title: "भिसा (D-2 / D-4)",
          detail: "भर्ना पत्रसहित कोरियाली दूतावासमा भिसाका लागि आवेदन दिनुहोस्।",
        },
        {
          title: "आगमन",
          detail: "आवास निश्चित गरी विदेशी दर्ता कार्ड (ARC) बनाउनुहोस्।",
        },
      ],
      gksTitle: "GKS — कोरिया सरकार छात्रवृत्ति",
      gksText: "NIIED द्वारा सञ्चालित सरकारी छात्रवृत्ति कार्यक्रम।",
      gksLinkLabel: "Study in Korea GKS",
      portalTitle: "Study in Korea आधिकारिक पोर्टल",
      portalText: "अन्तर्राष्ट्रिय विद्यार्थीका लागि कोरिया सरकारको आधिकारिक पोर्टल।",
      portalLinkLabel: "studyinkorea.go.kr",
      timetableHeading: "भर्ना समयतालिका",
      timetableNote:
        "विगतका सत्रहरूमा आधारित अनुमानित समय। सही मिति सधैं सम्बन्धित विश्वविद्यालयको आधिकारिक वेबसाइटमा जाँच गर्नुहोस्।",
      colUniversity: "विश्वविद्यालय",
      colRegion: "क्षेत्र",
      colSpring: "वसन्त भर्ना (मार्च)",
      colFall: "शरद भर्ना (सेप्टेम्बर)",
      colAdmissionsAid: "भर्ना / छात्रवृत्ति",
      colOfficialSite: "आधिकारिक साइट",
      officialOnly: "—",
      admissionsLabel: "भर्ना",
      scholarshipLabel: "छात्रवृत्ति",
      estSuffix: "(est.)",
    },
    footer: {
      disclaimer:
        "सबै शुल्क, जीवनयापन खर्चको अनुमान र आवेदन समयहरू सन्दर्भका लागि मात्र हुन्। कृपया नवीनतम आवश्यकता, शुल्क र छात्रवृत्तिहरू सधैं प्रत्येक विश्वविद्यालयको आधिकारिक वेबसाइटमा जाँच गर्नुहोस्।",
    },
  },
  ja: {
    lang: "ja",
    htmlLang: "ja",
    siteTitle: "韓国留学ガイド",
    currency: "JPY",
    metaTitle: "韓国留学ガイド — 50大学情報",
    metaDescription:
      "韓国の主要50大学 — 参考学費、費用シミュレーション、出願時期、公式サイトリンク。",
    nav: {
      map: "地図",
      cost: "費用",
      directory: "大学一覧",
      apply: "出願・奨学金",
    },
    heroTitle: "韓国留学ガイド",
    heroSummary: "韓国の主要50大学 — 参考学費・所在地・出願時期・公式サイト。",
    quickMatch: {
      heading: "クイック条件絞り込み",
      formulaNote: "算出基準：課程別学費 + 地域別の月額住居・生活費目安 × 10か月。",
      programLabel: "課程",
      regionLabel: "希望地域",
      anywhere: "指定なし",
      budgetLabel: "年間予算上限",
      budgetAll: "上限なし",
      priorityLabel: "優先項目",
      priorityTop: "上位校",
      priorityBalanced: "バランス",
      priorityBudget: "費用重視",
      colUniversity: "大学",
      colRegionType: "地域 / 区分",
      colEstAnnual: "年間目安",
      colOfficial: "公式",
      emptyMessage: "この予算・地域に該当する大学はありません。",
      expandRegionBtn: "地域を指定なしにする",
      closestBudgetBtn: "最も近い予算帯を表示",
    },
    filters: {
      all: "すべて",
      seoul: "ソウル",
      metro: "首都圏",
      regional: "地方",
      public: "国公立",
      private: "私立",
      searchPlaceholder: "大学名・都市を検索",
      countSuffix: "校",
    },
    map: {
      heading: "所在地",
      insetLabel: "ソウル・首都圏",
      avgTuition: "参考年間学費",
      estHousingRange: "月額住居費 (Est.)",
      officialWebsite: "公式サイト",
      admissionsLink: "入試情報",
      scholarshipLink: "奨学金",
      selectHint: "地図上の点を選択してください。",
      perYear: "/ 年",
      perMonth: "/ 月",
    },
    cost: {
      heading: "費用シミュレーター",
      formula: "年間学費 + (月額住居費 + 月額生活費) × 滞在月数/年",
      programLabel: "課程",
      programBachelor: "学部 (4年)",
      programMaster: "修士 (2年)",
      programLanguage: "語学堂 (1年)",
      university: "大学",
      custom: "自由入力",
      stayDuration: "年間滞在月数",
      months10: "10か月/年 (長期休暇は帰国)",
      months12: "12か月/年 (通年滞在)",
      presets: "生活プリセット (Est.)",
      presetDorm: "学生寮",
      presetSeoul: "一人暮らし(ソウル)",
      presetRegional: "一人暮らし(地方)",
      presetBasis:
        "算出根拠（公式統計ではありません）：学生寮（住居₩35万＋食費・交通・通信₩50万）／ソウル（家賃光熱₩75万＋生活費₩65万）／地方（家賃光熱₩45万＋生活費₩50万）。",
      annualTuition: "年間学費 (KRW)",
      monthlyHousing: "月額住居費 (KRW)",
      monthlyLiving: "月額生活費 (KRW)",
      annualTotal: "年間合計",
      fullProgramTotal: "全課程合計",
      yearsSuffix: "年",
      estTag: "Est.",
      ratioTuition: "学費",
      ratioHousing: "住居費",
      ratioLiving: "生活費",
      updatedPrefix: "為替更新",
    },
    directory: {
      heading: "大学参考情報",
      colUniversity: "大学",
      colRegion: "地域",
      colType: "区分",
      colBachelorTuition: "学部 (Est.)",
      colMasterTuition: "修士 (Est.)",
      colHousingRange: "住居費/月 (Est.)",
      colLink: "公式",
      officialLink: "サイト",
      empty: "該当する大学がありません。",
    },
    apply: {
      heading: "出願・奨学金",
      steps: [
        {
          title: "語学 / TOPIK",
          detail: "各大学・学科のTOPIKまたは英語スコア要件を確認します。",
        },
        {
          title: "出願",
          detail: "各大学の公式募集要項に従いオンライン出願・書類提出を行います。",
        },
        {
          title: "ビザ (D-2 / D-4)",
          detail: "標準入学許可書を用いて韓国大使館・領事館でビザを申請します。",
        },
        {
          title: "入国",
          detail: "住居を確定し、外国人登録証 (ARC) を申請します。",
        },
      ],
      gksTitle: "GKS — 韓国政府奨学金",
      gksText: "国立国際教育院 (NIIED) が運営する政府奨学金制度。",
      gksLinkLabel: "Study in Korea GKS",
      portalTitle: "Study in Korea 公式ポータル",
      portalText: "韓国政府公式の外国人留学生向け情報ポータル。",
      portalLinkLabel: "studyinkorea.go.kr",
      timetableHeading: "出願時期一覧",
      timetableNote:
        "過去の募集周期に基づく目安です。正確な日程は各大学の公式サイトでご確認ください。",
      colUniversity: "大学",
      colRegion: "地域",
      colSpring: "春学期 (3月入学) 目安",
      colFall: "秋学期 (9月入学) 目安",
      colAdmissionsAid: "入試 / 奨学金",
      colOfficialSite: "公式サイト",
      officialOnly: "—",
      admissionsLabel: "入試",
      scholarshipLabel: "奨学金",
      estSuffix: "(est.)",
    },
    footer: {
      disclaimer:
        "すべての学費・生活費の目安および出願時期は参考情報です。最新の出願要件・費用・奨学金は必ず各大学の公式サイトでご確認ください。",
    },
  },
};

export const STUDY_LANGS: StudyLang[] = [
  "en",
  "vi",
  "zh",
  "uz",
  "mn",
  "ne",
  "ja",
];

export function isStudyLang(value: string): value is StudyLang {
  return (
    value === "en" ||
    value === "vi" ||
    value === "zh" ||
    value === "uz" ||
    value === "mn" ||
    value === "ne" ||
    value === "ja"
  );
}

