import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { getSiteUrl } from "@/lib/site";

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "대학 순위 비교 | univ-ranking",
    template: "%s | univ-ranking",
  },
  description: "국내 주요 50개 대학 인풋·아웃풋 순위 비교.",
  openGraph: {
    type: "website",
    locale: "ko_KR",
    url: siteUrl,
    siteName: "univ-ranking",
    title: "대학 순위 비교 | univ-ranking",
    description: "국내 주요 50개 대학 인풋·아웃풋 순위 비교.",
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
