import { PageHero } from "@/components/sections/PageHero";
import { PricingSection } from "@/components/sections/PricingSection";
import { CtaSection } from "@/components/sections/CtaSection";

export default function PricingPage() {
  return (
    <>
      <PageHero title="Pricing" />
      <PricingSection showHeading={false} />
      <CtaSection />
    </>
  );
}
