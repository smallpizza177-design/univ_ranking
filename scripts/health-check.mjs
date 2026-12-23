import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const UNIV_LIB_PATH = path.resolve(ROOT, "src/lib/universities.ts");
const INTL_DATA_PATH = path.resolve(ROOT, "src/data/international-universities.ts");
const FX_PATH = path.resolve(ROOT, "src/data/fx-rates.json");
const REPORT_PATH = path.resolve(ROOT, "health-report.md");

const TIMEOUT_MS = 8000;
const CONCURRENCY = 6;
const FX_STALE_DAYS = 30;
const APPLY_REDIRECTS = process.argv.includes("--apply-redirects");

const HEADERS = {
  "User-Agent":
    "Mozilla/5.0 (compatible; StudyingInKoreaHealthCheck/1.0; +https://github.com/smallpizza177-design/univ_ranking)",
  Accept: "text/html,application/xhtml+xml,*/*;q=0.8",
};

function getRegistrableDomain(hostname) {
  const parts = hostname.toLowerCase().replace(/^www\./, "").split(".").filter(Boolean);
  if (parts.length <= 2) return parts.join(".");
  const lastTwo = parts.slice(-2).join(".");
  // Korean and common academic multi-part TLDs: ac.kr, go.kr, co.kr, or.kr, etc.
  if (
    /^(ac|go|co|or|ne|re|pe)\.kr$/.test(lastTwo) &&
    parts.length >= 3
  ) {
    return parts.slice(-3).join(".");
  }
  return lastTwo;
}

function isSameDomainFamily(urlA, urlB) {
  try {
    const hostA = new URL(urlA).hostname;
    const hostB = new URL(urlB).hostname;
    return getRegistrableDomain(hostA) === getRegistrableDomain(hostB);
  } catch {
    return false;
  }
}

function normalizeUrlForCompare(raw) {
  try {
    const u = new URL(raw);
    // Strip trailing slash only on root path for clean matching
    if (u.pathname === "/" && !u.search && !u.hash) {
      return `${u.protocol}//${u.host}`;
    }
    return u.toString();
  } catch {
    return raw.trim();
  }
}

function extractEntries() {
  const entries = [];

  // 1. Official website URLs from src/lib/universities.ts
  if (fs.existsSync(UNIV_LIB_PATH)) {
    const content = fs.readFileSync(UNIV_LIB_PATH, "utf8");
    const blockRegex = /slug:\s*"([^"]+)"[\s\S]*?website:\s*"(https?:\/\/[^"]+)"/g;
    let match;
    while ((match = blockRegex.exec(content)) !== null) {
      entries.push({
        slug: match[1],
        field: "officialUrl",
        url: match[2],
        sourceFile: "src/lib/universities.ts",
      });
    }
  }

  // 2. Verified admissionsUrl / scholarshipUrl from src/data/international-universities.ts
  if (fs.existsSync(INTL_DATA_PATH)) {
    const content = fs.readFileSync(INTL_DATA_PATH, "utf8");
    const mapMatch = content.match(
      /const\s+VERIFIED_PORTAL_LINKS[\s\S]*?=\s*\{([\s\S]*?)\};/
    );
    if (mapMatch) {
      const body = mapMatch[1];
      const lineRegex = /([a-z0-9-]+):\s*\{([^}]+)\}/gi;
      let m;
      while ((m = lineRegex.exec(body)) !== null) {
        const slug = m[1];
        const inner = m[2];
        const admMatch = inner.match(/admissionsUrl:\s*"(https?:\/\/[^"]+)"/);
        if (admMatch) {
          entries.push({
            slug,
            field: "admissionsUrl",
            url: admMatch[1],
            sourceFile: "src/data/international-universities.ts",
          });
        }
        const schMatch = inner.match(/scholarshipUrl:\s*"(https?:\/\/[^"]+)"/);
        if (schMatch) {
          entries.push({
            slug,
            field: "scholarshipUrl",
            url: schMatch[1],
            sourceFile: "src/data/international-universities.ts",
          });
        }
      }
    }
  }

  return entries;
}

