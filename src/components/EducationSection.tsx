"use client";

import { motion } from "framer-motion";
import { Award, BookOpen, Calendar, GraduationCap, Target } from "lucide-react";
import {
  ACADEMIC_TIMELINE,
  GATE_2028_SUBJECTS,
  PROFILE,
} from "@/data/portfolio";
import { SectionHeader } from "./SectionHeader";

export function EducationSection() {
  return (
    <section id="education" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Education & GATE 2028 Target"
          title="Academic Foundation & Technical Milestones"
          subtitle="Building strong Computer Science and AI/ML fundamentals alongside structured preparation toward GATE 2028."
          icon={<GraduationCap className="h-3.5 w-3.5 text-cyan-300" aria-hidden="true" />}
        />

        {/* Degree Overview Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="glass-panel mb-10 rounded-3xl p-6 sm:p-8"
        >
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-indigo-400/30 bg-indigo-500/15 px-3 py-1 font-mono text-xs text-indigo-200">
                <GraduationCap className="h-3.5 w-3.5 text-cyan-300" aria-hidden="true" />
                <span>Undergraduate Degree</span>
              </div>
              <h3 className="font-display mt-3 text-2xl font-bold text-white sm:text-3xl">
                {PROFILE.education.college}
              </h3>
              <p className="mt-1.5 text-base font-medium text-cyan-300">
                {PROFILE.education.fullDegree}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:flex sm:gap-4">
              <div className="rounded-2xl border border-slate-700/70 bg-slate-900/70 px-4 py-3">
                <div className="flex items-center gap-1.5 font-mono text-[11px] text-slate-400 uppercase">
                  <BookOpen className="h-3.5 w-3.5 text-indigo-400" aria-hidden="true" />
                  <span>Current Year</span>
                </div>
                <p className="font-display mt-1 text-lg font-bold text-white">
                  {PROFILE.education.currentYear}
                </p>
              </div>
              <div className="rounded-2xl border border-slate-700/70 bg-slate-900/70 px-4 py-3">
                <div className="flex items-center gap-1.5 font-mono text-[11px] text-slate-400 uppercase">
                  <Calendar className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
                  <span>Expected Grad</span>
                </div>
                <p className="font-display mt-1 text-lg font-bold text-white">
                  {PROFILE.education.expectedGraduation}
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Academic Timeline */}
          <div className="lg:col-span-7">
            <h3 className="font-display mb-5 flex items-center gap-2 text-lg font-semibold text-white">
              <Award className="h-5 w-5 text-indigo-400" aria-hidden="true" />
              <span>Academic Timeline & Learning Highlights</span>
            </h3>

            <div className="relative space-y-5 border-l border-indigo-500/30 pl-6">
              {ACADEMIC_TIMELINE.map((item, index) => {
                const isActive = item.status === "In Progress";
                return (
                  <motion.article
                    key={item.period}
                    initial={{ opacity: 0, x: -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.45, delay: index * 0.08 }}
                    className="glass-panel glass-panel-hover relative rounded-2xl p-5"
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute top-6 -left-[31px] h-3.5 w-3.5 rounded-full border-2 border-[#080D19] ${
                        isActive
                          ? "bg-cyan-400 shadow-[0_0_12px_rgba(6,182,212,0.85)]"
                          : item.status === "Completed"
                            ? "bg-indigo-400"
                            : "bg-slate-600"
                      }`}
                    />
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-xs font-semibold text-cyan-300">
                        {item.period}
                      </span>
                      <span
                        className={`rounded-full px-2.5 py-0.5 font-mono text-[11px] font-medium ${
                          isActive
                            ? "border border-cyan-400/40 bg-cyan-500/15 text-cyan-200"
                            : item.status === "Completed"
                              ? "border border-indigo-400/35 bg-indigo-500/15 text-indigo-200"
                              : "border border-slate-600/60 bg-slate-800/70 text-slate-300"
                        }`}
                      >
                        {item.status}
                      </span>
                    </div>
                    <h4 className="font-display mt-2 text-base font-bold text-white">
                      {item.title}
                    </h4>
                    <ul className="mt-2.5 space-y-1.5">
                      {item.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="flex items-start gap-2 text-sm text-slate-300"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1 w-1 shrink-0 rounded-full bg-indigo-400"
                          />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.article>
                );
              })}
            </div>
          </div>

          {/* GATE 2028 Target Preparation */}
          <motion.aside
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="glass-panel rounded-3xl p-6 sm:p-7 lg:col-span-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-violet-300 uppercase">
                <Target className="h-4 w-4 text-violet-400" aria-hidden="true" />
                <span>GATE 2028 Preparation</span>
              </div>
              <span className="rounded-full border border-amber-400/35 bg-amber-500/10 px-2.5 py-0.5 font-mono text-[11px] text-amber-200">
                Target Goal • In Progress
              </span>
            </div>

            <h3 className="font-display mt-3 text-xl font-bold text-white">
              Core Computer Science Syllabus Focus
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              GATE 2028 is an active preparation target alongside my B.E. coursework — not an achieved qualification. My goal is to master core CS theory and problem solving across all 11 areas:
            </p>

            <ul className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
              {GATE_2028_SUBJECTS.map((subject, idx) => (
                <li
                  key={subject}
                  className="flex items-center gap-3 rounded-xl border border-slate-700/60 bg-slate-900/55 px-3.5 py-2.5 text-sm text-slate-200 transition-colors hover:border-violet-400/50"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-violet-500/15 font-mono text-[11px] font-semibold text-violet-300">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span>{subject}</span>
                </li>
              ))}
            </ul>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
