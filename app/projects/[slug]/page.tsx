"use client";
import React, { use, memo } from "react";
import { motion } from "framer-motion";
import { projects } from "@/data/projects";
import { notFound } from "next/navigation";
import SectionHolder from "@/components/ui/section-holder";
import { Github, Globe, Calendar, Cpu, ArrowLeft, ArrowUpRight, Info, FileBarChart } from "lucide-react";
import Link from "next/link";
import { ProjectMedia } from "@/components/ui/project-media";

const EASE = [0.16, 1, 0.3, 1] as const;

function ProjectPageComponent({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const project = projects.find((p) => p.slug === slug);

  if (!project) notFound();

  const titleParts = project.title.split(" ");
  const mainTitle = titleParts[0];
  const spanTitle = titleParts.length > 1 ? titleParts.slice(1).join(" ") : "";

  return (
    <main className="relative min-h-screen bg-background overflow-x-clip">
      {/* Subtle top ambient aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[640px] h-[300px] rounded-full bg-accent/[0.05] blur-[120px]"
      />

      <SectionHolder>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* LEFT SIDE: Sticky Header + Media */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE }}
            className="lg:sticky lg:top-24 flex flex-col gap-10"
          >
            <header className="flex flex-col items-start text-left">
              <Link
                href="/#projects"
                className="flex items-center gap-2 tech-label !opacity-100 hover:text-accent transition-colors group mb-8"
              >
                <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
                <span>Back to Projects</span>
              </Link>

              <h1 className="section-title !justify-start !text-left !mb-0 !max-w-none !mx-0">
                {mainTitle} {spanTitle && <span>{spanTitle}</span>}
              </h1>

              <div className="mt-6 max-w-lg">
                <p className="sub-description text-left">{project.description}</p>
              </div>
            </header>

            <ProjectMedia
              title={project.title}
              image={project.image}
              timeline={project.timeline}
              slug={project.slug}
            />
          </motion.div>

          {/* RIGHT SIDE: Scrollable Technical Dossier */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.12, ease: EASE }}
            className="flex flex-col gap-6 pt-0 lg:pt-16"
          >
            {/* 0. Key Metrics Bento */}
            {project.metrics && project.metrics.length > 0 && (
              <div className="grid grid-cols-3 gap-3">
                {project.metrics.map((metric, idx) => (
                  <motion.div
                    key={metric.label}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.55, delay: 0.16 + idx * 0.06, ease: EASE }}
                    className="glass-capsule !rounded-[20px] p-4 md:p-5 text-center border-white/10"
                  >
                    <p className="font-sans font-bold text-xl md:text-2xl text-accent tracking-tight tabular-nums">
                      {metric.value}
                    </p>
                    <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted mt-1.5">
                      {metric.label}
                    </p>
                  </motion.div>
                ))}
              </div>
            )}

            {/* 1. Action Links: Impact Report, Live Demo & Source Code */}
            {(project?.reportLink || project?.liveLink || project?.github) && (
              <div className="flex flex-col md:flex-row gap-3">
                {project?.reportLink && (
                  <a
                    href={project.reportLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 glass-capsule !rounded-[20px] p-4 flex items-center justify-between group bg-accent/10 border-accent/40 hover:bg-accent/15 hover:border-accent shadow-neon transition-all"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center text-black flex-shrink-0 transition-transform group-hover:scale-105">
                        <FileBarChart size={18} />
                      </div>
                      <div>
                        <p className="tech-label !opacity-100 text-accent text-[9px] uppercase">
                          Engineering Report
                        </p>
                        <p className="text-sm font-bold text-white tracking-tight">
                          {project.reportLabel || "View Q3–Q4 Impact Report"}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight
                      size={18}
                      className="text-accent group-hover:rotate-45 transition-all flex-shrink-0"
                    />
                  </a>
                )}

                {project?.liveLink && (
                  <a
                    href={project.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 glass-capsule !rounded-[20px] p-4 flex items-center justify-between group hover:border-accent transition-all"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-zinc-900 flex items-center justify-center text-muted group-hover:text-accent transition-colors">
                        <Globe size={18} />
                      </div>
                      <div>
                        <p className="tech-label !opacity-40 text-[9px] lowercase">Product</p>
                        <p className="text-sm font-bold text-white uppercase tracking-tight">Live Demo</p>
                      </div>
                    </div>
                    <ArrowUpRight
                      size={16}
                      className="text-zinc-800 group-hover:text-accent group-hover:rotate-45 transition-all"
                    />
                  </a>
                )}

                {project?.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 glass-capsule !rounded-[20px] p-4 flex items-center justify-between group hover:border-accent transition-all"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-zinc-900 flex items-center justify-center text-muted group-hover:text-accent transition-colors">
                        <Github size={18} />
                      </div>
                      <div>
                        <p className="tech-label !opacity-40 text-[9px] lowercase">Source</p>
                        <p className="text-sm font-bold text-white uppercase tracking-tight">GitHub</p>
                      </div>
                    </div>
                    <ArrowUpRight
                      size={16}
                      className="text-zinc-800 group-hover:text-accent group-hover:rotate-45 transition-all"
                    />
                  </a>
                )}
              </div>
            )}

            {/* 2. Timeline Metadata */}
            <div className="glass-capsule !rounded-[24px] p-6 flex items-center justify-between h-auto">
              <div className="flex items-center gap-3">
                <Calendar size={18} className="text-accent" />
                <span className="tech-label !opacity-100">Project Period</span>
              </div>
              <p className="text-base font-sans font-bold text-white uppercase tracking-tight">
                {project.timeline}
              </p>
            </div>

            {/* 3. Technical Stack */}
            <div className="glass-capsule !rounded-[24px] p-6 h-auto">
              <div className="flex items-center gap-3 mb-6">
                <Cpu size={18} className="text-accent" />
                <span className="tech-label !opacity-100">Technical Stack</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {project.tools.map((tool) => (
                  <span
                    key={tool}
                    className="px-3 py-1.5 text-[10px] uppercase tracking-widest border border-white/10 rounded-full bg-white/5 text-zinc-300 hover:border-accent/40 hover:text-accent transition-colors"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>

            {/* 4. Deep Dive / Implementation Narrative */}
            <div className="glass-capsule !rounded-[24px] p-8 h-auto">
              <div className="flex items-center gap-3 mb-6">
                <Info size={18} className="text-accent" />
                <span className="tech-label !opacity-100">Deep Dive</span>
              </div>
              <div className="prose prose-invert max-w-none text-zinc-300 font-serif italic text-lg leading-relaxed space-y-5">
                {(project.content || project.description).split("\n\n").map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </SectionHolder>
    </main>
  );
}

const ProjectPage = memo(ProjectPageComponent);
ProjectPage.displayName = "ProjectPage";

export default ProjectPage;