async function fetchManual(url, method) {
  return fetch(url, {
    method,
    redirect: "manual",
    headers: HEADERS,
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
}

async function fetchFollow(url) {
  return fetch(url, {
    method: "GET",
    redirect: "follow",
    headers: HEADERS,
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
}

async function checkOne(entry) {
  const { url } = entry;
  let res;

  try {
    res = await fetchManual(url, "HEAD");
    if (res.status === 405 || res.status === 403 || res.status === 400 || res.status === 501) {
      res = await fetchManual(url, "GET");
    }
  } catch {
    // HEAD failed (network/reset/timeout) — fallback to GET once
    try {
      res = await fetchManual(url, "GET");
    } catch (err) {
      const reason =
        err instanceof Error && err.name === "TimeoutError"
          ? "timeout"
          : err instanceof Error
          ? err.message
          : "network error";
      return { ...entry, category: "broken", status: null, note: reason };
    }
  }

  // Cancel body stream immediately to keep memory/time low
  try {
    await res.body?.cancel();
  } catch {
    // ignore
  }

  const status = res.status;

  if (status >= 200 && status < 300) {
    return { ...entry, category: "ok", status, note: "OK" };
  }

  if (status === 301 || status === 308) {
    const location = res.headers.get("location");
    if (!location) {
      return { ...entry, category: "broken", status, note: "redirect without Location header" };
    }

    let targetUrl;
    try {
      targetUrl = new URL(location, url).toString();
    } catch {
      return { ...entry, category: "broken", status, note: `invalid redirect Location: ${location}` };
    }

    const normFrom = normalizeUrlForCompare(url);
    const normTo = normalizeUrlForCompare(targetUrl);

    if (normFrom === normTo) {
      return { ...entry, category: "ok", status, note: "OK (same normalized URL)" };
    }

    if (!isSameDomainFamily(url, targetUrl)) {
      return {
        ...entry,
        category: "broken",
        status,
        note: `cross-domain redirect (${targetUrl})`,
      };
    }

    // Verify target actually resolves cleanly before marking as safe redirect
    try {
      const targetRes = await fetchFollow(targetUrl);
      const tStatus = targetRes.status;
      try {
        await targetRes.body?.cancel();
      } catch {
        // ignore
      }
      if (tStatus >= 200 && tStatus < 300) {
        return {
          ...entry,
          category: "redirect",
          status,
          targetUrl: normTo,
          note: `${status} → ${normTo}`,
        };
      }
      return {
        ...entry,
        category: "broken",
        status: tStatus,
        note: `redirect target returned HTTP ${tStatus} (${normTo})`,
      };
    } catch (err) {
      return {
        ...entry,
        category: "broken",
        status,
        note: `redirect target failed (${normTo}): ${err instanceof Error ? err.message : "error"}`,
      };
    }
  }

  // Temporary redirects (302/303/307): treat as alive, do not auto-rewrite
  if (status === 302 || status === 303 || status === 307) {
    return {
      ...entry,
      category: "ok",
      status,
      note: `temporary redirect (${status})`,
    };
  }

  if (status === 403) {
    return { ...entry, category: "broken", status, note: "HTTP 403 (possible bot block)" };
  }

  return { ...entry, category: "broken", status, note: `HTTP ${status}` };
}

async function runWithConcurrency(items, worker, limit) {
  const results = new Array(items.length);
  let cursor = 0;

  async function next() {
    while (cursor < items.length) {
      const idx = cursor++;
      results[idx] = await worker(items[idx]);
    }
  }

  const runners = Array.from({ length: Math.min(limit, items.length) }, () => next());
  await Promise.all(runners);
  return results;
}

function checkFxFreshness() {
  if (!fs.existsSync(FX_PATH)) {
    return { ok: false, updatedAt: null, ageDays: null, note: "fx-rates.json missing" };
  }
  try {
    const json = JSON.parse(fs.readFileSync(FX_PATH, "utf8"));
    const updatedAt = json?.updatedAt;
    if (typeof updatedAt !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(updatedAt)) {
      return { ok: false, updatedAt: String(updatedAt), ageDays: null, note: "invalid updatedAt format" };
    }
    const updatedDate = new Date(`${updatedAt}T00:00:00Z`);
    const now = new Date();
    const ageDays = Math.floor((now.getTime() - updatedDate.getTime()) / (1000 * 60 * 60 * 24));
    const ok = ageDays <= FX_STALE_DAYS;
    return {
      ok,
      updatedAt,
      ageDays,
      note: ok ? `OK (${ageDays} days old)` : `STALE (${ageDays} days old, threshold ${FX_STALE_DAYS}d)`,
    };
  } catch (err) {
    return { ok: false, updatedAt: null, ageDays: null, note: `parse error: ${err instanceof Error ? err.message : "unknown"}` };
  }
}

function applySafeRedirects(redirects) {
  let appliedCount = 0;
  const byFile = new Map();
  for (const r of redirects) {
    if (!byFile.has(r.sourceFile)) byFile.set(r.sourceFile, []);
    byFile.get(r.sourceFile).push(r);
  }

  for (const [relFile, list] of byFile.entries()) {
    const fullPath = path.resolve(ROOT, relFile);
    let content = fs.readFileSync(fullPath, "utf8");
    let fileChanged = false;

    for (const r of list) {
      const fromToken = `"${r.url}"`;
      const toToken = `"${r.targetUrl}"`;
      if (content.includes(fromToken)) {
        content = content.replaceAll(fromToken, toToken);
        appliedCount += 1;
        fileChanged = true;
      }
    }

    if (fileChanged) {
      fs.writeFileSync(fullPath, content, "utf8");
    }
  }
  return appliedCount;
}

function writeGithubOutput(vars) {
  const outputPath = process.env.GITHUB_OUTPUT;
  if (!outputPath) return;
  const lines = Object.entries(vars).map(([k, v]) => `${k}=${v}`);
  fs.appendFileSync(outputPath, `${lines.join("\n")}\n`, "utf8");
}

function buildReportMarkdown({ dateStr, fx, ok, redirects, broken, total, appliedCount }) {
  const lines = [
    "# Studying in Korea — Semi-Annual Health Report",
    "",
    `- **Checked at (UTC):** ${dateStr}`,
    `- **Total URLs checked:** ${total}`,
    `- **OK (2xx / temp redirect):** ${ok.length}`,
    `- **Permanent Redirects (301/308, same domain):** ${redirects.length}${APPLY_REDIRECTS ? ` (applied: ${appliedCount})` : ""}`,
    `- **Broken / Blocked (404/5xx/403/timeout):** ${broken.length}`,
    `- **FX rates (\`src/data/fx-rates.json\`):** ${fx.updatedAt ?? "N/A"} — ${fx.note}`,
    "",
  ];

  if (redirects.length > 0) {
    lines.push("## Permanent Redirect Candidates (Same Domain)");
    lines.push("");
    lines.push("| Slug | Field | Status | From | To |");
    lines.push("| :--- | :--- | :---: | :--- | :--- |");
    for (const r of redirects) {
      lines.push(`| \`${r.slug}\` | \`${r.field}\` | ${r.status} | ${r.url} | ${r.targetUrl} |`);
    }
    lines.push("");
  }

  if (broken.length > 0) {
    lines.push("## Broken / Blocked URLs");
    lines.push("");
    lines.push("| Slug | Field | Status | URL | Note |");
    lines.push("| :--- | :--- | :---: | :--- | :--- |");
    for (const b of broken) {
      lines.push(`| \`${b.slug}\` | \`${b.field}\` | ${b.status ?? "ERR"} | ${b.url} | ${b.note} |`);
    }
    lines.push("");
  }

  if (redirects.length === 0 && broken.length === 0 && fx.ok) {
    lines.push("All URLs and FX rates passed the health check.");
    lines.push("");
  }

  return lines.join("\n");
}

async function main() {
  const dateStr = new Date().toISOString().replace("T", " ").slice(0, 19);
  const entries = extractEntries();
  console.log(`Checking ${entries.length} university URLs (timeout=${TIMEOUT_MS}ms, concurrency=${CONCURRENCY})...`);

  const results = await runWithConcurrency(entries, checkOne, CONCURRENCY);
  const ok = results.filter((r) => r.category === "ok");
  const redirects = results.filter((r) => r.category === "redirect");
  const broken = results.filter((r) => r.category === "broken");
  const fx = checkFxFreshness();

  let appliedCount = 0;
  if (APPLY_REDIRECTS && redirects.length > 0) {
    appliedCount = applySafeRedirects(redirects);
    console.log(`Applied ${appliedCount} same-domain permanent redirect updates.`);
  }

  const report = buildReportMarkdown({
    dateStr,
    fx,
    ok,
    redirects,
    broken,
    total: entries.length,
    appliedCount,
  });

  fs.writeFileSync(REPORT_PATH, report, "utf8");
  console.log(`Saved report to ${REPORT_PATH}`);
  console.log(`Summary: ok=${ok.length}, redirects=${redirects.length}, broken=${broken.length}, fxOk=${fx.ok}`);

  writeGithubOutput({
    has_redirects: redirects.length > 0 ? "true" : "false",
    has_broken: broken.length > 0 ? "true" : "false",
    fx_stale: fx.ok ? "false" : "true",
    needs_issue: broken.length > 0 || !fx.ok ? "true" : "false",
    applied_redirects: String(appliedCount),
  });
}

main().catch((err) => {
  console.error("Health check crashed:", err);
  process.exit(1);
});
