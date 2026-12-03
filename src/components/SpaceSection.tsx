"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Compass, Orbit, Rocket, Satellite } from "lucide-react";
import {
  ASPIRATIONAL_SPACE_AGENCIES,
  SPACE_INTERESTS,
  SPACE_VISION,
} from "@/data/portfolio";
import { SectionHeader } from "./SectionHeader";

export function SpaceSection() {
  return (
    <section id="space" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Space Technology & Aerospace Vision"
          title="From Computer Science to the Future of Space Exploration."
          subtitle="Exploring how Artificial Intelligence, autonomous software systems, and aerospace engineering intersect to shape humanity's future in space."
          icon={<Rocket className="h-3.5 w-3.5 text-cyan-300" aria-hidden="true" />}
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Interests + Long-Term Vision */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="glass-panel flex flex-col justify-between rounded-3xl p-6 sm:p-8 lg:col-span-5"
          >
            <div>
              <div className="flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-cyan-300 uppercase">
                <Satellite className="h-4 w-4 text-cyan-400" aria-hidden="true" />
                <span>Areas of Space Interest</span>
              </div>

              <div className="mt-5 flex flex-wrap gap-2.5">
                {SPACE_INTERESTS.map((interest) => (
                  <span
                    key={interest}
                    className="rounded-xl border border-cyan-400/25 bg-cyan-500/10 px-3.5 py-2 text-xs font-medium text-cyan-100 transition-colors hover:border-cyan-400/60"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>

            <blockquote className="mt-8 rounded-2xl border border-indigo-400/25 bg-gradient-to-br from-indigo-500/15 via-violet-500/10 to-cyan-500/15 p-5">
              <div className="mb-2 flex items-center gap-2 font-mono text-[11px] font-semibold tracking-wider text-indigo-300 uppercase">
                <Orbit className="h-3.5 w-3.5 text-indigo-300" aria-hidden="true" />
                <span>Long-Term Vision</span>
              </div>
              <p className="text-sm leading-relaxed text-slate-100 italic">
                &ldquo;{SPACE_VISION}&rdquo;
              </p>
            </blockquote>
          </motion.div>

          {/* Aspirational Space Organization Cards */}
          <div className="lg:col-span-7">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-violet-400/25 bg-violet-500/10 px-4 py-3">
              <div className="flex items-center gap-2 text-xs font-medium text-violet-100">
                <Compass className="h-4 w-4 shrink-0 text-violet-300" aria-hidden="true" />
                <span>
                  <strong>Career Aspirations:</strong> These organizations inspire my long-term goals and represent future targets — not current or past employment relationships.
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {ASPIRATIONAL_SPACE_AGENCIES.map((agency, index) => (
                <motion.a
                  key={agency.name}
                  href={agency.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className="glass-panel glass-panel-hover group flex flex-col justify-between rounded-2xl p-5"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display text-xl font-extrabold tracking-tight text-white group-hover:text-cyan-300">
                        {agency.name}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full border border-indigo-400/30 bg-indigo-500/15 px-2.5 py-0.5 font-mono text-[10px] text-indigo-200">
                        Aspirational
                        <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                      </span>
                    </div>
                    <p className="mt-1 text-xs font-medium text-cyan-300">
                      {agency.fullName}
                    </p>
                    <p className="mt-2.5 text-xs leading-relaxed text-slate-300">
                      {agency.focus}
                    </p>
                  </div>
                  <div className="mt-4 border-t border-slate-700/50 pt-2.5 font-mono text-[11px] text-slate-400">
                    Region: {agency.region}
                  </div>
                </motion.a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
