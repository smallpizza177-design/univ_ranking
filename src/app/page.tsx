import { INTERNATIONAL_UNIVERSITIES } from "@/data/international-universities";
import { StudyKoreaEditorial } from "@/components/StudyKoreaEditorial";

export default function HomePage() {
  return (
    <StudyKoreaEditorial
      universities={INTERNATIONAL_UNIVERSITIES}
      lang="en"
    />
  );
}
