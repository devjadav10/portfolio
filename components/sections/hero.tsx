"use client";
import React, { memo } from "react";
import { ArrowUpRight } from "lucide-react";
import HighlightText from "@/components/ui/highlight-text";

const DESCRIPTION =
  "Full-stack engineer with 2.5+ years across FinTech and AI startups. Currently at Zime.ai, shipping client-ready products and reliable CRM data pipelines across 20+ customer orgs.";

const Hero = () => {
  return (
    <section className="relative h-[100dvh] w-full flex flex-col items-center justify-center px-6 bg-background overflow-hidden">
      
      <div className="relative z-10 max-w-5xl w-full text-center leading-[1.1]">
        {/* Line 1: Identity */}
        <div className="flex flex-wrap items-center justify-center gap-x-2 md:gap-x-4 text-3xl md:text-7xl font-serif tracking-tighter">
          <span className="text-muted">Hey, I'm</span>
          <div className="group relative w-[60px] md:w-[130px] h-[35px] md:h-[65px] glass-capsule rotate-[-2deg] overflow-hidden flex-shrink-0">
            <img src="/images/Portrait.png" className="w-full h-full object-cover grayscale" alt="Profile" />
          </div>
          <span className="italic font-medium text-foreground">Dev Jadav</span>
        </div>

        {/* Line 2: Role + Safety-Checked Dino */}
        <div className="flex flex-wrap items-center justify-center gap-x-2 md:gap-x-4 text-3xl md:text-7xl font-serif tracking-tighter mt-2 md:mt-4">
          <span className="text-foreground font-bold break-words text-center">Software Engineer</span>
          
          {/* SAFETY CHECK LOGIC:
              - hidden: Default state for extremely small screens (<365px).
              - min-[365px]:flex: Shows the image only when there is enough horizontal room.
              - Width scales from 40px up to 115px for desktop.
          */}
          <div className="hidden min-[365px]:flex group relative w-[40px] min-[400px]:w-[70px] md:w-[115px] h-[30px] min-[400px]:h-[40px] md:h-[65px] glass-capsule rotate-[3deg] overflow-hidden flex-shrink-0 transition-all duration-500">
            <img 
              src="/images/Dino.png" 
              className="w-full h-full object-cover brightness-50 group-hover:brightness-100 transition-all duration-700" 
              alt="Work" 
            />
          </div>
        </div>

        {/* Line 3: Location */}
        <div className="flex flex-wrap items-center justify-center gap-x-2 md:gap-x-4 text-3xl md:text-7xl font-serif tracking-tighter mt-2 md:mt-4">
          <span className="text-muted">Based in</span>
          {/* <div className="group relative w-[65px] md:w-[125px] h-[35px] md:h-[65px] glass-capsule overflow-hidden flex-shrink-0">
             <img src="/images/location.png" className="w-full h-full object-cover" alt="India" />
          </div> */}
          <span className="italic text-foreground font-medium">India</span>
        </div>
      </div>

      {/* Description Subtext */}
      <div className="relative z-10 mt-12 md:mt-14 text-center px-4 flex flex-col items-center gap-6">
        <HighlightText 
          text={DESCRIPTION}
          className="sub-description mx-auto max-w-2xl"
        />

        <a
          href="/impact"
          target="_blank"
          rel="noopener noreferrer"
          className="glass-capsule group inline-flex items-center gap-2.5 px-4 py-2 border-accent/25 hover:border-accent"
        >
          <span className="w-2 h-2 rounded-full bg-accent shadow-[0_0_8px_rgba(225,255,0,0.8)]" />
          <span className="tech-label !opacity-100 text-foreground group-hover:text-accent transition-colors">
            Q3–Q4 Impact Report @ Zime.ai
          </span>
          <ArrowUpRight
            size={14}
            className="text-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
          />
        </a>
      </div>
    </section>
  );
};

export default memo(Hero);
