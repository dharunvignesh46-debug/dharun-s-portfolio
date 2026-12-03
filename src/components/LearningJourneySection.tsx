"use client";

import { useState, type KeyboardEvent } from "react";
import { motion } from "framer-motion";
import { Brain, Code, Compass, Cpu, Rocket } from "lucide-react";
import { LEARNING_TRACKS } from "@/data/portfolio";
import { SectionHeader } from "./SectionHeader";

const TRACK_ICONS = {
  "python-ml": Cpu,
  "java-dsa": Code,
  "ai-llm": Brain,
  "space-tech": Rocket,
} as const;

export function LearningJourneySection() {
  const [activeTrackId, setActiveTrackId] = useState<string>(LEARNING_TRACKS[0].id);
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null);

  const activeTrack =
    LEARNING_TRACKS.find((track) => track.id === activeTrackId) ?? LEARNING_TRACKS[0];

  function handleTabKeyDown(e: KeyboardEvent<HTMLButtonElement>, currentIndex: number) {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      const next = LEARNING_TRACKS[(currentIndex + 1) % LEARNING_TRACKS.length];
      setActiveTrackId(next.id);
      setSelectedTopic(null);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      const prev =
        LEARNING_TRACKS[
          (currentIndex - 1 + LEARNING_TRACKS.length) % LEARNING_TRACKS.length
        ];
      setActiveTrackId(prev.id);
      setSelectedTopic(null);
    }
  }

  return (
    <section id="journey" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Learning Journey"
          title="Interactive Skill & Exploration Roadmaps"
          subtitle="Structured learning tracks across Python & Machine Learning, Java & DSA, AI & LLM Engineering, and Space Technology."
          icon={<Compass className="h-3.5 w-3.5 text-cyan-300" aria-hidden="true" />}
        />

        {/* Track Switcher Tabs */}
        <div
          role="tablist"
          aria-label="Learning Journey Tracks"
          className="mb-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4"
        >
          {LEARNING_TRACKS.map((track, idx) => {
            const Icon = TRACK_ICONS[track.id as keyof typeof TRACK_ICONS] ?? Cpu;
            const isSelected = track.id === activeTrack.id;

            return (
              <button
                key={track.id}
                role="tab"
                id={`tab-${track.id}`}
                aria-selected={isSelected}
                aria-controls={`panel-${track.id}`}
                tabIndex={isSelected ? 0 : -1}
                type="button"
                onClick={() => {
                  setActiveTrackId(track.id);
                  setSelectedTopic(null);
                }}
                onKeyDown={(e) => handleTabKeyDown(e, idx)}
                className={`flex items-center gap-3 rounded-2xl border p-4 text-left transition-all ${
                  isSelected
                    ? "border-cyan-400/65 bg-gradient-to-br from-indigo-500/20 via-violet-500/15 to-cyan-500/15 shadow-lg shadow-indigo-500/15"
                    : "border-slate-700/70 bg-slate-900/55 hover:border-indigo-400/45 hover:bg-slate-900/80"
                }`}
              >
                <span
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                    isSelected
                      ? "bg-cyan-500/20 text-cyan-300"
                      : "bg-slate-800 text-slate-400"
                  }`}
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <span className="font-display block text-sm font-bold text-white">
                    {track.title}
                  </span>
                  <span className="font-mono text-[11px] text-slate-400">
                    {track.milestones.length} milestones
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Track Panel */}
        <motion.div
          key={activeTrack.id}
          role="tabpanel"
          id={`panel-${activeTrack.id}`}
          aria-labelledby={`tab-${activeTrack.id}`}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="glass-panel rounded-3xl p-6 sm:p-8"
        >
          <div className="flex flex-col justify-between gap-4 border-b border-slate-700/60 pb-6 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-xs font-semibold tracking-wider text-cyan-300 uppercase">
                {activeTrack.subtitle}
              </p>
              <h3 className="font-display mt-1.5 text-2xl font-bold text-white">
                {activeTrack.title}
              </h3>
              <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-300">
                {activeTrack.summary}
              </p>
            </div>
            <div className="flex flex-wrap gap-2 text-[11px]">
              <span className="rounded-full border border-indigo-400/35 bg-indigo-500/15 px-3 py-1 font-mono text-indigo-200">
                Core Foundation
              </span>
              <span className="rounded-full border border-cyan-400/35 bg-cyan-500/15 px-3 py-1 font-mono text-cyan-200">
                Active Practice
              </span>
              <span className="rounded-full border border-violet-400/35 bg-violet-500/15 px-3 py-1 font-mono text-violet-200">
                Exploring Next
              </span>
            </div>
          </div>

          {/* Interactive Timeline Grid */}
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {activeTrack.milestones.map((milestone, idx) => {
              const isFocused = selectedTopic === milestone.topic;
              const phaseStyle =
                milestone.phase === "Core Foundation"
                  ? "border-indigo-400/35 bg-indigo-500/15 text-indigo-200"
                  : milestone.phase === "Active Practice"
                    ? "border-cyan-400/35 bg-cyan-500/15 text-cyan-200"
                    : "border-violet-400/35 bg-violet-500/15 text-violet-200";

              return (
                <button
                  key={milestone.topic}
                  type="button"
                  onClick={() =>
                    setSelectedTopic(isFocused ? null : milestone.topic)
                  }
                  aria-pressed={isFocused}
                  className={`group flex flex-col justify-between rounded-2xl border p-5 text-left transition-all ${
                    isFocused
                      ? "border-cyan-400 bg-slate-900/90 shadow-lg shadow-cyan-500/15"
                      : "border-slate-700/60 bg-slate-900/50 hover:border-indigo-400/50 hover:bg-slate-900/75"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-bold text-slate-400">
                        STEP {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span
                        className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-medium ${phaseStyle}`}
                      >
                        {milestone.phase}
                      </span>
                    </div>
                    <h4 className="font-display mt-3 text-base font-bold text-white group-hover:text-cyan-300">
                      {milestone.topic}
                    </h4>
                    <p className="mt-2 text-xs leading-relaxed text-slate-300">
                      {milestone.detail}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
