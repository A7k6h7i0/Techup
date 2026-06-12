import { CountersSection } from "@/components/home/CountersSection";
import { VisionSection } from "@/components/home/VisionSection";
import { BlogGrid } from "@/components/sections/BlogGrid";
import { CtaSection } from "@/components/sections/CtaSection";
import { PricingSection } from "@/components/sections/PricingSection";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { HeroV2Section } from "@/components/home/HeroV2Section";

export default function HomeV2Page() {
  return (
    <>
      <HeroV2Section />
      <CountersSection />
      <ServicesGrid />
      <VisionSection />
      <PricingSection />
      <BlogGrid limit={3} />
      <CtaSection />
    </>
  );
}
