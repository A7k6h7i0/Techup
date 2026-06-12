"use client";

import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";

type CounterProps = {
  value: number;
  suffix?: string;
  prefix?: string;
  subtitle: string;
  label: string;
  decimals?: number;
};

export function Counter({
  value,
  suffix = "",
  prefix = "",
  subtitle,
  label,
  decimals = 0,
}: CounterProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    const duration = 2000;
    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(value * eased);
      if (progress < 1) requestAnimationFrame(tick);
    };

    requestAnimationFrame(tick);
  }, [isInView, value]);

  const formatted =
    decimals > 0 ? display.toFixed(decimals) : Math.round(display).toLocaleString();

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="text-center"
    >
      <p className="mb-2 text-xs font-bold uppercase tracking-widest text-techup-text">
        {subtitle}
      </p>
      <div className="font-heading text-4xl font-bold text-black md:text-5xl">
        {prefix}
        {formatted}
        {suffix}
      </div>
      <p className="mt-2 text-xs font-bold uppercase tracking-widest text-techup-accent">
        {label}
      </p>
    </motion.div>
  );
}
