"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { images } from "@/data/images";
import { Button } from "@/components/ui/Button";
import { AnimateIn } from "@/components/ui/AnimateIn";
import { Container } from "@/components/ui/Container";

export function HeroV2Section() {
  return (
    <section className="relative w-full overflow-hidden bg-black text-white">
      <div className="absolute inset-0 bg-gradient-to-br from-black via-black to-techup-accent/20" />
      <div className="absolute right-0 top-0 h-96 w-96 rounded-full bg-techup-accent/10 blur-3xl" />

      <div className="relative grid w-full lg:min-h-[90vh] lg:grid-cols-2">
        <Container className="flex flex-col justify-center py-16 md:py-24 lg:py-28">
          <AnimateIn>
            <p className="mb-4 text-sm font-bold uppercase tracking-widest text-techup-accent">
              Digital Agency
            </p>
            <h1 className="font-heading text-[clamp(2rem,5vw,3.75rem)] font-bold capitalize leading-[1.1]">
              Fast. Effective. Solutions with TechUp
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-gray-400 sm:text-lg">
              Lorem Ipsum available, but the majority have suffered alteration in some form, by
              injected humour, or randomised words which don&apos;t look even slightly believable.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button href="/it-services" showArrow>
                Explore more
              </Button>
              <Button
                href="/contact"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-black"
              >
                Start Now
              </Button>
            </div>
          </AnimateIn>
        </Container>

        <div className="relative min-h-[380px] w-full sm:min-h-[480px] lg:min-h-full">
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="relative h-full min-h-[inherit] w-full"
          >
            <Image
              src={images.heroWoman}
              alt="Tech professional"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-center"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent lg:bg-gradient-to-l lg:from-black/70 lg:via-black/20 lg:to-transparent" />
          </motion.div>
          <div className="absolute bottom-6 left-4 z-10 rounded-2xl bg-techup-accent p-5 sm:left-8 md:bottom-8">
            <p className="font-heading text-2xl font-bold text-black">24/7</p>
            <p className="text-xs font-bold uppercase text-black/70">Support</p>
          </div>
        </div>
      </div>
    </section>
  );
}
