"use client";

import { motion } from "framer-motion";
import { Compass, Layers, Target, UserCheck } from "lucide-react";
import { ABOUT_CONTENT, PROFILE } from "@/data/portfolio";
import { SectionHeader } from "./SectionHeader";

export function AboutSection() {
  return (
    <section id="about" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="About Me"
          title={ABOUT_CONTENT.heading}
          subtitle="Bridging Computer Science fundamentals, practical Machine Learning projects, and a long-term ambition in Space Technology."
          icon={<UserCheck className="h-3.5 w-3.5 text-cyan-300" aria-hidden="true" />}
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Narrative + Three Dimensions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="glass-panel rounded-3xl p-6 sm:p-8 lg:col-span-7"
          >
            <div className="space-y-4 text-base leading-relaxed text-slate-300">
              {ABOUT_CONTENT.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8 border-t border-slate-700/60 pt-6">
              <div className="mb-4 flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-cyan-300 uppercase">
                <Layers className="h-4 w-4" aria-hidden="true" />
                <span>Three Core Dimensions</span>
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                {ABOUT_CONTENT.dimensions.map((dim) => (
                  <div
                    key={dim.index}
                    className="rounded-2xl border border-slate-700/60 bg-slate-900/60 p-4 transition-colors hover:border-indigo-400/50"
                  >
                    <span className="font-mono text-xs font-bold text-indigo-400">
                      {dim.index}
                    </span>
                    <h3 className="font-display mt-1.5 text-sm font-semibold text-white">
                      {dim.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                      {dim.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Identity & Career Goals */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: 0.1 }}
              className="glass-panel rounded-3xl p-6"
            >
              <div className="mb-4 flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-indigo-300 uppercase">
                <Compass className="h-4 w-4 text-indigo-400" aria-hidden="true" />
                <span>Professional Identity</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {PROFILE.identities.map((identity) => (
                  <span
                    key={identity}
                    className="rounded-full border border-indigo-400/25 bg-indigo-500/10 px-3 py-1.5 text-xs font-medium text-indigo-100"
                  >
                    {identity}
                  </span>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: 0.2 }}
              className="glass-panel rounded-3xl p-6"
            >
              <div className="mb-4 flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-cyan-300 uppercase">
                <Target className="h-4 w-4 text-cyan-400" aria-hidden="true" />
                <span>Career Goals & Aspirations</span>
              </div>
              <ul className="space-y-2.5">
                {PROFILE.careerGoals.map((goal) => (
                  <li
                    key={goal}
                    className="flex items-start gap-2.5 text-sm text-slate-300"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-indigo-400 to-cyan-400"
                    />
                    <span>{goal}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
