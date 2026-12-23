export function getSiteUrl(): string {
  const raw =
    process.env.SITE_URL ||
    process.env.NEXT_PUBLIC_SITE_URL ||
    "https://univ-ranking.example.com";
  return raw.replace(/\/+$/, "");
}
