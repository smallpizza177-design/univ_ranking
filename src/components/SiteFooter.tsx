import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="mt-14 border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
          <p className="text-xs text-slate-500">
            50개 대학 지표는 참고용 정적 샘플 데이터입니다.
          </p>
          <div className="flex items-center gap-4 text-xs text-slate-500">
            <Link href="/" className="hover:text-slate-900">
              홈
            </Link>
            <Link href="/sitemap.xml" className="hover:text-slate-900">
              sitemap.xml
            </Link>
            <Link href="/robots.txt" className="hover:text-slate-900">
              robots.txt
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
