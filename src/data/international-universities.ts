import { UNIVERSITIES } from "@/lib/universities";
import type { University } from "@/lib/types";
import type { EstablishmentType, StudyRegion } from "./study-korea-i18n";
import publicDataRaw from "./univ-public-data.json";

interface PublicUnivRecord {
  annualTuitionKRW?: number | null;
  internationalStudents?: number | null;
  dormitoryCapacityRate?: number | null;
  dormitoryFeeMonthlyKRW?: number | null;
  dormitoryInfo?: string | null;
  referenceYear?: string | null;
}

interface PublicDataFile {
  updatedAt: string | null;
  referenceYear: string | null;
  source: {
    agency: string;
    license: string;
    url: string;
  };
  records: Record<string, PublicUnivRecord>;
}

const publicData = publicDataRaw as PublicDataFile;

export const PUBLIC_DATA_SOURCE = {
  updatedAt: publicData.updatedAt,
  referenceYear: publicData.referenceYear,
  agency: publicData.source.agency,
  license: publicData.source.license,
  url: publicData.source.url,
};

/**
 * International hub schema separated from core ranking dataset so it can later be
 * swapped with Public Data Portal OpenAPI / KOGL Type 0 or Type 1 datasets.
 * Note: Do NOT fabricate unverified numbers (internationalStudents, dormitoryInfo, etc.).
 */
export interface InternationalUniversityRecord {
  slug: string;
  nameKo: string;
  nameEn: string;
  cityKo: string;
  region: StudyRegion;
  establishment: EstablishmentType;
  lat: number;
  lng: number;
  annualTuitionKRW: number; // Public API value if present, else static reference estimate (만원 * 10,000)
  websiteUrl: string;
  admissionsUrl: string; // Official admissions / international office search link
  scholarshipUrl: string; // Official scholarship search link
  internationalStudents: number | null; // Null until verified open API integration
  dormitoryInfo: string | null; // Null until verified open API integration
  rank: number;
}

interface GeoMeta {
  lat: number;
  lng: number;
  establishment: EstablishmentType;
}

// Approximate campus coordinates & establishment type for map display only.
const GEO_META_BY_SLUG: Record<string, GeoMeta> = {
  snu: { lat: 37.4599, lng: 126.9519, establishment: "public" },
  kaist: { lat: 36.3721, lng: 127.3604, establishment: "public" },
  postech: { lat: 36.014, lng: 129.3216, establishment: "private" },
  yonsei: { lat: 37.5658, lng: 126.9386, establishment: "private" },
  korea: { lat: 37.5894, lng: 127.0322, establishment: "private" },
  skku: { lat: 37.5882, lng: 126.9936, establishment: "private" },
  unist: { lat: 35.5731, lng: 129.1895, establishment: "public" },
  hanyang: { lat: 37.5572, lng: 127.0454, establishment: "private" },
  sogang: { lat: 37.5509, lng: 126.941, establishment: "private" },
  gist: { lat: 35.2286, lng: 126.8475, establishment: "public" },
  dgist: { lat: 35.7024, lng: 128.4545, establishment: "public" },
  khu: { lat: 37.5965, lng: 127.0525, establishment: "private" },
  cau: { lat: 37.5051, lng: 126.9571, establishment: "private" },
  uos: { lat: 37.5839, lng: 127.0588, establishment: "public" },
  ewha: { lat: 37.5619, lng: 126.9468, establishment: "private" },
  hufs: { lat: 37.5973, lng: 127.0588, establishment: "private" },
  konkuk: { lat: 37.5408, lng: 127.0793, establishment: "private" },
  pnu: { lat: 35.2335, lng: 129.0793, establishment: "public" },
  knu: { lat: 35.8901, lng: 128.6119, establishment: "public" },
  dongguk: { lat: 37.5582, lng: 127.0002, establishment: "private" },
  ajou: { lat: 37.2829, lng: 127.0462, establishment: "private" },
  inha: { lat: 37.4501, lng: 126.6535, establishment: "private" },
  sejong: { lat: 37.5503, lng: 127.0731, establishment: "private" },
  hongik: { lat: 37.5515, lng: 126.925, establishment: "private" },
  kookmin: { lat: 37.611, lng: 126.997, establishment: "private" },
  cnu: { lat: 36.3665, lng: 127.3446, establishment: "public" },
  soongsil: { lat: 37.4963, lng: 126.9572, establishment: "private" },
  jnu: { lat: 35.1757, lng: 126.9056, establishment: "public" },
  sookmyung: { lat: 37.5464, lng: 126.9647, establishment: "private" },
  seoultech: { lat: 37.6317, lng: 127.0775, establishment: "public" },
  kwangwoon: { lat: 37.6194, lng: 127.0598, establishment: "private" },
  dankook: { lat: 37.3216, lng: 127.1268, establishment: "private" },
  jbnu: { lat: 35.8468, lng: 127.1294, establishment: "public" },
  gachon: { lat: 37.4507, lng: 127.1288, establishment: "private" },
  inu: { lat: 37.3752, lng: 126.6328, establishment: "public" },
  myongji: { lat: 37.5802, lng: 126.9234, establishment: "private" },
  sangmyung: { lat: 37.6026, lng: 126.9553, establishment: "private" },
  kangwon: { lat: 37.8695, lng: 127.7445, establishment: "public" },
  cbnu: { lat: 36.6285, lng: 127.4563, establishment: "public" },
  catholic: { lat: 37.4864, lng: 126.8017, establishment: "private" },
  pknu: { lat: 35.1337, lng: 129.1032, establishment: "public" },
  donga: { lat: 35.1151, lng: 128.9682, establishment: "private" },
  yu: { lat: 35.8361, lng: 128.7544, establishment: "private" },
  hallym: { lat: 37.8861, lng: 127.7379, establishment: "private" },
  ulsan: { lat: 35.5439, lng: 129.2564, establishment: "private" },
  gnu: { lat: 35.1544, lng: 128.1003, establishment: "public" },
  chosun: { lat: 35.1422, lng: 126.9336, establishment: "private" },
  "jnu-jeju": { lat: 33.4559, lng: 126.5618, establishment: "public" },
  kyonggi: { lat: 37.3005, lng: 127.0358, establishment: "private" },
  hansung: { lat: 37.5825, lng: 127.0102, establishment: "private" },
};

