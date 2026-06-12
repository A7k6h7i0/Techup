"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

type ButtonProps = {
  href?: string;
  children: React.ReactNode;
  variant?: "primary" | "outline" | "dark";
  showArrow?: boolean;
  className?: string;
  onClick?: () => void;
};

export function Button({
  href = "#",
  children,
  variant = "primary",
  showArrow = false,
  className,
  onClick,
}: ButtonProps) {
  const styles = cn(
    "inline-flex items-center gap-2 rounded-full px-7 py-3 text-sm font-bold uppercase tracking-wide transition-colors",
    variant === "primary" && "bg-techup-accent text-black hover:bg-techup-accent-dark",
    variant === "outline" && "border-2 border-black text-black hover:bg-black hover:text-white",
    variant === "dark" && "bg-black text-white hover:bg-techup-secondary",
    className,
  );

  const content = (
    <>
      <span>{children}</span>
      {showArrow && <ArrowRight className="h-4 w-4" />}
    </>
  );

  if (onClick) {
    return (
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.98 }}
        className={styles}
        onClick={onClick}
      >
        {content}
      </motion.button>
    );
  }

  return (
    <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.98 }} className="inline-block">
      <Link href={href} className={styles}>
        {content}
      </Link>
    </motion.div>
  );
}
