import { MainDashboard } from "@/components/MainDashboard";
import { UNIVERSITIES, getAllAverages } from "@/lib/universities";

export default function HomePage() {
  const averages = getAllAverages();
  return <MainDashboard universities={UNIVERSITIES} averages={averages} />;
}
