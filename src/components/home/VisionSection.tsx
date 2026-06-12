"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { images } from "@/data/images";
import { Button } from "@/components/ui/Button";
import { AnimateIn } from "@/components/ui/AnimateIn";
import { Container } from "@/components/ui/Container";

export function VisionSection() {
  return (
    <section className="w-full bg-techup-mint-bg py-16 md:py-24 lg:py-28">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <AnimateIn>
            <p className="mb-3 text-sm font-bold uppercase tracking-widest text-techup-accent">
              Our Vision
            </p>
            <h2 className="font-heading text-3xl font-bold capitalize leading-tight text-black md:text-4xl">
              Next level quality in IT solutions
            </h2>
            <h5 className="mt-4 font-heading text-xl font-semibold text-black">
              Creative & Professional digital agency!
            </h5>
            <p className="mt-4 text-lg leading-relaxed text-techup-text">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec
              ullamcorper mattis, pulvinar dapibus leo. There are many variations of passages.
            </p>
            <div className="mt-8">
              <Button href="/about-us" showArrow>
                More Details
              </Button>
            </div>
          </AnimateIn>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl shadow-xl lg:rounded-3xl">
              <Image
                src={images.aboutVision}
                alt="IT solutions dashboard"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 rounded-2xl bg-techup-accent p-6 shadow-lg">
              <p className="font-heading text-3xl font-bold text-black">1980</p>
              <p className="text-xs font-bold uppercase text-black/70">Since</p>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
