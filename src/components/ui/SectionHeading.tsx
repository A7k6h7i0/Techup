"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
  titleClassName?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "left",
  className,
  titleClassName,
}: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5 }}
      className={cn(
        align === "center" && "text-center",
        "mb-10 md:mb-14",
        className,
      )}
    >
      {eyebrow && (
        <p className="mb-3 text-sm font-bold uppercase tracking-widest text-techup-accent">
          {eyebrow}
        </p>
      )}
      <h2
        className={cn(
          "text-[clamp(1.5rem,3.5vw,2.75rem)] font-bold capitalize leading-tight tracking-tight text-black",
          titleClassName,
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-techup-text">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
