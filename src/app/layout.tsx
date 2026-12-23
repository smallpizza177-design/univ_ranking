import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { getSiteUrl } from "@/lib/site";

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "univ-ranking | 한국 주요 대학 30개교 랭킹 & 비교 대시보드",
    template: "%s | univ-ranking",
  },
  description:
    "한국 주요 30개 대학의 취업률, 등록금, 1인당 교육비, 전임교원 확보율, 연구실적, 국제화 지수를 산점도와 1:1 비교표로 한눈에 분석하는 대시보드.",
  openGraph: {
    type: "website",
    locale: "ko_KR",
    url: siteUrl,
    siteName: "univ-ranking",
    title: "univ-ranking | 한국 주요 대학 30개교 랭킹 & 비교 대시보드",
    description:
      "산점도(X/Y축 선택), 필터·정렬 테이블, 대학별 평균 대비 차트 및 1:1 비교 리포트.",
  },
  verification: {
    google: "3jE5jwQEqqzQGsrusQXHGYL60blR6IKqaQChRGixWfE",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className="flex min-h-screen flex-col antialiased">
        <SiteHeader />
        <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
