"use client";
import React, { memo } from "react";
import { motion } from "framer-motion";
import {
  SiTypescript,
  SiReact,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiMongodb,
  SiAmazonwebservices,
  SiPython,
  SiSocketdotio,
  SiDocker,
  SiTailwindcss,
} from "react-icons/si";
import { FaJava } from "react-icons/fa";

const skills = [
  // --- Core Languages & Runtimes ---
  { name: "Next.js", type: "Framework", Icon: SiNextdotjs, dir: { x: -60, y: 0 } },
  { name: "Node.js", type: "Runtime", Icon: SiNodedotjs, dir: { x: 60, y: 0 } },
  { name: "Java", type: "Language", Icon: FaJava, dir: { x: 0, y: 60 } },
  { name: "TypeScript", type: "Language", Icon: SiTypescript, dir: { x: 0, y: -60 } },

  // --- Cloud, Databases & Infrastructure ---
  { name: "AWS", type: "Cloud & SQS", Icon: SiAmazonwebservices, dir: { x: -60, y: 0 } },
  { name: "PostgreSQL", type: "Database", Icon: SiPostgresql, dir: { x: 60, y: 0 } },
  { name: "MongoDB", type: "Database", Icon: SiMongodb, dir: { x: 0, y: 60 } },
  { name: "Docker", type: "Containers", Icon: SiDocker, dir: { x: 0, y: -60 } },

  // --- Product, Frontend & Real-time ---
  { name: "ReactJS", type: "Library", Icon: SiReact, dir: { x: -60, y: 0 } },
  { name: "Python", type: "Language", Icon: SiPython, dir: { x: 60, y: 0 } },
  { name: "WebSockets", type: "Real-time", Icon: SiSocketdotio, dir: { x: 0, y: 60 } },
  { name: "Tailwind CSS", type: "Styling", Icon: SiTailwindcss, dir: { x: 0, y: -60 } },
];

const ENGINEERING_FOCUS = [
  "System Design",
  "End-to-End Ownership",
  "System Reliability",
  "Seamless Integrations",
  "Performance Optimization",
  "Scalability",
  "User Experience",
] as const;

const TechStack = () => {
  return (
    <section className="relative bg-background flex flex-col items-center overflow-visible">
      {/* Subtle radial backdrop glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[320px] rounded-full bg-accent/[0.045] blur-[120px]"
      />

      <div className="relative z-10 text-center mb-16 md:mb-20 w-full max-w-4xl">
        <h2 className="section-title uppercase tracking-tighter">
          Technical <span>Arsenal</span>
        </h2>
        <div className="mt-4 mx-auto max-w-2xl">
          <p className="sub-description text-center px-4">
            Core languages, frameworks, and cloud tools I use to ship full-stack products and keep production data pipelines reliable.
          </p>
        </div>
      </div>

      <div className="relative z-10 flex flex-wrap justify-center gap-4 md:gap-5 max-w-4xl">
        {skills.map((skill, i) => (
          <motion.div
            key={skill.name}
            initial={{ opacity: 0, x: skill.dir.x, y: skill.dir.y }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{
              duration: 0.75,
              delay: i * 0.035,
              ease: [0.16, 1, 0.3, 1],
            }}
            whileHover={{ y: -8, scale: 1.03 }}
            className="group"
          >
            <div
              className="glass-capsule relative w-[115px] md:w-[135px] h-[165px] md:h-[195px]
                         flex flex-col items-center justify-center gap-4 overflow-hidden border-white/[0.08]"
            >
              {/* Subtle internal radial accent glow on hover */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(225,255,0,0.16),transparent_68%)] opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              />

              <div className="text-muted group-hover:text-accent group-hover:scale-110 transition-all duration-500 relative z-10">
                <skill.Icon size={34} className="md:size-10" />
              </div>

              <div className="text-center px-2 relative z-10">
                <h4 className="text-foreground text-[11px] md:text-sm font-sans font-medium tracking-tight">
                  {skill.name}
                </h4>
                <p className="tech-label mt-1.5 !text-[9px] md:!text-[10px] !opacity-45 group-hover:!opacity-100 transition-opacity duration-300">
                  {skill.type}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Infinite Engineering Focus Marquee */}
      <div className="relative z-10 w-full max-w-5xl mt-16 md:mt-20 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
        <div className="animate-marquee items-center gap-6 py-3 border-y border-white/[0.07]">
          {[...ENGINEERING_FOCUS, ...ENGINEERING_FOCUS].map((item, idx) => (
            <div key={`${item}-${idx}`} className="flex items-center gap-6 flex-shrink-0">
              <span className="font-mono text-xs md:text-sm uppercase tracking-[0.18em] text-zinc-400 hover:text-foreground transition-colors">
                {item}
              </span>
              <span className="w-1.5 h-1.5 rotate-45 bg-accent/80 shadow-[0_0_8px_rgba(225,255,0,0.6)]" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default memo(TechStack);
