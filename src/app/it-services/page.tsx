import { PageHero } from "@/components/sections/PageHero";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { CtaSection } from "@/components/sections/CtaSection";

export default function ItServicesPage() {
  return (
    <>
      <PageHero
        title="IT Services"
        subtitle="Preparing for your success, we provide truly prominent IT solutions."
      />
      <ServicesGrid showSidebar={false} />
      <CtaSection />
    </>
  );
}
