"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { images } from "@/data/images";
import { Button } from "@/components/ui/Button";
import { CheckBadge } from "@/components/ui/CheckBadge";
import { DotsPattern } from "@/components/ui/DotsPattern";
import { TiltCard } from "@/components/ui/TiltCard";
import { AnimateIn } from "@/components/ui/AnimateIn";
import { Container } from "@/components/ui/Container";

export function HeroSection() {
  return (
    <section className="relative w-full overflow-hidden bg-techup-mint-bg">
      <div className="grid w-full lg:min-h-[88vh] lg:grid-cols-2">
        <Container className="flex flex-col justify-center py-12 md:py-16 lg:py-20">
          <AnimateIn>
            <p className="mb-4 text-sm font-bold uppercase tracking-widest text-techup-accent">
              Digital Agency
            </p>
            <h1 className="font-heading text-[clamp(2rem,5vw,3.75rem)] font-bold capitalize leading-[1.1] tracking-tight text-black">
              Fast & Effective Solutions with TechUp
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-techup-text sm:text-lg">
              Lorem Ipsum available, but the majority have suffered alteration in some form, by
              injected humour, or randomised words which don&apos;t look even slightly believable.
            </p>
            <div className="mt-8">
              <Button href="/it-services" showArrow>
                Explore more
              </Button>
            </div>
          </AnimateIn>
        </Container>

        <div className="relative min-h-[420px] w-full sm:min-h-[500px] lg:min-h-full">
          <DotsPattern className="absolute left-4 top-8 z-10 opacity-60 sm:left-8" />

          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative h-full min-h-[inherit] w-full"
          >
            <Image
              src={images.heroWoman}
              alt="Professional woman with tablet"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-center lg:object-top"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-techup-mint-bg/30 via-transparent to-transparent lg:bg-gradient-to-l lg:from-techup-mint-bg/40 lg:via-transparent lg:to-transparent" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6 }}
            className="absolute left-4 top-8 z-20 hidden sm:block md:left-8"
          >
            <CheckBadge color="#FF009D" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="absolute right-4 top-16 z-20 w-40 sm:w-44 md:right-8 md:w-52"
          >
            <TiltCard color="bg-techup-yellow-light">
              <p className="text-xs font-bold uppercase tracking-widest text-techup-text">
                How To Install
              </p>
              <p className="mt-1 font-heading text-sm font-bold text-black md:text-base">
                1-Click Installation
              </p>
            </TiltCard>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
            className="absolute bottom-8 left-4 z-20 w-40 sm:left-8 sm:w-44 md:w-52"
          >
            <TiltCard color="bg-techup-purple-light">
              <p className="text-xs font-bold uppercase tracking-widest text-techup-text">
                Main Features
              </p>
              <p className="mt-1 font-heading text-sm font-bold text-black md:text-base">
                24/7 Hours Open
              </p>
            </TiltCard>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.2, type: "spring" }}
            className="absolute bottom-20 right-4 z-20 hidden md:block"
          >
            <CheckBadge color="#45DC9B" />
          </motion.div>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 z-10">
        <svg viewBox="0 0 1440 80" className="w-full text-white" preserveAspectRatio="none">
          <path fill="currentColor" d="M0,40 C360,80 720,0 1440,40 L1440,80 L0,80 Z" />
        </svg>
      </div>
    </section>
  );
}
