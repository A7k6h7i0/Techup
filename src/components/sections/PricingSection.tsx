"use client";

import { Check } from "lucide-react";
import { motion } from "framer-motion";
import { pricingPlans } from "@/data/pricing";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/utils";

type PricingSectionProps = {
  showHeading?: boolean;
  className?: string;
};

export function PricingSection({ showHeading = true, className }: PricingSectionProps) {
  return (
    <section className={cn("w-full py-16 md:py-24 lg:py-28", className)}>
      <Container>
        {showHeading && (
          <SectionHeading eyebrow="Pricing" title="Choose your plan" align="center" />
        )}

        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3 xl:gap-8">
          {pricingPlans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className={cn(
                "relative rounded-2xl border border-gray-100 bg-white p-8 shadow-sm",
                plan.popular && "border-techup-accent shadow-lg shadow-techup-accent/10",
              )}
            >
              {plan.popular && (
                <div className="absolute -top-3 right-6 rounded-full bg-techup-accent px-4 py-1 text-xs font-bold uppercase text-black">
                  Popular
                </div>
              )}

              <h3 className="font-heading text-xl font-bold text-black">{plan.name}</h3>
              <p className="mt-1 text-sm text-techup-text">{plan.subtitle}</p>

              <div className="mt-6 flex items-end gap-1">
                <span className="text-2xl font-bold text-black">$</span>
                <span className="font-heading text-5xl font-bold text-black">{plan.price}</span>
                {plan.cents && (
                  <span className="mb-2 text-2xl font-bold text-black">.{plan.cents}</span>
                )}
                <span className="mb-2 text-sm text-techup-text">{plan.period}</span>
              </div>

              <ul className="mt-8 space-y-4">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm text-techup-text">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-techup-accent" />
                    {feature}
                  </li>
                ))}
              </ul>

              <div className="mt-8">
                <Button href="/contact" className="w-full justify-center">
                  Get Started
                </Button>
              </div>
            </motion.div>
          ))}
        </div>

        {showHeading && (
          <p className="mt-12 text-center font-heading text-xl font-semibold text-black">
            30-Day Money-Back Guarantee
          </p>
        )}
      </Container>
    </section>
  );
}
