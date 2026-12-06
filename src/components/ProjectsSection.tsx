"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  Cpu,
  ExternalLink,
  FolderGit2,
  Info,
  Layers,
  Orbit,
  Sparkles,
  X,
} from "lucide-react";
import { PROJECTS, type ProjectItem } from "@/data/portfolio";
import { GitHubIcon } from "./BrandIcons";
import { SectionHeader } from "./SectionHeader";

type CategoryFilter = "All" | ProjectItem["category"];

export function ProjectsSection() {
  const [filter, setFilter] = useState<CategoryFilter>("All");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedProject]);

  const filteredProjects =
    filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <section id="projects" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Projects"
          title="Practical AI, Machine Learning & Software Builds"
          subtitle="Real learning and development projects spanning predictive modeling, FastAPI/Flask backends, and multimodal semantic search."
          icon={<FolderGit2 className="h-3.5 w-3.5 text-cyan-300" aria-hidden="true" />}
        />

        {/* Category Filter */}
        <div
          className="mb-8 flex flex-wrap items-center gap-2"
          role="group"
          aria-label="Filter projects by category"
        >
          {(["All", "AI & ML", "Web & AI", "Data Science"] as const).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              aria-pressed={filter === cat}
              className={`rounded-xl px-4 py-2 text-xs font-semibold transition-all ${
                filter === cat
                  ? "bg-gradient-to-r from-indigo-500 to-cyan-500 text-white shadow-md shadow-indigo-500/25"
                  : "border border-slate-700/70 bg-slate-900/60 text-slate-300 hover:border-indigo-400/50 hover:text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, index) => {
            const isInProgress = project.status === "In Progress / Concept";
            const isExperiment = project.status === "Learning & Experimentation";
            const PreviewIcon =
              project.category === "Data Science"
                ? Orbit
                : project.category === "AI & ML"
                  ? Cpu
                  : Sparkles;

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
                className="glass-panel glass-panel-hover flex flex-col overflow-hidden rounded-3xl"
              >
                {/* Project Cover Image */}
                <div className="relative aspect-video w-full overflow-hidden border-b border-slate-700/50 bg-slate-950">
                  <div
                    role="img"
                    aria-label={project.imageAlt}
                    className="absolute inset-0 flex flex-col items-center justify-center overflow-hidden bg-[radial-gradient(ellipse_at_20%_20%,rgba(99,102,241,0.28),transparent_45%),radial-gradient(ellipse_at_80%_80%,rgba(6,182,212,0.20),transparent_45%),linear-gradient(135deg,#0b1224,#111b35)]"
                  >
                    <div className="absolute inset-0 opacity-25 [background-image:linear-gradient(rgba(148,163,184,0.15)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.15)_1px,transparent_1px)] [background-size:28px_28px]" />
                    <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl border border-cyan-300/30 bg-slate-950/50 text-cyan-200 shadow-[0_0_45px_rgba(6,182,212,0.16)]">
                      <PreviewIcon className="h-8 w-8" aria-hidden="true" />
                    </div>
                    <span className="relative mt-4 max-w-[85%] text-center font-mono text-[10px] font-semibold tracking-[0.24em] text-slate-300/80 uppercase">
                      {project.title}
                    </span>
                    <span className="relative mt-1 font-mono text-[9px] tracking-widest text-cyan-300/70 uppercase">
                      Project Preview
                    </span>
                  </div>
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080D19] via-transparent to-transparent opacity-80" />
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                    <span className="rounded-lg border border-slate-500/35 bg-[#080D19]/80 px-2.5 py-1 font-mono text-[10px] font-semibold tracking-wider text-slate-200 uppercase backdrop-blur-md">
                      {project.category}
                    </span>
                    <span
                      className={`rounded-full border px-2.5 py-1 font-mono text-[10px] font-semibold backdrop-blur-md ${
                        isInProgress
                          ? "border-amber-400/45 bg-amber-500/20 text-amber-200"
                          : isExperiment
                            ? "border-violet-400/45 bg-violet-500/20 text-violet-200"
                            : "border-cyan-400/45 bg-cyan-500/20 text-cyan-200"
                      }`}
                    >
                      {project.status}
                    </span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-xl font-bold text-white">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-cyan-300">
                    {project.tagline}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    {project.overview}
                  </p>

                  {/* Features */}
                  <div className="mt-4">
                    <p className="font-mono text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
                      Key Features
                    </p>
                    <ul className="mt-2 space-y-1.5">
                      {project.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-2 text-xs leading-relaxed text-slate-300"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-indigo-400"
                            aria-hidden="true"
                          />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Tech Stack */}
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-indigo-400/25 bg-indigo-500/10 px-2.5 py-1 font-mono text-[11px] text-indigo-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="mt-6 flex items-center gap-3 border-t border-slate-700/60 pt-4">
                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-600/70 bg-slate-900/75 px-3.5 py-2.5 text-xs font-semibold text-white transition-colors hover:border-indigo-400/70 hover:bg-indigo-500/15"
                      >
                        <GitHubIcon className="h-3.5 w-3.5" />
                        <span>View Repository</span>
                      </a>
                    ) : (
                      <span className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-700/70 bg-slate-900/45 px-3.5 py-2.5 text-center text-[11px] font-medium text-slate-400">
                        <GitHubIcon className="h-3.5 w-3.5" />
                        <span>Repository link pending</span>
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-cyan-400/35 bg-cyan-500/10 px-3.5 py-2.5 text-xs font-semibold text-cyan-200 transition-colors hover:border-cyan-400/75 hover:bg-cyan-500/20"
                    >
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Live Demo Info</span>
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Accessible Project Architecture & Demo Status Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-[90] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="glass-panel relative w-full max-w-lg rounded-3xl p-6 sm:p-7"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              aria-label="Close project details"
              className="absolute top-4 right-4 rounded-lg p-1.5 text-slate-400 hover:bg-white/10 hover:text-white"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>

            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3 py-1 font-mono text-[11px] text-cyan-200">
              <Layers className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{selectedProject.status}</span>
            </div>

            <h3
              id="project-modal-title"
              className="font-display mt-3 text-2xl font-bold text-white"
            >
              {selectedProject.title}
            </h3>
            <p className="mt-1 text-sm text-slate-300">
              {selectedProject.overview}
            </p>

            <div className="mt-5 rounded-2xl border border-amber-400/25 bg-amber-500/10 p-4">
              <div className="flex items-start gap-2.5">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" aria-hidden="true" />
                <div>
                  <p className="font-mono text-xs font-semibold text-amber-200 uppercase">
                    Live Demo & Deployment Status
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-200">
                    {selectedProject.liveDemoNote}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-5">
              <p className="flex items-center gap-2 font-mono text-xs font-semibold text-indigo-300 uppercase">
                <Cpu className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Architecture Highlights</span>
              </p>
              <ul className="mt-2.5 space-y-2">
                {selectedProject.architectureHighlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-xs leading-relaxed text-slate-300"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-wrap justify-end gap-3 border-t border-slate-700/60 pt-4">
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="rounded-xl border border-slate-700 px-4 py-2 text-xs font-semibold text-slate-300 hover:bg-white/5 hover:text-white"
              >
                Close
              </button>
              {selectedProject.githubUrl ? (
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-indigo-500 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-400"
                >
                  <GitHubIcon className="h-3.5 w-3.5" />
                  <span>View Repository</span>
                </a>
              ) : (
                <span className="inline-flex items-center gap-2 rounded-xl border border-slate-700 px-4 py-2 text-xs font-medium text-slate-400">
                  <GitHubIcon className="h-3.5 w-3.5" />
                  <span>Repository link pending</span>
                </span>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
