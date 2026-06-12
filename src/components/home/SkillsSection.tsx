"use client";

import Image from "next/image";
import { images } from "@/data/images";
import { skills } from "@/data/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { AnimateIn } from "@/components/ui/AnimateIn";
import { Container } from "@/components/ui/Container";

export function SkillsSection() {
  return (
    <section className="w-full py-16 md:py-24 lg:py-28">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <AnimateIn>
            <SectionHeading
              eyebrow="Our Skills"
              title="Meet our main skills"
              subtitle="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo."
            />
            {skills.map((skill) => (
              <ProgressBar key={skill.label} label={skill.label} value={skill.value} />
            ))}
          </AnimateIn>

          <AnimateIn direction="right" delay={0.2}>
            <div className="relative">
              <div className="relative mx-auto aspect-[5/6] w-full max-w-lg overflow-hidden rounded-2xl shadow-xl lg:rounded-3xl">
                <Image
                  src={images.skillsPerson}
                  alt="Skills expert"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
              <div className="absolute -right-4 top-8 rounded-2xl bg-techup-yellow-light p-6 shadow-lg">
                <p className="text-xs font-bold uppercase tracking-widest text-techup-text">
                  Write to us
                </p>
                <p className="mt-1 font-heading text-lg font-bold text-black">What can we do?</p>
              </div>
            </div>
          </AnimateIn>
        </div>
      </Container>
    </section>
  );
}
