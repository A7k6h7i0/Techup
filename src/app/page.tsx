import { AboutSection } from "@/components/home/AboutSection";
import { FeaturesSection } from "@/components/home/FeaturesSection";
import { HeroSection } from "@/components/home/HeroSection";
import { SkillsSection } from "@/components/home/SkillsSection";
import { VisionSection } from "@/components/home/VisionSection";
import { BlogGrid } from "@/components/sections/BlogGrid";
import { CtaSection } from "@/components/sections/CtaSection";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";

export default function HomeV1Page() {
  return (
    <>
      <HeroSection />
      <FeaturesSection />
      <AboutSection />
      <VisionSection />
      <SkillsSection />
      <ServicesGrid />
      <TestimonialsSection />
      <BlogGrid limit={3} />
      <CtaSection />
    </>
  );
}
