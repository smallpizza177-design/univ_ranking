export type StudyLang = "en" | "vi" | "zh";
export type CurrencyCode = "USD" | "VND" | "CNY";
export type StudyRegion = "seoul" | "metro" | "regional";
export type EstablishmentType = "public" | "private";

export interface StudyDictionary {
  lang: StudyLang;
  htmlLang: string;
  currency: CurrencyCode;
  currencyLabel: string;
  metaTitle: string;
  metaDescription: string;
  heroTitle: string;
  heroSubtitle: string;
  dataNotice: string;
  filters: {
    regionLabel: string;
    typeLabel: string;
    all: string;
    seoul: string;
    metro: string;
    regional: string;
    public: string;
    private: string;
    searchPlaceholder: string;
    reset: string;
    showingCount: (count: number) => string;
  };
  map: {
    title: string;
    subtitle: string;
    selectedLabel: string;
    clickHint: string;
    useInCalculator: string;
    avgTuition: string;
    tuitionUnit: string;
  };
  calculator: {
    title: string;
    subtitle: string;
    formulaText: string;
    presetLabel: string;
    presetDorm: string;
    presetSeoulStudio: string;
    presetRegionalStudio: string;
    presetNotice: string;
    durationLabel: string;
    duration10: string;
    duration12: string;
    selectUniversity: string;
    customInputOption: string;
    annualTuition: string;
    monthlyHousing: string;
    monthlyLiving: string;
    estimatedTotal: string;
    krwUnit: string;
    breakdownTuition: string;
    breakdownHousing: string;
    breakdownLiving: string;
    fxNote: (updatedAt: string) => string;
  };
  directory: {
    title: string;
    subtitle: string;
    colUniversity: string;
    colRegion: string;
    colType: string;
    colTuition: string;
    colIntlStudents: string;
    colDormitory: string;
    colLinks: string;
    pendingData: string;
    officialSite: string;
    selectForCalc: string;
    selectedBadge: string;
    emptyResult: string;
    perYearShort: string;
  };
}

