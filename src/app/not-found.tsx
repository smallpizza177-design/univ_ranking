import Link from "next/link";

export default function NotFound() {
  return (
    <div className="py-24">
      <p className="text-xs font-medium text-[#5C5D57]">404</p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#181816]">
        Page not found
      </h1>
      <Link
        href="/"
        className="mt-6 inline-flex items-center gap-1 border-b border-[#1F3A5F] pb-0.5 text-sm font-medium text-[#1F3A5F] hover:opacity-75"
      >
        Studying in Korea ↗
      </Link>
    </div>
  );
}
