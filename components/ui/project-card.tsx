"use client";
import React, { memo, useCallback } from "react";
import { motion, useTransform, MotionValue, useMotionValue, useMotionTemplate } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ProjectMedia } from "@/components/ui/project-media";
import type { ProjectMetric } from "@/data/projects";

interface CardProps {
  title: string;
  subtitle: string;
  slug: string;
  image: string | null;
  tools: string[];
  timeline: string;
  metrics?: ProjectMetric[];
  reportLink?: string | null;
  reportLabel?: string | null;
  i: number;
  progress: MotionValue<number>;
  range: [number, number];
  targetScale: number;
}

const ProjectCardBase = ({
  title,
  subtitle,
  slug,
  image,
  tools,
  timeline,
  metrics,
  reportLink,
  reportLabel,
  i,
  progress,
  range,
  targetScale,
}: CardProps) => {
  const scale = useTransform(progress, range, [1, targetScale]);

  const mouseX = useMotionValue(-200);
  const mouseY = useMotionValue(-200);
  const cardGlow = useMotionTemplate`radial-gradient(420px circle at ${mouseX}px ${mouseY}px, rgba(225, 255, 0, 0.08), transparent 65%)`;

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      const rect = e.currentTarget.getBoundingClientRect();
      mouseX.set(e.clientX - rect.left);
      mouseY.set(e.clientY - rect.top);
    },
    [mouseX, mouseY]
  );

  const indexLabel = `0${i + 1}`;

  return (
    <div className="sticky top-14 md:top-20 w-full flex items-center justify-center pb-12 md:pb-20">
      <motion.div
        onMouseMove={handleMouseMove}
        style={{
          scale,
          top: `calc(-1% + ${i * 12}px)`,
        }}
        className="glass-capsule relative w-[94%] md:w-full max-w-4xl p-5 md:p-8 !rounded-[24px] md:!rounded-[32px] !bg-gradient-to-b !from-[#0d0d0d] !to-[#060606] origin-top shadow-[0_24px_80px_rgba(0,0,0,0.85)] border border-white/[0.08] overflow-hidden"
      >
        {/* Specular top edge hairline */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent"
        />

        {/* Cursor spotlight */}
        <motion.div
          aria-hidden="true"
          style={{ background: cardGlow }}
          className="pointer-events-none absolute inset-0 opacity-0 hover:opacity-100 transition-opacity duration-300"
        />

        <Link
          href={`/projects/${slug}`}
          className="group relative z-10 flex flex-col gap-5 md:gap-6 no-underline"
        >
          <ProjectMedia
            title={title}
            image={image}
            timeline={timeline}
            slug={slug}
            indexLabel={indexLabel}
            className="rounded-[16px] md:rounded-[24px] border-white/[0.08]"
          />

          <div className="flex items-end justify-between px-1 md:px-2">
            <div className="space-y-2.5 md:space-y-3 flex-1 min-w-0">
              <div>
                <h3 className="card-title text-xl md:text-3xl mb-1 truncate group-hover:text-accent transition-colors duration-300">
                  {title}
                </h3>
                <p className="sub-description !text-xs md:!text-base line-clamp-1 opacity-100">
                  {subtitle}
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {tools.slice(0, 5).map((tool, index) => (
                  <span
                    key={tool}
                    className={`tech-label border border-accent/20 bg-accent/[0.04] px-2.5 py-0.5 rounded-full whitespace-nowrap transition-all duration-300 group-hover:border-accent/45
                      ${index >= 3 ? "hidden md:inline-block" : "inline-block"} 
                    `}
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>

            <div className="w-10 h-10 md:w-12 md:h-12 rounded-full border border-white/15 bg-white/[0.03] flex flex-shrink-0 items-center justify-center group-hover:bg-accent group-hover:text-black group-hover:border-accent group-hover:shadow-[0_0_24px_rgba(225,255,0,0.4)] transition-all duration-500 ml-3">
              <ArrowUpRight size={18} className="group-hover:rotate-45 transition-transform" />
            </div>
          </div>

          {/* Mini KPI Telemetry Strip */}
          {metrics && metrics.length > 0 && (
            <div className="grid grid-cols-3 gap-2 md:gap-3 pt-1 px-1 md:px-2">
              {metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-xl md:rounded-2xl border border-white/[0.07] bg-white/[0.025] px-3 py-2 md:px-4 md:py-2.5 group-hover:border-white/[0.14] transition-colors"
                >
                  <p className="font-sans font-bold text-sm md:text-lg text-white tracking-tight tabular-nums">
                    {metric.value}
                  </p>
                  <p className="font-mono text-[9px] md:text-[10px] uppercase tracking-[0.1em] text-muted truncate mt-0.5">
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>
          )}
        </Link>

        {reportLink && (
          <div className="relative z-10 mt-5 pt-4 border-t border-white/10 px-1 md:px-2 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-accent shadow-[0_0_8px_rgba(225,255,0,0.8)]" />
              <span className="tech-label !opacity-80">Engineering Impact</span>
            </div>
            <a
              href={reportLink}
              target="_blank"
              rel="noopener noreferrer"
              className="group/report inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-xs md:text-sm font-sans font-bold text-black tracking-tight hover:bg-accent/90 hover:shadow-[0_0_28px_rgba(225,255,0,0.5)] transition-all duration-300"
            >
              <span>{reportLabel || "View Q3–Q4 Impact Report"}</span>
              <ArrowUpRight
                size={16}
                className="group-hover/report:translate-x-0.5 group-hover/report:-translate-y-0.5 transition-transform"
              />
            </a>
          </div>
        )}
      </motion.div>
    </div>
  );
};

export const ProjectCard = memo(ProjectCardBase);
ProjectCard.displayName = "ProjectCard";
