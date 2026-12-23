import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="mt-20 border-t border-[#1F2421]/8 bg-[#FAF8F3]">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <p className="text-xs text-[#757975]">
            50개 대학 지표 · 참고용 정적 샘플 데이터
          </p>
          <div className="flex items-center gap-5 text-xs font-medium text-[#757975]">
            <Link href="/" className="transition-colors hover:text-[#1F2421]">
              KR
            </Link>
            <Link href="/en" className="transition-colors hover:text-[#1F2421]">
              EN
            </Link>
            <Link href="/vi" className="transition-colors hover:text-[#1F2421]">
              VI
            </Link>
            <Link href="/zh" className="transition-colors hover:text-[#1F2421]">
              ZH
            </Link>
            <Link href="/sitemap.xml" className="transition-colors hover:text-[#1F2421]">
              sitemap.xml
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
