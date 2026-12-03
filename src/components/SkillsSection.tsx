"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  BrainCircuit,
  Code2,
  Cpu,
  Globe,
  Layers,
  Sparkles,
  Wrench,
} from "lucide-react";
import { SKILL_CATEGORIES, type SkillCategory } from "@/data/portfolio";
import { SectionHeader } from "./SectionHeader";

const ICON_MAP: Record<SkillCategory["iconName"], typeof Code2> = {
  Code2,
  BrainCircuit,
  Sparkles,
  Globe,
  Cpu,
  Wrench,
};

type StatusFilter = "all" | "current" | "learning";

export function SkillsSection() {
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const visibleCategories = SKILL_CATEGORIES.filter(
    (cat) => activeCategory === "all" || cat.id === activeCategory
  );

  return (
    <section id="skills" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Technical Skills"
          title="Current Toolkit & Active Learning Stack"
          subtitle="Clear distinction between skills I actively build with today and technologies I am currently learning — with zero inflated proficiency scores."
          icon={<Layers className="h-3.5 w-3.5 text-cyan-300" aria-hidden="true" />}
        />

        {/* Legend & Filters */}
        <div className="mb-8 flex flex-col justify-between gap-4 rounded-2xl border border-slate-800 bg-slate-900/50 p-4 backdrop-blur-md lg:flex-row lg:items-center">
          {/* Status Filter Buttons */}
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter skills by learning status">
            <span className="mr-1 font-mono text-xs text-slate-400 uppercase">
              Status:
            </span>
            {(
              [
                { id: "all", label: "All" },
                { id: "current", label: "Current Skills" },
                { id: "learning", label: "Currently Learning" },
              ] as const
            ).map((option) => (
              <button
                key={option.id}
                type="button"
                onClick={() => setStatusFilter(option.id)}
                aria-pressed={statusFilter === option.id}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                  statusFilter === option.id
                    ? "bg-indigo-500 text-white shadow-sm shadow-indigo-500/40"
                    : "border border-slate-700/70 bg-slate-900/60 text-slate-300 hover:border-indigo-400/50 hover:text-white"
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter skills by category">
            <button
              type="button"
              onClick={() => setActiveCategory("all")}
              aria-pressed={activeCategory === "all"}
              className={`rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors ${
                activeCategory === "all"
                  ? "bg-cyan-500/20 text-cyan-200 ring-1 ring-cyan-400/50"
                  : "text-slate-400 hover:bg-white/5 hover:text-white"
              }`}
            >
              All Domains
            </button>
            {SKILL_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                aria-pressed={activeCategory === cat.id}
                className={`rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors ${
                  activeCategory === cat.id
                    ? "bg-cyan-500/20 text-cyan-200 ring-1 ring-cyan-400/50"
                    : "text-slate-400 hover:bg-white/5 hover:text-white"
                }`}
              >
                {cat.title}
              </button>
            ))}
          </div>
        </div>

        {/* Status Legend */}
        <div className="mb-6 flex flex-wrap items-center gap-5 text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-indigo-400" aria-hidden="true" />
            <span>Current Skill (Applied in projects & coursework)</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-cyan-400" aria-hidden="true" />
            <span>Currently Learning (Active study & exploration)</span>
          </div>
        </div>

        {/* Category Cards Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleCategories.map((category, index) => {
            const Icon = ICON_MAP[category.iconName];
            const filteredSkills = category.skills.filter(
              (skill) => statusFilter === "all" || skill.status === statusFilter
            );

            if (filteredSkills.length === 0) return null;

            return (
              <motion.article
                key={category.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: index * 0.05 }}
                className="glass-panel glass-panel-hover flex flex-col rounded-3xl p-6"
              >
                <div className="flex items-start gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-indigo-400/30 bg-indigo-500/15 text-indigo-300">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold text-white">
                      {category.title}
                    </h3>
                    <p className="mt-0.5 text-xs leading-relaxed text-slate-400">
                      {category.subtitle}
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {filteredSkills.map((skill) => {
                    const isLearning = skill.status === "learning";
                    return (
                      <span
                        key={skill.name}
                        className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-medium ${
                          isLearning
                            ? "border-cyan-400/35 bg-cyan-500/10 text-cyan-100"
                            : "border-indigo-400/30 bg-indigo-500/10 text-slate-100"
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className={`h-1.5 w-1.5 rounded-full ${
                            isLearning ? "bg-cyan-400" : "bg-indigo-400"
                          }`}
                        />
                        <span>{skill.name}</span>
                        {isLearning && (
                          <span className="ml-0.5 rounded bg-cyan-400/20 px-1.5 py-0.5 font-mono text-[10px] text-cyan-300">
                            Learning
                          </span>
                        )}
                      </span>
                    );
                  })}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
