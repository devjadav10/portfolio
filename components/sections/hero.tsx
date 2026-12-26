"use client";
import React, { memo, useCallback } from "react";
import { motion, useMotionValue, useSpring, useMotionTemplate } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import HighlightText from "@/components/ui/highlight-text";
import { AnimatedCounter } from "@/components/ui/animated-counter";

const DESCRIPTION =
  "Full-stack engineer with 2.5+ years across FinTech and AI startups. Currently at Zime.ai, shipping client-ready products and reliable CRM data pipelines across 20+ customer orgs.";

const HERO_STATS = [
  { value: 99.0, decimals: 1, suffix: "%", label: "CRM Sync Health" },
  { value: 1.33, decimals: 2, suffix: "M", label: "Records Synced" },
  { value: 99, decimals: 0, suffix: "%", label: "Queue Cost Cut" },
  { value: 83, decimals: 0, suffix: "%", label: "Faster Load Time" },
] as const;

const EASE = [0.16, 1, 0.3, 1] as const;

const Hero = () => {
  const mouseX = useMotionValue(50);
  const mouseY = useMotionValue(45);
  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 25 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 25 });

  const spotlight = useMotionTemplate`radial-gradient(620px circle at ${smoothX}% ${smoothY}%, rgba(225, 255, 0, 0.085), transparent 65%)`;

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLElement>) => {
      const rect = e.currentTarget.getBoundingClientRect();
      mouseX.set(((e.clientX - rect.left) / rect.width) * 100);
      mouseY.set(((e.clientY - rect.top) / rect.height) * 100);
    },
    [mouseX, mouseY]
  );

  return (
    <section
      onMouseMove={handleMouseMove}
      className="relative min-h-[100dvh] w-full flex flex-col items-center justify-center px-6 pt-12 pb-28 bg-background overflow-hidden"
    >
      {/* Architectural dot matrix with radial mask */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-dot-matrix opacity-55 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_45%,black_20%,transparent_100%)]"
      />

      {/* Slow ambient acid-lime aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[18%] left-1/2 -translate-x-1/2 w-[540px] h-[340px] rounded-full bg-accent/[0.06] blur-[120px] animate-ambient-float"
      />

      {/* Cursor-tracking spotlight */}
      <motion.div
        aria-hidden="true"
        style={{ background: spotlight }}
        className="pointer-events-none absolute inset-0"
      />

      {/* Bottom fade into Experience section */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-background to-transparent"
      />

      <div className="relative z-10 max-w-5xl w-full text-center leading-[1.1]">
        {/* Status pill */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE }}
          className="mb-8 flex justify-center"
        >
          <span className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5 backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-accent" />
            </span>
            <span className="tech-label !opacity-90 !text-[10px] md:!text-[11px] text-zinc-300">
              SDE @ Zime.ai · Full-Stack & Data Pipelines
            </span>
          </span>
        </motion.div>

        {/* Line 1: Identity */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.08, ease: EASE }}
          className="flex flex-wrap items-center justify-center gap-x-2 md:gap-x-4 text-3xl md:text-7xl font-serif tracking-tighter"
        >
          <span className="text-muted">Hey, I&apos;m</span>
          <motion.div
            whileHover={{ rotate: 2, scale: 1.08 }}
            transition={{ type: "spring", stiffness: 260, damping: 18 }}
            className="group relative w-[60px] md:w-[130px] h-[35px] md:h-[65px] glass-capsule rotate-[-2deg] overflow-hidden flex-shrink-0 border-white/15"
          >
            <img
              src="/images/Portrait.png"
              className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
              alt="Profile"
            />
          </motion.div>
          <span className="italic font-medium text-foreground">Dev Jadav</span>
        </motion.div>

        {/* Line 2: Role + Safety-Checked Dino */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.18, ease: EASE }}
          className="flex flex-wrap items-center justify-center gap-x-2 md:gap-x-4 text-3xl md:text-7xl font-serif tracking-tighter mt-2 md:mt-4"
        >
          <span className="text-foreground font-bold break-words text-center">Software Engineer</span>

          <motion.div
            whileHover={{ rotate: -2, scale: 1.08 }}
            transition={{ type: "spring", stiffness: 260, damping: 18 }}
            className="hidden min-[365px]:flex group relative w-[40px] min-[400px]:w-[70px] md:w-[115px] h-[30px] min-[400px]:h-[40px] md:h-[65px] glass-capsule rotate-[3deg] overflow-hidden flex-shrink-0 border-white/15"
          >
            <img
              src="/images/Dino.png"
              className="w-full h-full object-cover brightness-50 group-hover:brightness-100 transition-all duration-700"
              alt="Work"
            />
          </motion.div>
        </motion.div>

        {/* Line 3: Location */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.28, ease: EASE }}
          className="flex flex-wrap items-center justify-center gap-x-2 md:gap-x-4 text-3xl md:text-7xl font-serif tracking-tighter mt-2 md:mt-4"
        >
          <span className="text-muted">Based in</span>
          <span className="italic text-foreground font-medium">India</span>
        </motion.div>
      </div>

      {/* Description Subtext + Impact Report CTA */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4, ease: EASE }}
        className="relative z-10 mt-10 md:mt-12 text-center px-2 flex flex-col items-center gap-6 w-full max-w-3xl"
      >
        <HighlightText text={DESCRIPTION} className="sub-description mx-auto max-w-2xl" />

        {/* Live Telemetry Strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 md:gap-3 w-full mt-1">
          {HERO_STATS.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.48 + idx * 0.07, ease: EASE }}
              whileHover={{ y: -3 }}
              className="rounded-2xl border border-white/[0.08] bg-white/[0.025] backdrop-blur-md px-3.5 py-3 text-center hover:border-accent/40 hover:bg-accent/[0.04] transition-colors duration-300"
            >
              <div className="font-sans font-bold text-xl md:text-2xl tracking-tight text-foreground tabular-nums">
                <AnimatedCounter
                  value={stat.value}
                  decimals={stat.decimals}
                  suffix={stat.suffix}
                  duration={1300 + idx * 120}
                />
              </div>
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted mt-1">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.a
          href="/impact"
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.98 }}
          className="glass-capsule group inline-flex items-center gap-2.5 px-5 py-2.5 border-accent/30 bg-accent/[0.06] hover:bg-accent hover:border-accent transition-all duration-300"
        >
          <span className="w-2 h-2 rounded-full bg-accent group-hover:bg-black shadow-[0_0_8px_rgba(225,255,0,0.85)] transition-colors" />
          <span className="tech-label !opacity-100 text-foreground group-hover:text-black transition-colors">
            View Q3–Q4 Impact Report @ Zime.ai
          </span>
          <ArrowUpRight
            size={15}
            className="text-accent group-hover:text-black group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
          />
        </motion.a>
      </motion.div>
    </section>
  );
};

export default memo(Hero);
