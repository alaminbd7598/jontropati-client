"use client";

import { MotionConfig, motion } from "framer-motion";
import type { ReactNode } from "react";

/** People who ask their device for less motion get none. */
export function MotionRoot({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

interface Props {
  children: ReactNode;
  className?: string;
  delay?: number;
  from?: "below" | "left" | "right";
  as?: "div" | "li";
}

const OFFSET = { below: { y: 28 }, left: { x: -36 }, right: { x: 36 } };

/** Slides content into place when it scrolls into view. It is never hidden, so nothing is lost without JavaScript. */
export function Reveal({ children, className, delay = 0, from = "below", as = "div" }: Props) {
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial={OFFSET[from]}
      whileInView={{ x: 0, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ type: "spring", stiffness: 120, damping: 20, delay }}
    >
      {children}
    </Tag>
  );
}
