"use client";

import { MotionConfig, motion } from "framer-motion";
import type { ReactNode } from "react";

interface FadeInProps {
  children: ReactNode;
  className?: string;
  /** Seconds to wait after entering the viewport (use small steps to stagger). */
  delay?: number;
  /** Element to render. */
  as?: "div" | "li";
}

const MotionTags = { div: motion.div, li: motion.li };

/**
 * Subtle fade + slide-up when scrolled into view, once. Respects the user's
 * reduced-motion setting (no movement, opacity only). Wrap server-rendered
 * content in it; the children stay Server Components.
 */
export default function FadeIn({ children, className, delay = 0, as = "div" }: FadeInProps) {
  const Tag = MotionTags[as];
  return (
    <MotionConfig reducedMotion="user">
      <Tag
        className={className}
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "0px 0px -80px 0px" }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay }}
      >
        {children}
      </Tag>
    </MotionConfig>
  );
}