export const STUDY_DICTIONARIES: Record<StudyLang, StudyDictionary> = {
  en: {
    lang: "en",
    htmlLang: "en",
    currency: "USD",
    currencyLabel: "USD",
    metaTitle: "Studying in Korea | University Hub & Cost Calculator",
    metaDescription:
      "Explore 50 major Korean universities on a real province map, estimate annual study costs in KRW & USD, and access direct official university websites.",
    heroTitle: "Studying in Korea",
    heroSubtitle:
      "50 major Korean universities with a real province map, transparent cost estimator, and direct official links.",
    dataNotice:
      "Tuition figures are reference estimates from static sample data. Unverified fields (international enrollment, dormitory capacity) remain blank until linked to official open APIs.",
    filters: {
      regionLabel: "Region",
      typeLabel: "Type",
      all: "All",
      seoul: "Seoul",
      metro: "Gyeonggi / Incheon",
      regional: "Regional",
      public: "Public / National",
      private: "Private",
      searchPlaceholder: "Search university or city",
      reset: "Reset",
      showingCount: (count) => `${count} universities`,
    },
    map: {
      title: "University Map of Korea",
      subtitle: "Click a marker to inspect and load it into the cost calculator.",
      selectedLabel: "Selected",
      clickHint: "Hover or click a dot on the map",
      useInCalculator: "Loaded in Calculator",
      avgTuition: "Ref. Annual Tuition",
      tuitionUnit: "/ yr",
    },
    calculator: {
      title: "Study Cost Calculator",
      subtitle: "Estimate total study expenses in KRW and USD.",
      formulaText: "Formula: Tuition + (Monthly Housing + Monthly Living) × Months",
      presetLabel: "Living Presets",
      presetDorm: "Dormitory",
      presetSeoulStudio: "Off-campus (Seoul)",
      presetRegionalStudio: "Off-campus (Regional)",
      presetNotice: "Preset values are reference estimates, not official statistics.",
      durationLabel: "Stay Duration",
      duration10: "10 mo (Academic yr)",
      duration12: "12 mo (Full yr)",
      selectUniversity: "University",
      customInputOption: "Custom input",
      annualTuition: "Annual Tuition (KRW)",
      monthlyHousing: "Monthly Housing (KRW)",
      monthlyLiving: "Monthly Living (KRW)",
      estimatedTotal: "Estimated Total",
      krwUnit: "KRW",
      breakdownTuition: "Tuition",
      breakdownHousing: "Housing",
      breakdownLiving: "Living",
      fxNote: (updatedAt) => `Reference FX rate (${updatedAt})`,
    },
    directory: {
      title: "University Directory",
      subtitle:
        "Direct links go straight to each university's official website. Unverified fields are never fabricated.",
      colUniversity: "University",
      colRegion: "Region",
      colType: "Type",
      colTuition: "Ref. Tuition",
      colIntlStudents: "Intl. Students",
      colDormitory: "Dormitory",
      colLinks: "Official Link",
      pendingData: "Pending data",
      officialSite: "Official Website",
      selectForCalc: "Estimate",
      selectedBadge: "Selected",
      emptyResult: "No universities match the current filters.",
      perYearShort: "KRW/yr",
    },
  },
  vi: {
    lang: "vi",
    htmlLang: "vi",
    currency: "VND",
    currencyLabel: "VND",
    metaTitle: "Studying in Korea | Tra cứu Đại học & Chi phí Du học",
    metaDescription:
      "Khám phá 50 trường đại học Hàn Quốc trên bản đồ ranh giới tỉnh chính xác, ước tính chi phí KRW & VND và truy cập trực tiếp trang chủ chính thức.",
    heroTitle: "Studying in Korea",
    heroSubtitle:
      "50 trường đại học tiêu biểu tại Hàn Quốc: bản đồ ranh giới thật, bảng tính chi phí minh bạch và liên kết trang chủ chính thức.",
    dataNotice:
      "Học phí là số liệu mẫu tham khảo. Các mục chưa có dữ liệu chính thức (số du học sinh, ký túc xá) được để trống đến khi kết nối OpenAPI công khai.",
    filters: {
      regionLabel: "Khu vực",
      typeLabel: "Loại hình",
      all: "Tất cả",
      seoul: "Seoul",
      metro: "Gyeonggi / Incheon",
      regional: "Tỉnh khác",
      public: "Công lập / Quốc gia",
      private: "Tư thục",
      searchPlaceholder: "Tìm tên trường hoặc thành phố",
      reset: "Đặt lại",
      showingCount: (count) => `${count} trường đại học`,
    },
    map: {
      title: "Bản đồ Đại học Hàn Quốc",
      subtitle: "Nhấp vào một điểm để xem thông tin và chuyển vào bảng tính chi phí.",
      selectedLabel: "Đang chọn",
      clickHint: "Di chuột hoặc nhấp vào điểm trên bản đồ",
      useInCalculator: "Đã đưa vào bảng tính",
      avgTuition: "Học phí tham khảo",
      tuitionUnit: "/ năm",
    },
    calculator: {
      title: "Công cụ tính chi phí",
      subtitle: "Ước tính tổng chi phí du học bằng KRW và VND.",
      formulaText: "Công thức: Học phí + (Nhà ở/tháng + Sinh hoạt/tháng) × Số tháng",
      presetLabel: "Mức gợi ý",
      presetDorm: "Ký túc xá",
      presetSeoulStudio: "Thuê ngoài (Seoul)",
      presetRegionalStudio: "Thuê ngoài (Tỉnh)",
      presetNotice: "Các mức gợi ý chỉ mang tính tham khảo, không phải thống kê chính thức.",
      durationLabel: "Thời gian lưu trú",
      duration10: "10 tháng (Học kỳ)",
      duration12: "12 tháng (Cả năm)",
      selectUniversity: "Trường đại học",
      customInputOption: "Tự nhập",
      annualTuition: "Học phí năm (KRW)",
      monthlyHousing: "Nhà ở / tháng (KRW)",
      monthlyLiving: "Sinh hoạt / tháng (KRW)",
      estimatedTotal: "Tổng chi phí dự kiến",
      krwUnit: "KRW",
      breakdownTuition: "Học phí",
      breakdownHousing: "Nhà ở",
      breakdownLiving: "Sinh hoạt",
      fxNote: (updatedAt) => `Tỷ giá tham khảo (${updatedAt})`,
    },
    directory: {
      title: "Danh sách Trường đại học",
      subtitle:
        "Chỉ dẫn trực tiếp tới trang chủ chính thức của từng trường. Không tự tạo số liệu.",
      colUniversity: "Trường",
      colRegion: "Khu vực",
      colType: "Loại hình",
      colTuition: "Học phí TK",
      colIntlStudents: "Du học sinh",
      colDormitory: "Ký túc xá",
      colLinks: "Trang chính thức",
      pendingData: "Chờ dữ liệu",
      officialSite: "Trang chủ",
      selectForCalc: "Tính phí",
      selectedBadge: "Đang chọn",
      emptyResult: "Không tìm thấy trường phù hợp.",
      perYearShort: "KRW/năm",
    },
  },
  zh: {
    lang: "zh",
    htmlLang: "zh-CN",
    currency: "CNY",
    currencyLabel: "CNY",
    metaTitle: "Studying in Korea | 韩国大学信息与留学费用测算",
    metaDescription:
      "基于真实省市边界地图浏览50所韩国主要大学，使用KRW与CNY双币种透明测算留学费用，并直达各校官网。",
    heroTitle: "Studying in Korea",
    heroSubtitle:
      "面向国际学生的韩国50所主要大学指南：真实边界地图、透明费用测算与官网直达链接。",
    dataNotice:
      "学费为静态参考估算值；尚未接入官方公开数据的项目（留学生人数、宿舍信息）均标注为待接入，不作虚构。",
    filters: {
      regionLabel: "地区",
      typeLabel: "办学性质",
      all: "全部",
      seoul: "首尔",
      metro: "京畿 / 仁川",
      regional: "地方",
      public: "国公立",
      private: "私立",
      searchPlaceholder: "搜索大学名称或城市",
      reset: "重置",
      showingCount: (count) => `共 ${count} 所大学`,
    },
    map: {
      title: "韩国大学地图",
      subtitle: "点击地图节点查看概况并自动填入费用测算器。",
      selectedLabel: "当前选择",
      clickHint: "悬停或点击地图上的圆点",
      useInCalculator: "已填入测算器",
      avgTuition: "参考年学费",
      tuitionUnit: "/ 年",
    },
    calculator: {
      title: "留学费用测算器",
      subtitle: "按 KRW 与 CNY 同步估算总支出。",
      formulaText: "计算公式：学费 + (月住宿费 + 月生活费) × 居住月数",
      presetLabel: "住宿预设",
      presetDorm: "宿舍",
      presetSeoulStudio: "租房(首尔)",
      presetRegionalStudio: "租房(地方)",
      presetNotice: "预设数值仅为参考估算，非官方统计数据。",
      durationLabel: "居住月数",
      duration10: "10个月 (学年)",
      duration12: "12个月 (全年)",
      selectUniversity: "选择大学",
      customInputOption: "自定义输入",
      annualTuition: "年学费 (KRW)",
      monthlyHousing: "月住宿费 (KRW)",
      monthlyLiving: "月生活费 (KRW)",
      estimatedTotal: "预计总费用",
      krwUnit: "KRW",
      breakdownTuition: "学费",
      breakdownHousing: "住宿",
      breakdownLiving: "生活费",
      fxNote: (updatedAt) => `参考汇率 (${updatedAt})`,
    },
    directory: {
      title: "大学一览",
      subtitle: "仅提供各大学官网直达链接，不虚构招生细则或未验证数字。",
      colUniversity: "大学",
      colRegion: "地区",
      colType: "性质",
      colTuition: "参考学费",
      colIntlStudents: "留学生数",
      colDormitory: "宿舍信息",
      colLinks: "官方链接",
      pendingData: "数据待接入",
      officialSite: "官方网站",
      selectForCalc: "测算",
      selectedBadge: "已选",
      emptyResult: "没有符合筛选条件的大学。",
      perYearShort: "KRW/年",
    },
  },
};

export const STUDY_LANGS: StudyLang[] = ["en", "vi", "zh"];

export function isStudyLang(value: string): value is StudyLang {
  return value === "en" || value === "vi" || value === "zh";
}
