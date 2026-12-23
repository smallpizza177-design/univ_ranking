import Link from "next/link";
import { BarChart3 } from "lucide-react";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:h-16 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-2.5 text-slate-900 transition-opacity hover:opacity-90"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-900 text-white shadow-sm sm:h-9 sm:w-9">
            <BarChart3 className="h-4 w-4 sm:h-4.5 sm:w-4.5" />
          </span>
          <div className="leading-tight">
            <span className="block text-[15px] font-bold tracking-tight">
              univ-ranking
            </span>
            <span className="hidden text-[11px] font-medium text-slate-500 sm:block">
              인풋 vs 아웃풋 대학 순위
            </span>
          </div>
        </Link>

        <nav className="flex items-center gap-2" aria-label="주요 메뉴">
          <Link
            href="/"
            className="rounded-lg px-3 py-1.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-900"
          >
            인풋·아웃풋 순위
          </Link>
        </nav>
      </div>
    </header>
  );
}