function mapRegion(u: University): StudyRegion {
  if (u.region === "서울") return "seoul";
  if (u.region === "경기/인천") return "metro";
  return "regional";
}

function getHostname(url: string): string {
  try {
    return new URL(url).hostname;
  } catch {
    return "";
  }
}

export const INTERNATIONAL_UNIVERSITIES: InternationalUniversityRecord[] =
  UNIVERSITIES.map((u) => {
    const geo = GEO_META_BY_SLUG[u.slug] ?? {
      lat: 36.5,
      lng: 127.8,
      establishment: "private",
    };
    const host = getHostname(u.website);
    const admissionsUrl = host
      ? `https://www.google.com/search?q=${encodeURIComponent(`site:${host} international admissions OR TOPIK OR 외국인 입학`)}`
      : u.website;
    const scholarshipUrl = host
      ? `https://www.google.com/search?q=${encodeURIComponent(`site:${host} international scholarship OR 장학금`)}`
      : u.website;

    const pub = publicData.records?.[u.name];
    const resolvedTuition =
      typeof pub?.annualTuitionKRW === "number" && pub.annualTuitionKRW > 0
        ? pub.annualTuitionKRW
        : u.tuition * 10000;
    const resolvedIntlStudents =
      typeof pub?.internationalStudents === "number"
        ? pub.internationalStudents
        : null;
    const resolvedDormitoryInfo =
      typeof pub?.dormitoryInfo === "string" && pub.dormitoryInfo.trim().length > 0
        ? pub.dormitoryInfo
        : typeof pub?.dormitoryCapacityRate === "number"
        ? `${pub.dormitoryCapacityRate}%`
        : null;

    return {
      slug: u.slug,
      nameKo: u.name,
      nameEn: u.englishName,
      cityKo: u.city,
      region: mapRegion(u),
      establishment: geo.establishment,
      lat: geo.lat,
      lng: geo.lng,
      annualTuitionKRW: resolvedTuition,
      websiteUrl: u.website,
      admissionsUrl,
      scholarshipUrl,
      internationalStudents: resolvedIntlStudents,
      dormitoryInfo: resolvedDormitoryInfo,
      rank: u.rank,
    };
  });
