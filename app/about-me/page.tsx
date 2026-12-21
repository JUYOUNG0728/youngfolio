import SubHeader from "@/components/Common/SubHeader";

import IntroduceSection from "@/components/About/IntroduceSection";
import MarqueeTextSection from "@/components/About/MarqueeTextSection";
import ProductPhilosophySection from "@/components/About/ProductPhilosophySection";
import AboutCapabilitiesSection from "@/components/About/AboutCapabilitiesSection";
import HobbySection from "@/components/About/HobbySection";
import GrowthJourneySection from "@/components/About/GrowthJourneySection";

export default function AboutPage() {
  return (
    <div className="w-full overflow-x-hidden bg-background text-foreground">
      <div className="px-[16px] md:px-[30px] lg:px-[140px]">
        <SubHeader page="About me" />
      </div>
      <IntroduceSection />
      <MarqueeTextSection />
      <ProductPhilosophySection />
      <AboutCapabilitiesSection />
      <HobbySection />
      <GrowthJourneySection />
    </div>
  );
}
