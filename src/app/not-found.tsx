import Link from "next/link";

export default function NotFound() {
  return (
    <div className="panel mx-auto my-16 max-w-md p-8 text-center">
      <p className="text-sm font-semibold text-blue-600">404</p>
      <h1 className="mt-2 text-2xl font-bold text-slate-900">
        페이지를 찾을 수 없습니다
      </h1>
      <p className="mt-2 text-sm text-slate-500">
        요청하신 대학 정보 또는 비교 조합이 존재하지 않습니다.
      </p>
      <Link
        href="/"
        className="mt-6 inline-flex items-center justify-center rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800"
      >
        메인 대시보드로 이동
      </Link>
    </div>
  );
}
