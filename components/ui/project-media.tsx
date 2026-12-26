"use client";
import React, { memo } from "react";
import { cn } from "@/lib/utils";

interface ProjectMediaProps {
  title: string;
  image: string | null;
  timeline?: string;
  slug?: string;
  indexLabel?: string;
  className?: string;
}

const ProjectMediaBase = ({
  title,
  image,
  timeline,
  slug,
  indexLabel,
  className,
}: ProjectMediaProps) => {
  return (
    <div
      className={cn(
        "relative w-full rounded-[24px] md:rounded-[32px] overflow-hidden border border-white/10 bg-[#050505] shadow-neon group/media",
        !image && "aspect-video",
        className
      )}
    >
      {image ? (
        <div className="relative w-full h-full flex items-center justify-center overflow-hidden">
          <img
            src={image}
            alt={title}
            className="w-full h-full object-contain md:object-cover block transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            loading="eager"
          />

          {/* Subtle top/bottom cinematic vignette */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/25 opacity-80 group-hover:opacity-60 transition-opacity duration-500"
          />

          {/* Floating HUD pills */}
          {(timeline || indexLabel) && (
            <div className="pointer-events-none absolute top-3 left-3 right-3 md:top-4 md:left-4 md:right-4 flex items-center justify-between gap-2">
              {indexLabel ? (
                <span className="px-2.5 py-1 rounded-full bg-black/70 backdrop-blur-md border border-white/15 font-mono text-[10px] tracking-[0.2em] text-accent">
                  {indexLabel}
                </span>
              ) : (
                <span />
              )}
              {timeline && (
                <span className="px-3 py-1 rounded-full bg-black/70 backdrop-blur-md border border-white/15 font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-200">
                  {timeline}
                </span>
              )}
            </div>
          )}

          {/* Subtle corner brackets that illuminate on hover */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-3 left-3 w-3 h-3 border-l border-b border-accent/0 group-hover:border-accent/70 transition-colors duration-500"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-3 right-3 w-3 h-3 border-r border-b border-accent/0 group-hover:border-accent/70 transition-colors duration-500"
          />
        </div>
      ) : (
        /* Technical Typography Fallback (HUD) */
        <div className="w-full h-full flex flex-col items-center justify-center p-8 relative overflow-hidden min-h-[300px]">
          <div
            className="absolute inset-0 opacity-[0.12]"
            style={{
              backgroundImage: `radial-gradient(var(--color-border-subtle) 1px, transparent 1px)`,
              backgroundSize: "40px 40px",
            }}
          />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[50%] h-[50%] bg-accent/5 blur-[100px] rounded-full" />

          <div className="absolute inset-8 flex flex-col justify-between pointer-events-none">
            <div className="flex justify-between items-start">
              <div className="flex flex-col gap-1.5 text-left">
                <span className="font-mono text-[8px] uppercase tracking-[0.3em] text-white/20">
                  Ref_Identifier
                </span>
                <span className="font-mono text-[10px] text-accent/50 uppercase tracking-widest">
                  {slug ? `ID_${slug.substring(0, 6)}` : "ID_NULL"}
                </span>
              </div>
              <div className="h-px w-8 bg-white/10 mt-2" />
            </div>
            <div className="flex justify-between items-end">
              <div className="h-px w-8 bg-white/10 mb-2" />
              <div className="flex flex-col items-end gap-1.5 text-right">
                <span className="font-mono text-[8px] uppercase tracking-[0.3em] text-white/20">
                  Operational_Period
                </span>
                <span className="font-mono text-[10px] text-muted uppercase tracking-widest">
                  {timeline || "TBD"}
                </span>
              </div>
            </div>
          </div>

          <div className="relative z-10 flex flex-col items-center w-full max-w-md">
            <h2 className="text-4xl md:text-6xl font-serif italic text-white/90 text-center uppercase tracking-tighter leading-none mb-6">
              {title}
            </h2>
            <div className="w-full flex items-center gap-4">
              <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-accent/30 to-transparent" />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export const ProjectMedia = memo(ProjectMediaBase);
ProjectMedia.displayName = "ProjectMedia";
