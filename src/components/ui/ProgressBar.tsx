"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

type ProgressBarProps = {
  label: string;
  value: number;
};

export function ProgressBar({ label, value }: ProgressBarProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });

  return (
    <div ref={ref} className="mb-6">
      <div className="mb-2 flex items-center justify-between">
        <span className="font-heading text-sm font-semibold text-black">{label}</span>
        <span className="text-sm font-bold text-techup-accent">{value}%</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-gray-100">
        <motion.div
          initial={{ width: 0 }}
          animate={isInView ? { width: `${value}%` } : { width: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="h-full rounded-full bg-techup-accent"
        />
      </div>
    </div>
  );
}
