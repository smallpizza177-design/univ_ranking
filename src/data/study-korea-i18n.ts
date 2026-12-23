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
    selectUniversity: string;
    customInputOption: string;
    annualTuition: string;
    monthlyHousing: string;
    monthlyLiving: string;
    monthsPerYear: string;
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
    admissions: string;
    scholarship: string;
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
      "Explore 50 major Korean universities on an interactive map, estimate annual study costs in KRW & USD, and access official admissions and scholarship portals.",
    heroTitle: "Studying in Korea",
    heroSubtitle:
      "A calm, structured guide to 50 major Korean universities—map overview, annual cost estimator, and official admissions links.",
    dataNotice:
      "Note: Tuition figures are reference estimates from static sample data. Unverified fields (international enrollment, dormitory capacity, TOPIK/scholarship details) are left blank until linked to official open APIs.",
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
      title: "Annual Cost Calculator",
      subtitle: "Estimate total yearly study expenses in KRW and USD.",
      selectUniversity: "University",
      customInputOption: "Custom input",
      annualTuition: "Annual Tuition (KRW)",
      monthlyHousing: "Housing / Dormitory (KRW / mo)",
      monthlyLiving: "Living Expenses (KRW / mo)",
      monthsPerYear: "Living Months / yr",
      estimatedTotal: "Estimated Annual Total",
      krwUnit: "KRW",
      breakdownTuition: "Tuition",
      breakdownHousing: "Housing",
      breakdownLiving: "Living",
      fxNote: (updatedAt) =>
        `Converted using temporary reference FX rate (updated ${updatedAt}).`,
    },
    directory: {
      title: "University Directory",
      subtitle:
        "Official links for admissions, scholarships, and language programs are provided instead of fabricated figures.",
      colUniversity: "University",
      colRegion: "Region",
      colType: "Type",
      colTuition: "Ref. Tuition",
      colIntlStudents: "Intl. Students",
      colDormitory: "Dormitory",
      colLinks: "Official Links",
      pendingData: "Pending data",
      officialSite: "Website",
      admissions: "Admissions",
      scholarship: "Scholarships",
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
      "Khám phá 50 trường đại học tiêu biểu tại Hàn Quốc trên bản đồ, ước tính chi phí du học hằng năm bằng KRW & VND và truy cập cổng tuyển sinh chính thức.",
    heroTitle: "Studying in Korea",
    heroSubtitle:
      "Cẩm nang tối giản về 50 trường đại học Hàn Quốc: bản đồ vị trí, công cụ tính chi phí hằng năm và liên kết tuyển sinh chính thức.",
    dataNotice:
      "Lưu ý: Học phí là số liệu mẫu tham khảo. Các mục chưa có dữ liệu chính thức (số du học sinh, ký túc xá, điều kiện TOPIK/học bổng) được để trống và sẽ cập nhật qua OpenAPI công khai.",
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
      title: "Công cụ tính chi phí năm",
      subtitle: "Ước tính tổng chi phí du học một năm bằng KRW và VND.",
      selectUniversity: "Trường đại học",
      customInputOption: "Tự nhập",
      annualTuition: "Học phí năm (KRW)",
      monthlyHousing: "Ký túc xá / Nhà ở (KRW / tháng)",
      monthlyLiving: "Sinh hoạt phí (KRW / tháng)",
      monthsPerYear: "Số tháng sinh hoạt / năm",
      estimatedTotal: "Tổng chi phí dự kiến / năm",
      krwUnit: "KRW",
      breakdownTuition: "Học phí",
      breakdownHousing: "Nhà ở",
      breakdownLiving: "Sinh hoạt",
      fxNote: (updatedAt) =>
        `Quy đổi theo tỷ giá tham khảo tạm thời (cập nhật ${updatedAt}).`,
    },
    directory: {
      title: "Danh sách Trường đại học",
      subtitle:
        "Thông tin tuyển sinh, học bổng và tiếng Hàn được dẫn trực tiếp tới trang chính thức thay vì tự tạo số liệu.",
      colUniversity: "Trường",
      colRegion: "Khu vực",
      colType: "Loại hình",
      colTuition: "Học phí TK",
      colIntlStudents: "Du học sinh",
      colDormitory: "Ký túc xá",
      colLinks: "Trang chính thức",
      pendingData: "Chờ dữ liệu",
      officialSite: "Trang chủ",
      admissions: "Tuyển sinh",
      scholarship: "Học bổng",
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
      "在韩国地图上浏览50所主要大学，使用KRW与CNY双币种测算年度留学费用，并直达各校官方招生与奖学金查询入口。",
    heroTitle: "Studying in Korea",
    heroSubtitle:
      "面向国际学生的韩国50所主要大学指南：地图分布、年度费用测算与官方招生入口。",
    dataNotice:
      "说明：学费为静态参考估算值；尚未接入官方公开数据的项目（留学生人数、宿舍容量、TOPIK与奖学金细则）均标注为待接入，不作虚构。",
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
      title: "年度费用测算器",
      subtitle: "按 KRW 与 CNY 同步估算全年留学支出。",
      selectUniversity: "选择大学",
      customInputOption: "自定义输入",
      annualTuition: "年学费 (KRW)",
      monthlyHousing: "宿舍 / 住宿费 (KRW / 月)",
      monthlyLiving: "生活费 (KRW / 月)",
      monthsPerYear: "全年生活月数",
      estimatedTotal: "预计年度总费用",
      krwUnit: "KRW",
      breakdownTuition: "学费",
      breakdownHousing: "住宿",
      breakdownLiving: "生活费",
      fxNote: (updatedAt) =>
        `按临时参考汇率换算（更新于 ${updatedAt}）。`,
    },
    directory: {
      title: "大学一览",
      subtitle:
        "招生条件（TOPIK等）、奖学金及语学堂细则均通过官方链接查阅，不虚构数字。",
      colUniversity: "大学",
      colRegion: "地区",
      colType: "性质",
      colTuition: "参考学费",
      colIntlStudents: "留学生数",
      colDormitory: "宿舍信息",
      colLinks: "官方入口",
      pendingData: "数据待接入",
      officialSite: "官网",
      admissions: "招生信息",
      scholarship: "奖学金",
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
