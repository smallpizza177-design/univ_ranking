import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { getSiteUrl } from "@/lib/site";

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "univ-ranking | 한국 주요 대학 30개교 인풋 vs 아웃풋 순위",
    template: "%s | univ-ranking",
  },
  description:
    "한국 주요 30개 대학의 인풋과 아웃풋을 그룹군(S·A·B·C)별 산점도 그래프로 한눈에 보고, 원하는 대학 2개를 클릭해 간편 비교하세요.",
  openGraph: {
    type: "website",
    locale: "ko_KR",
    url: siteUrl,
    siteName: "univ-ranking",
    title: "univ-ranking | 한국 주요 대학 30개교 인풋 vs 아웃풋 순위",
    description:
      "기준선 기반 인풋-아웃풋 산점도와 그룹군(Grade) 색상 시각화, 그래프 2클릭 간편 비교.",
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
