"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";

type PageHeroProps = {
  title: string;
  subtitle?: string;
};

export function PageHero({ title, subtitle }: PageHeroProps) {
  return (
    <section className="w-full bg-techup-mint-bg py-12 md:py-20 lg:py-24">
      <Container className="text-center">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-heading text-[clamp(2rem,5vw,3.75rem)] font-bold capitalize text-black"
        >
          {title}
        </motion.h1>
        {subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mx-auto mt-4 max-w-3xl text-base text-techup-text sm:text-lg"
          >
            {subtitle}
          </motion.p>
        )}
      </Container>
    </section>
  );
}
