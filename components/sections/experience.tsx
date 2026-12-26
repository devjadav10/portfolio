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
    return (CURRENT_DATE.getFullYear() - START_DATE.getFullYear()) * 12 + 
           (CURRENT_DATE.getMonth() - START_DATE.getMonth());
  }, [START_DATE, CURRENT_DATE]);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const getMonthOffset = (dateStr: string) => {
    if (dateStr.toLowerCase() === "present") return TOTAL_MONTHS;
    const [month, year] = dateStr.split(" ");
    const date = new Date(`${month} 1, ${year}`);
    return (date.getFullYear() - START_DATE.getFullYear()) * 12 + (date.getMonth() - START_DATE.getMonth());
  };

  const arcSegments = useMemo(() => {
    return experiences.map((exp) => {
      const parts = exp.duration.split(/\s*[—–-]\s*/);
      const start = getMonthOffset(parts[0]);
      const end = getMonthOffset(parts[1]);
      return {
        length: (end - start) / TOTAL_MONTHS,
        offset: start / TOTAL_MONTHS,
      };
    });
  }, [TOTAL_MONTHS]);

  const pathLength = useTransform(scrollYProgress, experiences.map((_, i) => i / experiences.length), arcSegments.map((seg) => seg.length));
  const pathOffset = useTransform(scrollYProgress, experiences.map((_, i) => i / experiences.length), arcSegments.map((seg) => seg.offset));

  const smoothLength = useSpring(pathLength, { stiffness: 80, damping: 20 });
  const smoothOffset = useSpring(pathOffset, { stiffness: 80, damping: 20 });

  return (
    <section className="relative w-full">
      {/* Header Section */}
      <div className="flex flex-col items-center text-center pt-24 px-6 max-w-5xl mx-auto w-full overflow-hidden">
        <h2 className="section-title">
          Professional <span>Experience</span>
        </h2>
        <div className="max-w-2xl mx-auto">
          <p className="sub-description mt-4 px-4">
            2.5+ years taking production ownership across FinTech platforms at KFintech and real-time AI products and CRM pipelines at Zime.ai.
          </p>
        </div>
      </div>

      <div ref={containerRef} className="relative h-[320vh] max-w-7xl mx-auto w-full">
        <div className="sticky top-0 h-screen w-full flex flex-col items-center justify-between pt-4 pb-24 overflow-hidden px-6">
          
          {/* TECHNICAL ARC: Updated with 60% muted base and vibrant accent highlight */}
          <div className="w-full max-w-2xl -mt-4 flex flex-col items-center flex-shrink-0">
            <svg viewBox="0 0 400 120" className="w-full h-auto overflow-visible">
              <path 
                d="M 40,100 Q 200,10 360,100" 
                fill="none" 
                stroke="var(--color-muted)" 
                strokeWidth="1.5" 
                strokeDasharray="6 6" 
                className="opacity-30" 
              />
              <motion.path
                d="M 40,100 Q 200,10 360,100"
                fill="none"
                stroke="var(--color-accent)"
                strokeWidth="2"
                strokeLinecap="round"
                style={{ 
                  pathLength: smoothLength, 
                  pathOffset: smoothOffset,
                  filter: "drop-shadow(0 0 8px rgba(225, 255, 0, 0.4))" 
                }}
              />
            </svg>
            <div className="w-full flex justify-between px-8 mt-2 tech-label !opacity-85">
              <span>2024</span>
              <span>Present</span>
            </div>
          </div>

          {/* MAIN CONTENT AREA: Centered and responsive */}
          <div className="relative w-full max-w-5xl h-[38vh] flex items-center justify-center flex-shrink-0 overflow-visible">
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

          {/* TIMELINE EXPLORER: Integrated with system tech-label style */}
          <div className="flex flex-col items-center gap-3 z-10 flex-shrink-0">
            <span className="tech-label !opacity-85">Timeline Explorer</span>
            <motion.div 
              animate={{ 
                y: [0, 12, 0],
                opacity: [0.4, 1, 0.4] 
              }}
              transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
              className="w-px h-12 bg-gradient-to-b from-accent via-accent/50 to-transparent"
            />
          </div>
        </div>
      </div>
    </section>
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
  
  // Smooth opacity and vertical entry; keep the latest role visible at the end of scroll
  const opacity = useTransform(
    progress,
    [start, start + 0.1, end - 0.1, end],
    [0, 1, 1, isLast ? 1 : 0]
  );
  const pointerEvents = useTransform(opacity, (v) => (v > 0.2 ? "auto" : "none"));
  const roleY = useTransform(progress, [start, start + 0.2], [10, 0]); 

  return (
    <motion.div 
      style={{ opacity, pointerEvents }} 
      className="absolute inset-0 flex flex-col items-center justify-center w-full h-full"
    >
      <div className="relative text-center w-full">
        <span className="tech-label text-accent block mb-2 !opacity-85">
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
          className="sub-description text-muted text-base md:text-xl font-serif font-light italic tracking-tight mx-auto mt-2"
        >
          {exp.contribution}
        </motion.p>
        
        <div className="flex items-center justify-center gap-4 mt-5">
          <div className="w-6 h-px bg-border-subtle opacity-30" />
          <p className="text-muted text-base md:text-xl font-serif font-light italic tracking-tight">
            at <span className="text-foreground">{exp.company}</span>
          </p>
          <div className="w-6 h-px bg-border-subtle opacity-30" />
        </div>

        {exp.reportLink && (
          <div className="mt-6 flex justify-center">
            <a
              href={exp.reportLink}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-xs md:text-sm font-sans font-bold text-black tracking-tight hover:bg-accent/90 hover:shadow-[0_0_24px_rgba(225,255,0,0.45)] transition-all duration-300"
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
