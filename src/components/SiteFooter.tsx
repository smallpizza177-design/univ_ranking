import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="mt-14 border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-7 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-semibold text-slate-900">univ-ranking</p>
            <p className="mt-1 text-xs text-slate-500">
              표시된 30개교 인풋·아웃풋 및 그룹군 정보는 참고용 정적 샘플 데이터이며, 실제 최신 공시 수치와 다를 수 있습니다.
            </p>
          </div>
          <div className="flex items-center gap-4 text-xs text-slate-500">
            <Link href="/" className="hover:text-slate-900">
              인풋·아웃풋 순위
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
