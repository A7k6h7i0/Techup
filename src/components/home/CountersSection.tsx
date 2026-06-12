"use client";

import { counters } from "@/data/site";
import { Container } from "@/components/ui/Container";
import { Counter } from "@/components/ui/Counter";

export function CountersSection() {
  return (
    <section className="w-full border-y border-gray-100 bg-white py-12 md:py-16 lg:py-20">
      <Container>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
          {counters.map((counter) => (
            <Counter
              key={counter.label}
              value={counter.value}
              prefix={counter.prefix}
              suffix={counter.suffix}
              subtitle={counter.subtitle}
              label={counter.label}
              decimals={counter.suffix.includes("M") ? 1 : 0}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
