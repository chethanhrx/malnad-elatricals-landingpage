import HeroSection from "@/components/home/HeroSection";
import DisciplinesSection from "@/components/home/DisciplinesSection";
import TaglineRevealSection from "@/components/home/TaglineRevealSection";
import EngineeringStandardsBand from "@/components/home/EngineeringStandardsBand";
import FeaturedWorkSection from "@/components/home/FeaturedWorkSection";

export default function Home() {
  return (
    <main>
      <HeroSection />
      <DisciplinesSection />
      <TaglineRevealSection />
      <EngineeringStandardsBand />
      <FeaturedWorkSection />
    </main>
  );
}
