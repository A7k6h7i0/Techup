"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export function CtaSection() {
  return (
    <section className="relative w-full overflow-hidden bg-techup-mint-bg py-16 md:py-24 lg:py-28">
      <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-techup-accent/20 blur-3xl" />
      <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-techup-purple/30 blur-3xl" />

      <Container className="relative text-center">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-3 text-sm font-bold uppercase tracking-widest text-techup-accent"
        >
          Start you free trial.
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="font-heading text-[clamp(1.75rem,4vw,3rem)] font-bold capitalize leading-tight text-black"
        >
          Are you ready? Claim your free account now.
        </motion.h2>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="mt-8"
        >
          <Button href="/contact">Sign up</Button>
        </motion.div>
      </Container>
    </section>
  );
}
