import { INTERNATIONAL_UNIVERSITIES } from "@/data/international-universities";
import { StudyKoreaEditorial } from "@/components/StudyKoreaEditorial";
import { RootLanguageRedirect } from "@/components/RootLanguageRedirect";

export default function HomePage() {
  return (
    <>
      <RootLanguageRedirect />
      <StudyKoreaEditorial
        universities={INTERNATIONAL_UNIVERSITIES}
        lang="en"
      />
    </>
  );
}
