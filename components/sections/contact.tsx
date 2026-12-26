"use client";
import React, { memo } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, FileText, Github, Linkedin, ArrowUpRight, FileBarChart } from "lucide-react";

const EMAIL = "dev.jadav.101@gmail.com";
const MOBILE = "+91 94265 80215";

const SOCIAL_LINKS = [
  { Icon: Github, link: "https://github.com/devjadav10/", label: "Github" },
  { Icon: Linkedin, link: "https://www.linkedin.com/in/dev-jadav/", label: "LinkedIn" },
] as const;

const EASE = [0.16, 1, 0.3, 1] as const;

const Contact = () => {
  return (
    <section className="relative bg-background flex flex-col items-center overflow-visible pb-24 px-6">
      {/* Subtle bottom radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-12 left-1/2 -translate-x-1/2 w-[500px] h-[260px] rounded-full bg-accent/[0.05] blur-[120px]"
      />

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.75, ease: EASE }}
        className="relative z-10 mb-14 text-center"
      >
        <h2 className="section-title max-w-[90vw] mx-auto">
          Let&apos;s <span>Connect</span>
        </h2>
        <div className="mt-4 mx-auto max-w-2xl">
          <p className="sub-description text-center">
            Always down to grab a tea and talk about product engineering, reliable data pipelines, or your next role.
          </p>
        </div>
      </motion.div>

      <div className="relative z-10 w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
        {/* Left: Communication Hub */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, ease: EASE }}
          className="flex flex-col gap-4"
        >
          <a
            href={`mailto:${EMAIL}`}
            className="glass-capsule group flex items-center justify-between p-5 md:p-6 !rounded-[24px] hover:border-accent transition-all duration-500 min-w-0 h-full"
          >
            <div className="flex items-center gap-4 min-w-0">
              <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-zinc-900 flex flex-shrink-0 items-center justify-center text-muted group-hover:text-accent group-hover:scale-105 transition-all">
                <Mail size={18} />
              </div>
              <div className="min-w-0">
                <p className="tech-label !opacity-85 uppercase mb-0.5 group-hover:!opacity-100 transition-opacity">
                  Drop a mail
                </p>
                <p className="text-base md:text-lg font-sans font-medium text-foreground truncate break-all md:break-normal">
                  {EMAIL}
                </p>
              </div>
            </div>
            <ArrowUpRight className="text-zinc-700 group-hover:text-accent group-hover:rotate-45 transition-all flex-shrink-0 ml-2" />
          </a>

          <a
            href={`tel:${MOBILE}`}
            className="glass-capsule group flex items-center justify-between p-5 md:p-6 !rounded-[24px] hover:border-accent transition-all duration-500 min-w-0 h-full"
          >
            <div className="flex items-center gap-4 min-w-0">
              <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-zinc-900 flex flex-shrink-0 items-center justify-center text-muted group-hover:text-accent group-hover:scale-105 transition-all">
                <Phone size={18} />
              </div>
              <div className="min-w-0">
                <p className="tech-label !opacity-85 uppercase mb-0.5 group-hover:!opacity-100 transition-opacity">
                  Say Hello
                </p>
                <p className="text-base md:text-lg font-sans font-medium text-foreground">
                  {MOBILE}
                </p>
              </div>
            </div>
            <ArrowUpRight className="text-zinc-700 group-hover:text-accent group-hover:rotate-45 transition-all flex-shrink-0 ml-2" />
          </a>
        </motion.div>

        {/* Right: Resume & Socials */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, delay: 0.08, ease: EASE }}
          className="flex flex-col gap-4"
        >
          <a
            href="/Dev_Jadav_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="glass-capsule group flex items-center justify-between p-5 md:p-6 !rounded-[24px] bg-accent/5 hover:bg-accent/10 hover:border-accent transition-all duration-500 shadow-neon h-full"
          >
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-accent flex items-center justify-center text-black flex-shrink-0 transition-transform group-hover:scale-110">
                <FileText size={20} />
              </div>
              <div>
                <div className="flex items-center gap-2 mb-0.5">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-accent" />
                  </span>
                  <p className="tech-label !opacity-100 text-accent uppercase">Open for roles</p>
                </div>
                <p className="text-base md:text-lg font-sans font-bold text-foreground uppercase tracking-tighter italic font-serif leading-none">
                  Download Resume
                </p>
              </div>
            </div>
            <ArrowUpRight className="text-accent group-hover:rotate-45 transition-all flex-shrink-0 ml-2" />
          </a>

          <div className="flex gap-4 w-full h-full">
            {SOCIAL_LINKS.map((social) => (
              <a
                key={social.label}
                href={social.link}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 glass-capsule !rounded-[24px] p-5 md:p-6 flex items-center justify-between min-w-0 hover:border-accent hover:bg-white/5 transition-all group"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="text-muted group-hover:text-accent transition-colors flex-shrink-0">
                    <social.Icon size={20} />
                  </span>
                  <span className="tech-label !opacity-85 group-hover:!opacity-100 uppercase truncate transition-opacity">
                    {social.label}
                  </span>
                </div>
                <ArrowUpRight
                  size={14}
                  className="text-zinc-700 group-hover:text-accent group-hover:rotate-45 transition-all flex-shrink-0 ml-1"
                />
              </a>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Impact Report Quick Banner */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.7, delay: 0.14, ease: EASE }}
        className="relative z-10 w-full max-w-4xl mt-4 md:mt-6"
      >
        <a
          href="/impact"
          target="_blank"
          rel="noopener noreferrer"
          className="glass-capsule group flex flex-wrap items-center justify-between gap-4 p-5 md:p-6 !rounded-[24px] border-accent/25 hover:border-accent bg-accent/[0.03] hover:bg-accent/[0.08] transition-all duration-500"
        >
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 md:w-12 md:h-12 rounded-full border border-accent/40 bg-accent/10 flex items-center justify-center text-accent flex-shrink-0 group-hover:bg-accent group-hover:text-black transition-all duration-300">
              <FileBarChart size={19} />
            </div>
            <div>
              <p className="tech-label !opacity-90 uppercase mb-0.5">Interactive Report</p>
              <p className="text-base md:text-lg font-sans font-semibold text-foreground tracking-tight">
                View Q3–Q4 Engineering Impact Report
              </p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-accent px-4 py-1.5 text-xs font-sans font-bold text-black">
            <span>Open Report</span>
            <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </span>
        </a>
      </motion.div>
    </section>
  );
};

export default memo(Contact);
