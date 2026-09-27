import HeroSection from "@/components/home/HeroSection";
import IntroSection from "@/components/home/IntroSection";
import ServicesOverview from "@/components/home/ServicesOverview";
import WhyUsSection from "@/components/home/WhyUsSection";

export default function Home() {
  return (
    <main>
      <HeroSection />
      <IntroSection />
      <ServicesOverview />
      <WhyUsSection />
    </main>
  );
}
