import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { getSiteUrl } from "@/lib/site";

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Studying in Korea — 50 Universities",
    template: "%s",
  },
  description:
    "50 Korean universities — tuition estimates, cost calculator, intake windows, and official links.",
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "Studying in Korea",
    title: "Studying in Korea — 50 Universities",
    description:
      "50 Korean universities — tuition estimates, cost calculator, intake windows, and official links.",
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
    <html lang="en">
      <body className="flex min-h-screen flex-col antialiased">
        <SiteHeader />
        <main className="mx-auto w-full max-w-[1200px] flex-1 px-5 py-8 sm:px-8">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
