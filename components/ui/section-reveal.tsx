'use client';

import { motion, type Variants } from "framer-motion";
import type { PropsWithChildren, PointerEventHandler } from "react";

const sectionVariants: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.85,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

const staggerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.12,
    },
  },
};

export const revealItem: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

export function SectionReveal({
  id,
  className,
  children,
  onPointerMove,
  onPointerLeave,
}: PropsWithChildren<{
  id?: string;
  className?: string;
  onPointerMove?: PointerEventHandler<HTMLElement>;
  onPointerLeave?: PointerEventHandler<HTMLElement>;
}>) {
  return (
    <motion.section
      id={id}
      className={className}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.22 }}
      variants={sectionVariants}
    >
      {children}
    </motion.section>
  );
}

export function RevealGroup({
  className,
  children,
}: PropsWithChildren<{ className?: string }>) {
  return (
    <motion.div className={className} variants={staggerVariants}>
      {children}
    </motion.div>
  );
}
