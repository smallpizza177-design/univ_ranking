"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import type { StudyLang } from "@/data/study-korea-i18n";

const SUPPORTED_PREFIXES: StudyLang[] = ["vi", "zh", "uz", "mn", "ne", "ja"];

export function RootLanguageRedirect() {
  const router = useRouter();

  useEffect(() => {
    const raw = (navigator.language || "").toLowerCase();
    const matched = SUPPORTED_PREFIXES.find((code) => raw.startsWith(code));
    router.replace(matched ? `/${matched}` : "/en");
  }, [router]);

  return null;
}
