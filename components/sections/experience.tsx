"use client";
import React, { useRef, useMemo, memo } from "react";
import { motion, useScroll, useTransform, useSpring, MotionValue } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { experiences, type ExperienceItemData } from "@/data/experience";

const Experience = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  // Start date for the timeline arc calculation (January 2024)
  const START_DATE = useMemo(() => new Date(2024, 0, 1), []);
  const CURRENT_DATE = useMemo(() => new Date(), []);

  const TOTAL_MONTHS = useMemo(() => {
    return (
      (CURRENT_DATE.getFullYear() - START_DATE.getFullYear()) * 12 +
      (CURRENT_DATE.getMonth() - START_DATE.getMonth())
    );
  }, [START_DATE, CURRENT_DATE]);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const getMonthOffset = (dateStr: string) => {
    if (dateStr.toLowerCase() === "present") return TOTAL_MONTHS;
    const [month, year] = dateStr.split(" ");
    const date = new Date(`${month} 1, ${year}`);
    return (
      (date.getFullYear() - START_DATE.getFullYear()) * 12 +
      (date.getMonth() - START_DATE.getMonth())
    );
  };

  const arcSegments = useMemo(() => {
    return experiences.map((exp) => {
      const parts = exp.duration.split(/\s*[—–-]\s*/);
      const start = getMonthOffset(parts[0]);
      const end = getMonthOffset(parts[1]);
      return {
        length: Math.max(0.08, (end - start) / TOTAL_MONTHS),
        offset: Math.max(0, start / TOTAL_MONTHS),
      };
    });
  }, [TOTAL_MONTHS]);

  const pathLength = useTransform(
    scrollYProgress,
    experiences.map((_, i) => i / experiences.length),
    arcSegments.map((seg) => seg.length)
  );
  const pathOffset = useTransform(
    scrollYProgress,
    experiences.map((_, i) => i / experiences.length),
    arcSegments.map((seg) => seg.offset)
  );

  const smoothLength = useSpring(pathLength, { stiffness: 80, damping: 20 });
  const smoothOffset = useSpring(pathOffset, { stiffness: 80, damping: 20 });

  return (
    <section className="relative w-full">
      {/* Header Section */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-10%" }}
        transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col items-center text-center pt-24 px-6 max-w-5xl mx-auto w-full overflow-hidden"
      >
        <h2 className="section-title">
          Professional <span>Experience</span>
        </h2>
        <div className="max-w-2xl mx-auto">
          <p className="sub-description mt-4 px-4">
            2.5+ years taking production ownership across FinTech platforms at KFintech and real-time AI products and CRM pipelines at Zime.ai.
          </p>
        </div>
      </motion.div>

      <div ref={containerRef} className="relative h-[320vh] max-w-7xl mx-auto w-full">
        <div className="sticky top-0 h-screen w-full flex flex-col items-center justify-between pt-6 pb-24 overflow-hidden px-6">
          {/* Subtle ambient radial glow behind active role */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[300px] rounded-full bg-accent/[0.045] blur-[110px]"
          />

          {/* TECHNICAL ARC + STEP INDICATORS */}
          <div className="w-full max-w-2xl -mt-2 flex flex-col items-center flex-shrink-0 relative z-10">
            <svg viewBox="0 0 400 120" className="w-full h-auto overflow-visible">
              <defs>
                <filter id="arc-glow" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="4" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Base dashed arc */}
              <path
                d="M 40,100 Q 200,10 360,100"
                fill="none"
                stroke="var(--color-muted)"
                strokeWidth="1.5"
                strokeDasharray="6 6"
                className="opacity-30"
              />

              {/* Milestone anchor nodes */}
              <circle cx="40" cy="100" r="3.5" fill="rgba(255,255,255,0.35)" />
              <circle cx="200" cy="55" r="3.5" fill="rgba(255,255,255,0.35)" />
              <circle cx="360" cy="100" r="4" fill="var(--color-accent)" opacity="0.85" />

              {/* Soft outer bloom */}
              <motion.path
                d="M 40,100 Q 200,10 360,100"
                fill="none"
                stroke="var(--color-accent)"
                strokeWidth="6"
                strokeLinecap="round"
                opacity={0.22}
                filter="url(#arc-glow)"
                style={{
                  pathLength: smoothLength,
                  pathOffset: smoothOffset,
                }}
              />

              {/* Crisp foreground arc */}
              <motion.path
                d="M 40,100 Q 200,10 360,100"
                fill="none"
                stroke="var(--color-accent)"
                strokeWidth="2.5"
                strokeLinecap="round"
                style={{
                  pathLength: smoothLength,
                  pathOffset: smoothOffset,
                  filter: "drop-shadow(0 0 8px rgba(225, 255, 0, 0.55))",
                }}
              />
            </svg>

            <div className="w-full flex justify-between px-8 mt-1 tech-label !opacity-85">
              <span>Jan 2024</span>
              <span className="hidden sm:inline opacity-60">Jul 2026</span>
              <span>Present</span>
            </div>

            {/* Step progress strip */}
            <div className="flex items-center gap-2 mt-4">
              {experiences.map((exp, idx) => (
                <StepPill
                  key={exp.role}
                  index={idx}
                  total={experiences.length}
                  label={`0${idx + 1} · ${exp.company === "Zime.ai" ? "Zime.ai" : "KFintech"}`}
                  progress={scrollYProgress}
                />
              ))}
            </div>
          </div>

          {/* MAIN CONTENT AREA */}
          <div className="relative w-full max-w-5xl h-[42vh] flex items-center justify-center flex-shrink-0 overflow-visible">
            {experiences.map((exp, index) => (
              <ExperienceItem
                key={index}
                exp={exp}
                index={index}
                total={experiences.length}
                progress={scrollYProgress}
              />
            ))}
          </div>

          {/* TIMELINE EXPLORER */}
          <div className="flex flex-col items-center gap-2 z-10 flex-shrink-0">
            <span className="tech-label !opacity-75 !text-[10px]">Scroll Timeline</span>
            <motion.div
              animate={{
                y: [0, 10, 0],
                opacity: [0.35, 1, 0.35],
              }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
              className="w-px h-10 bg-gradient-to-b from-accent via-accent/50 to-transparent"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

interface StepPillProps {
  index: number;
  total: number;
  label: string;
  progress: MotionValue<number>;
}

const StepPill = ({ index, total, label, progress }: StepPillProps) => {
  const start = index / total;
  const end = (index + 1) / total;
  const isLast = index === total - 1;

  const opacity = useTransform(
    progress,
    [Math.max(0, start - 0.05), start + 0.05, end - 0.05, Math.min(1, end + 0.05)],
    [0.35, 1, 1, isLast ? 1 : 0.35]
  );

  const scale = useTransform(
    progress,
    [Math.max(0, start - 0.05), start + 0.05, end - 0.05, Math.min(1, end + 0.05)],
    [0.95, 1.03, 1.03, isLast ? 1.03 : 0.95]
  );

  return (
    <motion.span
      style={{ opacity, scale }}
      className="px-3 py-1 rounded-full border border-white/10 bg-white/[0.03] font-mono text-[10px] uppercase tracking-widest text-zinc-200"
    >
      {label}
    </motion.span>
  );
};

interface ExperienceItemProps {
  exp: ExperienceItemData;
  index: number;
  total: number;
  progress: MotionValue<number>;
}

const ExperienceItem = ({ exp, index, total, progress }: ExperienceItemProps) => {
  const start = index / total;
  const end = (index + 1) / total;
  const isLast = index === total - 1;

  const opacity = useTransform(
    progress,
    [start, start + 0.1, end - 0.1, end],
    [0, 1, 1, isLast ? 1 : 0]
  );
  const scale = useTransform(
    progress,
    [start, start + 0.12, end - 0.1, end],
    [0.96, 1, 1, isLast ? 1 : 0.96]
  );
  const pointerEvents = useTransform(opacity, (v) => (v > 0.2 ? "auto" : "none"));
  const roleY = useTransform(progress, [start, start + 0.18], [18, 0]);

  return (
    <motion.div
      style={{ opacity, scale, pointerEvents }}
      className="absolute inset-0 flex flex-col items-center justify-center w-full h-full"
    >
      <div className="relative text-center w-full max-w-3xl mx-auto">
        <span className="tech-label text-accent block mb-2.5 !opacity-90">
          {exp.duration}
        </span>

        <motion.h3
          style={{ y: roleY }}
          className="text-3xl md:text-5xl font-sans font-bold text-white tracking-tighter leading-tight uppercase"
        >
          {exp.role}
        </motion.h3>

        <motion.p
          style={{ y: roleY }}
          className="sub-description text-muted text-base md:text-xl font-serif font-light italic tracking-tight mx-auto mt-3"
        >
          {exp.contribution}
        </motion.p>

        {/* Highlight telemetry chips */}
        <div className="flex flex-wrap items-center justify-center gap-2 mt-5">
          {exp.highlights.map((chip) => (
            <span
              key={chip}
              className="px-3 py-1 rounded-full border border-accent/25 bg-accent/[0.05] font-mono text-[10px] md:text-[11px] uppercase tracking-[0.12em] text-zinc-200"
            >
              {chip}
            </span>
          ))}
        </div>

        <div className="flex items-center justify-center gap-4 mt-5">
          <div className="w-8 h-px bg-gradient-to-r from-transparent to-white/25" />
          <p className="text-muted text-base md:text-xl font-serif font-light italic tracking-tight">
            at <span className="text-foreground font-medium">{exp.company}</span>
          </p>
          <div className="w-8 h-px bg-gradient-to-l from-transparent to-white/25" />
        </div>

        {exp.reportLink && (
          <div className="mt-6 flex justify-center">
            <a
              href={exp.reportLink}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-xs md:text-sm font-sans font-bold text-black tracking-tight hover:bg-accent/90 hover:shadow-[0_0_28px_rgba(225,255,0,0.5)] transition-all duration-300"
            >
              <span>{exp.reportLabel || "View Q3–Q4 Impact Report"}</span>
              <ArrowUpRight
                size={16}
                className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
              />
            </a>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default memo(Experience);
