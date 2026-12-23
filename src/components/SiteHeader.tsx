import Link from "next/link";
import { BarChart3, ArrowLeftRight } from "lucide-react";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="group flex items-center gap-2.5 text-slate-900 transition-opacity hover:opacity-90"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-900 text-white shadow-sm">
            <BarChart3 className="h-4.5 w-4.5" />
          </span>
          <div className="leading-tight">
            <span className="block text-[15px] font-bold tracking-tight">
              univ-ranking
            </span>
            <span className="block text-[11px] font-medium text-slate-500">
              한국 주요 30개교 지표 &amp; 비교
            </span>
          </div>
        </Link>

        <nav className="flex items-center gap-1 sm:gap-2" aria-label="주요 메뉴">
          <Link
            href="/"
            className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-900"
          >
            전체 랭킹
          </Link>
          <Link
            href="/#popular-compare"
            className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-900"
          >
            인기 비교
          </Link>
          <Link
            href="/compare/snu-vs-yonsei"
            className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-2 text-sm font-medium text-white transition-colors hover:bg-slate-800"
          >
            <ArrowLeftRight className="h-3.5 w-3.5" />
            <span>1:1 비교</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
