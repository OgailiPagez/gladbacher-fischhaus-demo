"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import type { ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Verzögerung in Sekunden – für gestaffelte Reveals */
  delay?: number;
  /** Richtung der Slide-Bewegung */
  y?: number;
  as?: "div" | "section" | "li" | "article";
};

/**
 * Dezenter Fade-In + Slide-Up beim Scrollen.
 * Respektiert prefers-reduced-motion (zeigt Inhalt sofort, ohne Bewegung).
 */
export function Reveal({ children, className, delay = 0, y = 24, as = "div" }: RevealProps) {
  const reduce = useReducedMotion();
  const MotionTag = motion[as];

  const variants: Variants = {
    hidden: { opacity: 0, y: reduce ? 0 : y },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <MotionTag
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
    >
      {children}
    </MotionTag>
  );
}
