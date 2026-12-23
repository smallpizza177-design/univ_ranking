import fs from "node:fs";
import path from "node:path";

const FX_API_URL = process.env.FX_API_URL || "https://open.er-api.com/v6/latest/KRW";
const TARGET_CURRENCIES = ["USD", "VND", "CNY", "UZS", "MNT", "NPR", "JPY"];
const OUTPUT_PATH = path.resolve(process.cwd(), "src/data/fx-rates.json");

function isValidPositiveRate(value) {
  return typeof value === "number" && Number.isFinite(value) && value > 0;
}

function formatDateYYYYMMDD(date) {
  return date.toISOString().slice(0, 10);
}

async function main() {
  console.log(`Fetching FX rates from ${FX_API_URL} ...`);

  let response;
  try {
    response = await fetch(FX_API_URL, {
      signal: AbortSignal.timeout(15000),
      headers: { Accept: "application/json" },
    });
  } catch (err) {
    console.error("Failed to fetch FX rates:", err instanceof Error ? err.message : err);
    console.error("Keeping existing src/data/fx-rates.json unchanged.");
    process.exit(1);
  }

  if (!response.ok) {
    console.error(`FX API returned HTTP ${response.status}. Keeping existing fx-rates.json.`);
    process.exit(1);
  }

  let data;
  try {
    data = await response.json();
  } catch (err) {
    console.error("Invalid JSON from FX API:", err instanceof Error ? err.message : err);
    process.exit(1);
  }

  if (!data || data.result === "error" || typeof data.rates !== "object" || data.rates === null) {
    console.error("Unexpected FX API response structure. Keeping existing fx-rates.json.");
    process.exit(1);
  }

  const nextRates = {};
  for (const code of TARGET_CURRENCIES) {
    const rate = data.rates[code];
    if (!isValidPositiveRate(rate)) {
      console.error(`Invalid rate for ${code}: ${String(rate)}. Keeping existing fx-rates.json.`);
      process.exit(1);
    }
    nextRates[code] = rate;
  }

  let updatedAt = formatDateYYYYMMDD(new Date());
  if (typeof data.time_last_update_unix === "number" && Number.isFinite(data.time_last_update_unix)) {
    updatedAt = formatDateYYYYMMDD(new Date(data.time_last_update_unix * 1000));
  }

  const payload = {
    base: "KRW",
    updatedAt,
    source: "https://open.er-api.com",
    rates: nextRates,
  };

  fs.mkdirSync(path.dirname(OUTPUT_PATH), { recursive: true });
  fs.writeFileSync(OUTPUT_PATH, `${JSON.stringify(payload, null, 2)}\n`, "utf8");
  console.log(`Updated ${OUTPUT_PATH} (updatedAt=${updatedAt}):`, nextRates);
}

main();
