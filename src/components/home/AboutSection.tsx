"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { images } from "@/data/images";
import { CheckBadge } from "@/components/ui/CheckBadge";
import { DotsPattern } from "@/components/ui/DotsPattern";
import { TiltCard } from "@/components/ui/TiltCard";
import { AnimateIn } from "@/components/ui/AnimateIn";
import { Container } from "@/components/ui/Container";

export function AboutSection() {
  return (
    <section className="w-full py-16 md:py-24 lg:py-28">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16 xl:gap-24">
          <div className="relative order-2 lg:order-1">
            <DotsPattern className="absolute -right-4 top-0 z-0 opacity-50" />
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative z-10"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl shadow-xl lg:rounded-3xl">
                <Image
                  src={images.heroTeam}
                  alt="Team collaboration"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, type: "spring" }}
              className="absolute left-4 top-8 z-20"
            >
              <CheckBadge color="#44D6B2" />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="absolute -bottom-4 right-8 z-20 w-48"
            >
              <TiltCard color="bg-techup-mint-light">
                <p className="text-xs font-bold uppercase tracking-widest text-techup-text">
                  Our Team
                </p>
                <p className="mt-1 font-heading text-base font-bold text-black">
                  1-Click Installation
                </p>
              </TiltCard>
            </motion.div>
          </div>

          <AnimateIn className="order-1 lg:order-2">
            <p className="mb-3 text-sm font-bold uppercase tracking-widest text-techup-accent">
              About Us
            </p>
            <h2 className="font-heading text-[clamp(1.75rem,4vw,2.5rem)] font-bold capitalize leading-tight text-black">
              Great digital agency since - 1980.
            </h2>
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-techup-text">
              <p>
                There are many variations of passages of Lorem Ipsum available, but the majority
                have suffered alteration in some form, by injected humour.
              </p>
              <p>
                If you are going to use a passage of Lorem Ipsum, you need to be sure there
                isn&apos;t anything embarrassing hidden.
              </p>
            </div>

            <div className="mt-8 flex flex-col gap-6 sm:flex-row sm:items-center">
              <div className="flex items-center gap-4">
                <Image
                  src={images.ceo}
                  alt="Mary Pope"
                  width={64}
                  height={64}
                  className="h-16 w-16 rounded-full object-cover"
                />
                <div>
                  <p className="font-heading font-bold text-black">Mary Pope</p>
                  <p className="text-sm text-techup-text">CEO & Founder TechUp</p>
                </div>
              </div>
              <svg viewBox="0 0 220 84" className="h-12 w-32 text-techup-accent" aria-hidden>
                <path
                  d="M10,60 Q40,20 80,50 T150,40 T210,55"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                />
              </svg>
            </div>
          </AnimateIn>
        </div>
      </Container>
    </section>
  );
}
