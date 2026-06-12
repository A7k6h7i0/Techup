"use client";

import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";
import { services } from "@/data/site";
import { images } from "@/data/images";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { AnimateIn } from "@/components/ui/AnimateIn";
import { Container } from "@/components/ui/Container";

type ServicesGridProps = {
  showSidebar?: boolean;
  limit?: number;
};

export function ServicesGrid({ showSidebar = true, limit }: ServicesGridProps) {
  const items = limit ? services.slice(0, limit) : services;

  return (
    <section className="w-full py-16 md:py-24 lg:py-28">
      <Container>
        <div className="grid gap-10 xl:grid-cols-12 xl:gap-12">
          {showSidebar && (
            <AnimateIn className="xl:col-span-4">
              <SectionHeading
                eyebrow="Services"
                title="Our Services Include"
                subtitle="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo."
              />
              <Button href="/it-services">All services</Button>
            </AnimateIn>
          )}

          <div className={showSidebar ? "xl:col-span-8" : "xl:col-span-12"}>
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-2 2xl:grid-cols-4">
              {items.map((service, index) => (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -6 }}
                  className="overflow-hidden rounded-2xl bg-white shadow-sm"
                >
                  <div className={`relative aspect-[4/3] ${service.color}`}>
                    <Image
                      src={images[service.imageKey]}
                      alt={service.title}
                      fill
                      className="object-cover mix-blend-multiply opacity-90"
                    />
                  </div>
                  <div className="p-6">
                    <h5 className="font-heading text-lg font-bold text-black">
                      <a href="#" className="hover:text-techup-accent">
                        {service.title}
                      </a>
                    </h5>
                    <p className="mt-2 text-sm leading-relaxed text-techup-text">
                      {service.description}
                    </p>
                    <a
                      href="#"
                      className="mt-4 inline-flex items-center gap-1 text-sm font-bold uppercase text-techup-accent"
                    >
                      More Details <ArrowRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
