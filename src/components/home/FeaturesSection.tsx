"use client";

import { ArrowRight, Battery, Eye, Percent } from "lucide-react";
import { motion } from "framer-motion";
import { features } from "@/data/site";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const iconMap = {
  percent: Percent,
  battery: Battery,
  eye: Eye,
};

export function FeaturesSection() {
  return (
    <section className="w-full py-16 md:py-24 lg:py-28">
      <Container>
        <SectionHeading
          eyebrow="Features"
          title="Digital Agency Providing Business Services"
          align="center"
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {features.map((feature, index) => {
            const Icon = iconMap[feature.icon as keyof typeof iconMap];
            return (
              <motion.div
                key={feature.label}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -8 }}
                className="rounded-2xl bg-white p-8 text-center shadow-sm"
              >
                <div
                  className={`mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full ${feature.color}`}
                >
                  <Icon className="h-7 w-7 text-black" />
                </div>
                <p className="text-sm font-bold uppercase tracking-widest text-techup-accent">
                  {feature.label}
                </p>
                <h5 className="mt-3 font-heading text-lg font-bold text-black">
                  {feature.title.split("<br>").map((line, i, arr) => (
                    <span key={line}>
                      {line}
                      {i < arr.length - 1 && <br />}
                    </span>
                  ))}
                </h5>
                <a
                  href="#"
                  className="mt-6 inline-flex items-center gap-1 text-sm font-bold uppercase text-techup-accent"
                >
                  Show More <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
