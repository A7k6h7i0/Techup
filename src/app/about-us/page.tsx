import Image from "next/image";
import { images } from "@/data/images";
import { teamMembers } from "@/data/blog";
import { PageHero } from "@/components/sections/PageHero";
import { CtaSection } from "@/components/sections/CtaSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { AnimateIn } from "@/components/ui/AnimateIn";
import { Container } from "@/components/ui/Container";

export default function AboutUsPage() {
  return (
    <>
      <PageHero title="About Us" />

      <section className="w-full py-16 md:py-24 lg:py-28">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <AnimateIn>
              <SectionHeading
                eyebrow="Our Vision"
                title="We excel in delivering optimal solutions."
              />
              <div className="space-y-6">
                {[
                  {
                    title: "Creative Solutions",
                    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis.",
                  },
                  {
                    title: "Professional Team",
                    text: "There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration.",
                  },
                  {
                    title: "24/7 Support",
                    text: "If you are going to use a passage of Lorem Ipsum, you need to be sure there isn't anything embarrassing hidden.",
                  },
                ].map((item) => (
                  <div key={item.title} className="flex gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-techup-mint-light">
                      <span className="font-heading font-bold text-techup-accent">✓</span>
                    </div>
                    <div>
                      <h5 className="font-heading font-bold text-black">{item.title}</h5>
                      <p className="mt-1 text-sm leading-relaxed text-techup-text">{item.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </AnimateIn>

            <AnimateIn direction="right" delay={0.2}>
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl shadow-xl lg:rounded-3xl">
                <Image
                  src={images.aboutOffice}
                  alt="About TechUp office"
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
          <SectionHeading eyebrow="Our Team" title="Meet our experts" align="center" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 xl:gap-8">
            {teamMembers.map((member) => (
              <div key={member.name} className="text-center">
                <div className="relative mx-auto aspect-square w-full max-w-xs overflow-hidden rounded-2xl">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    sizes="(max-width: 640px) 100vw, 25vw"
                    className="object-cover"
                  />
                </div>
                <h5 className="mt-4 font-heading font-bold text-black">{member.name}</h5>
                <p className="text-sm text-techup-text">{member.role}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="w-full py-16 md:py-24 lg:py-28">
        <Container className="text-center">
          <h2 className="font-heading text-3xl font-bold text-black md:text-4xl">
            Great digital agency since - 1980.
          </h2>
          <p className="mt-4 text-lg text-techup-text">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec
            ullamcorper mattis, pulvinar dapibus leo.
          </p>
          <div className="mt-8">
            <Button href="/contact" showArrow>
              Contact Us
            </Button>
          </div>
        </Container>
      </section>

      <CtaSection />
    </>
  );
}
