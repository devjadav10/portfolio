"use client";
import React, { memo } from "react";
import { motion, useScroll, useSpring } from "framer-motion";

const ScrollProgressBase = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 24,
    restDelta: 0.001,
  });

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 inset-x-0 z-[6000] h-[2px] bg-white/[0.04] pointer-events-none"
    >
      <motion.div
        style={{ scaleX }}
        className="h-full origin-left bg-gradient-to-r from-accent/60 via-accent to-white shadow-[0_0_12px_rgba(225,255,0,0.75)]"
      />
    </div>
  );
};

export const ScrollProgress = memo(ScrollProgressBase);
ScrollProgress.displayName = "ScrollProgress";
