import { AllTimeBestPicks } from "../components/AllTimeBestPicks/AllTimeBestPicks";
import { GenreSection } from "../components/GenreSection/GenreSection";
import { Header } from "../components/Header";
import { HeroSection } from "../components/HeroSection/HeroSection";
import { WeekTopPicks } from "../components/WeekTopPicks/WeekTopPicks";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <GenreSection />
      <WeekTopPicks />
      <AllTimeBestPicks />
    </>
  )
}
