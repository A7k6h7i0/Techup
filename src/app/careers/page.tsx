import Image from "next/image";
import { careers } from "@/data/blog";
import { images } from "@/data/images";
import { PageHero } from "@/components/sections/PageHero";
import { CtaSection } from "@/components/sections/CtaSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { AnimateIn } from "@/components/ui/AnimateIn";
import { Container } from "@/components/ui/Container";

export default function CareersPage() {
  return (
    <>
      <PageHero title="Careers" subtitle="Join our team and help shape the future of digital technology." />

      <section className="w-full py-16 md:py-24 lg:py-28">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <AnimateIn>
              <SectionHeading
                eyebrow="Work With Us"
                title="Build your career at TechUp"
                subtitle="We are always looking for talented individuals who are passionate about technology and innovation."
              />
              <Button href="/contact" showArrow>
                Apply Now
              </Button>
            </AnimateIn>
            <AnimateIn direction="right" delay={0.2}>
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl shadow-xl lg:rounded-3xl">
                <Image
                  src={images.careersTeam}
                  alt="Careers at TechUp"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </AnimateIn>
          </div>
        </Container>
      </section>

      <section className="w-full bg-techup-mint-bg py-16 md:py-24 lg:py-28">
        <Container>
          <SectionHeading eyebrow="Open Positions" title="Current openings" align="center" />
          <div className="space-y-4">
            {careers.map((job) => (
              <div
                key={job.title}
                className="flex flex-col gap-4 rounded-2xl bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:p-6"
              >
                <div>
                  <h5 className="font-heading text-lg font-bold text-black">{job.title}</h5>
                  <p className="mt-1 text-sm text-techup-text">
                    {job.department} · {job.location} · {job.type}
                  </p>
                </div>
                <Button href="/contact">Apply</Button>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <CtaSection />
    </>
  );
}
