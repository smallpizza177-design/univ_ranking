import fs from "node:fs";
import path from "node:path";

const API_KEY = process.env.DATA_GO_KR_API_KEY?.trim();
const API_URL = process.env.DATA_GO_KR_API_URL?.trim();
const REFERENCE_YEAR = process.env.DATA_GO_KR_REF_YEAR?.trim() || null;
const OUTPUT_PATH = path.resolve(process.cwd(), "src/data/univ-public-data.json");

// Normalize raw API item fields to strict nullable schema without fabricating values.
function toNullableNumber(value) {
  if (value === null || value === undefined || value === "") return null;
  const parsed = Number(String(value).replace(/,/g, "").trim());
  if (!Number.isFinite(parsed) || parsed < 0) return null;
  return parsed;
}

function toNullableString(value) {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
}

/**
 * Extract array of university rows from typical data.go.kr JSON response shapes.
 * Adjust this mapper when binding to a specific Higher Education in Korea OpenAPI endpoint.
 */
function extractItems(json) {
  const candidates = [
    json?.response?.body?.items?.item,
    json?.response?.body?.items,
    json?.body?.items?.item,
    json?.body?.items,
    json?.data,
    json?.items,
  ];
  for (const c of candidates) {
    if (Array.isArray(c)) return c;
  }
  return [];
}

/**
 * Map a raw OpenAPI row into a normalized record.
 * Never invent dummy/estimated numbers; missing fields stay null.
 */
function mapPublicRow(row) {
  const nameKo = toNullableString(
    row?.schlNm ?? row?.schoolName ?? row?.univNm ?? row?.nameKo ?? row?.학교명
  );
  if (!nameKo) return null;

  return {
    nameKo,
    annualTuitionKRW: toNullableNumber(
      row?.avgTuition ?? row?.tuition ?? row?.평균등록금
    ),
    internationalStudents: toNullableNumber(
      row?.intlStudents ?? row?.foreignStudentCnt ?? row?.외국인학생수
    ),
    dormitoryCapacityRate: toNullableNumber(
      row?.dormitoryRate ?? row?.dormAcceptRate ?? row?.기숙사수용률
    ),
    dormitoryFeeMonthlyKRW: toNullableNumber(
      row?.dormitoryFeeMonthly ?? row?.dormFee ?? null
    ),
    dormitoryInfo: toNullableString(row?.dormitoryInfo ?? null),
    referenceYear: toNullableString(
      row?.svyYr ?? row?.baseYear ?? row?.기준연도 ?? REFERENCE_YEAR
    ),
  };
}

function loadExisting() {
  try {
    return JSON.parse(fs.readFileSync(OUTPUT_PATH, "utf8"));
  } catch {
    return {
      updatedAt: null,
      referenceYear: null,
      source: {
        agency: "한국대학교육협의회 (대학알리미) / 공공데이터포털",
        license: "공공누리 제0·1유형 개방 데이터 연동 예정",
        url: "https://www.academyinfo.go.kr",
      },
      records: {},
    };
  }
}

async function main() {
  if (!API_KEY) {
    console.log("DATA_GO_KR_API_KEY not set, skipping university data sync");
    process.exit(0);
  }

  if (!API_URL) {
    console.log(
      "DATA_GO_KR_API_URL not configured. Set the target KOGL Type 0/1 OpenAPI endpoint URL before syncing."
    );
    process.exit(0);
  }

  const endpoint = new URL(API_URL);
  if (!endpoint.searchParams.has("serviceKey")) {
    endpoint.searchParams.set("serviceKey", API_KEY);
  }
  if (!endpoint.searchParams.has("type") && !endpoint.searchParams.has("_type")) {
    endpoint.searchParams.set("_type", "json");
  }
  if (REFERENCE_YEAR && !endpoint.searchParams.has("svyYr")) {
    endpoint.searchParams.set("svyYr", REFERENCE_YEAR);
  }

  console.log(`Fetching public university data from ${endpoint.origin}${endpoint.pathname} ...`);

  let response;
  try {
    response = await fetch(endpoint.toString(), {
      signal: AbortSignal.timeout(15000),
      headers: { Accept: "application/json" },
    });
  } catch (err) {
    console.error("Failed to fetch public university data:", err instanceof Error ? err.message : err);
    console.error("Keeping existing src/data/univ-public-data.json unchanged.");
    process.exit(1);
  }

  if (!response.ok) {
    console.error(`Public API returned HTTP ${response.status}. Keeping existing univ-public-data.json.`);
    process.exit(1);
  }

  let json;
  try {
    json = await response.json();
  } catch (err) {
    console.error("Invalid JSON from public API:", err instanceof Error ? err.message : err);
    process.exit(1);
  }

  const items = extractItems(json);
  if (items.length === 0) {
    console.warn("No items found in public API response. Keeping existing univ-public-data.json.");
    process.exit(0);
  }

  const existing = loadExisting();
  const nextRecords = { ...(existing.records ?? {}) };

  let mappedCount = 0;
  for (const row of items) {
    const mapped = mapPublicRow(row);
    if (!mapped) continue;
    nextRecords[mapped.nameKo] = {
      annualTuitionKRW: mapped.annualTuitionKRW,
      internationalStudents: mapped.internationalStudents,
      dormitoryCapacityRate: mapped.dormitoryCapacityRate,
      dormitoryFeeMonthlyKRW: mapped.dormitoryFeeMonthlyKRW,
      dormitoryInfo: mapped.dormitoryInfo,
      referenceYear: mapped.referenceYear,
    };
    mappedCount += 1;
  }

  if (mappedCount === 0) {
    console.warn("No rows matched schema mapper. Keeping existing univ-public-data.json.");
    process.exit(0);
  }

  const payload = {
    updatedAt: new Date().toISOString().slice(0, 10),
    referenceYear: REFERENCE_YEAR,
    source: existing.source ?? {
      agency: "한국대학교육협의회 (대학알리미) / 공공데이터포털",
      license: "공공누리 제0·1유형 개방 데이터",
      url: "https://www.academyinfo.go.kr",
    },
    records: nextRecords,
  };

  fs.mkdirSync(path.dirname(OUTPUT_PATH), { recursive: true });
  fs.writeFileSync(OUTPUT_PATH, `${JSON.stringify(payload, null, 2)}\n`, "utf8");
  console.log(`Updated ${OUTPUT_PATH} with ${mappedCount} mapped records.`);
}

main();
