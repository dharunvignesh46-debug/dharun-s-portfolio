"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import {
  ArrowRight,
  Brain,
  Code2,
  Cpu,
  Mail,
  Orbit,
  Rocket,
  Sparkles,
  Terminal,
} from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { usePrefersReducedMotion } from "@/hooks/useClientPreferences";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";
import { ResumeButton } from "./ResumeButton";

export function HeroSection() {
  const containerRef = useRef<HTMLElement>(null);
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState<string>(PROFILE.typingRoles[0]);
  const [isDeleting, setIsDeleting] = useState(false);
  const reducedMotion = usePrefersReducedMotion();

  // Typing animation for roles
  useEffect(() => {
    if (reducedMotion) return;

    const currentRole = PROFILE.typingRoles[roleIndex];
    let timeoutMs = isDeleting ? 35 : 65;

    if (!isDeleting && displayText === currentRole) {
      timeoutMs = 1750;
      const pause = setTimeout(() => setIsDeleting(true), timeoutMs);
      return () => clearTimeout(pause);
    }

    if (isDeleting && displayText === "") {
      const nextStep = setTimeout(() => {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % PROFILE.typingRoles.length);
      }, 150);
      return () => clearTimeout(nextStep);
    }

    const timer = setTimeout(() => {
      const next = isDeleting
        ? currentRole.slice(0, displayText.length - 1)
        : currentRole.slice(0, displayText.length + 1);
      setDisplayText(next);
    }, timeoutMs);

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, roleIndex, reducedMotion]);

  const activeRoleText = reducedMotion ? PROFILE.typingRoles[0] : displayText;

  // GSAP staggered hero entrance & floating tech badges
  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".hero-stagger", {
          y: 26,
          opacity: 0,
          duration: 0.75,
          stagger: 0.1,
          ease: "power3.out",
        });

        gsap.to(".hero-float-icon", {
          y: -12,
          duration: 2.8,
          repeat: -1,
          yoyo: true,
          stagger: 0.35,
          ease: "sine.inOut",
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative flex min-h-screen items-center pt-24 pb-16 sm:pt-28 sm:pb-24"
    >
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left Column: Main Hero Content */}
        <div className="lg:col-span-7">
          <div className="hero-stagger inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-4 py-1.5 font-mono text-xs font-semibold tracking-[0.2em] text-cyan-300 uppercase">
            <Sparkles className="h-3.5 w-3.5 text-cyan-300" aria-hidden="true" />
            <span>{PROFILE.greeting}</span>
          </div>

          <h1 className="hero-stagger font-display mt-5 text-4xl font-extrabold tracking-tight text-white sm:text-6xl lg:text-[4.15rem] lg:leading-[1.06]">
            <span className="text-gradient-aurora">{PROFILE.fullName}</span>
          </h1>

          <div
            className="hero-stagger mt-4 flex min-h-[2.5rem] items-center gap-2 font-mono text-base font-medium text-indigo-300 sm:text-xl"
            aria-live="polite"
          >
            <span className="text-cyan-400">&gt;</span>
            <span>{activeRoleText}</span>
            {!reducedMotion && (
              <span
                aria-hidden="true"
                className="inline-block h-5 w-0.5 animate-pulse bg-cyan-400"
              />
            )}
          </div>

          <p className="hero-stagger mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            {PROFILE.heroDescription}
          </p>

          {/* CTA Buttons */}
          <div className="hero-stagger mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#projects"
              className="group inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 via-violet-500 to-cyan-500 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition-all hover:scale-[1.02] hover:shadow-cyan-500/25"
            >
              <span>Explore My Projects</span>
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>

            <ResumeButton />

            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-indigo-400/35 bg-indigo-500/10 px-6 py-3.5 text-sm font-semibold text-indigo-200 transition-colors hover:border-indigo-400/70 hover:bg-indigo-500/20 hover:text-white"
            >
              <span>Contact Me</span>
            </a>
          </div>

          {/* Clickable Social Profiles */}
          <div className="hero-stagger mt-8 flex flex-wrap items-center gap-4">
            <span className="font-mono text-xs tracking-wider text-slate-400 uppercase">
              Connect:
            </span>
            <div className="flex items-center gap-2.5">
              <a
                href={PROFILE.contacts.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700/70 bg-slate-900/65 px-3.5 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-indigo-400/70 hover:text-white"
              >
                <GitHubIcon className="h-4 w-4 text-indigo-400" />
                <span>GitHub</span>
              </a>
              <a
                href={PROFILE.contacts.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700/70 bg-slate-900/65 px-3.5 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-cyan-400/70 hover:text-white"
              >
                <LinkedInIcon className="h-4 w-4 text-cyan-400" />
                <span>LinkedIn</span>
              </a>
              <a
                href={`mailto:${PROFILE.contacts.email}`}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700/70 bg-slate-900/65 px-3.5 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-violet-400/70 hover:text-white"
              >
                <Mail className="h-4 w-4 text-violet-400" aria-hidden="true" />
                <span>Email</span>
              </a>
            </div>
          </div>
        </div>

        {/* Right Column: Futuristic Orbital HUD & Floating Tech Icons */}
        <div className="hero-stagger relative lg:col-span-5">
          {/* Floating decorative tech icons */}
          <div
            aria-hidden="true"
            className="hero-float-icon absolute -top-5 -left-3 z-20 hidden rounded-2xl border border-indigo-400/35 bg-[#0D1426]/90 p-3 text-indigo-300 shadow-xl backdrop-blur-md sm:flex"
          >
            <Brain className="h-5 w-5" />
          </div>
          <div
            aria-hidden="true"
            className="hero-float-icon absolute -top-4 right-4 z-20 hidden rounded-2xl border border-cyan-400/35 bg-[#0D1426]/90 p-3 text-cyan-300 shadow-xl backdrop-blur-md sm:flex"
          >
            <Rocket className="h-5 w-5" />
          </div>
          <div
            aria-hidden="true"
            className="hero-float-icon absolute -bottom-5 left-8 z-20 hidden rounded-2xl border border-violet-400/35 bg-[#0D1426]/90 p-3 text-violet-300 shadow-xl backdrop-blur-md sm:flex"
          >
            <Code2 className="h-5 w-5" />
          </div>
          <div
            aria-hidden="true"
            className="hero-float-icon absolute right-2 -bottom-4 z-20 hidden rounded-2xl border border-cyan-400/35 bg-[#0D1426]/90 p-3 text-cyan-300 shadow-xl backdrop-blur-md sm:flex"
          >
            <Orbit className="h-5 w-5" />
          </div>

          <div className="glass-panel relative overflow-hidden rounded-3xl p-6 sm:p-8">
            <div className="pointer-events-none absolute -top-24 -right-24 h-56 w-56 rounded-full bg-indigo-500/20 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 -left-24 h-56 w-56 rounded-full bg-cyan-500/15 blur-3xl" />

            <div className="flex items-center justify-between border-b border-slate-700/50 pb-4">
              <div className="flex items-center gap-2">
                <Terminal className="h-4 w-4 text-cyan-400" aria-hidden="true" />
                <span className="font-mono text-xs font-semibold tracking-wider text-slate-300 uppercase">
                  Mission Profile
                </span>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] text-emerald-300">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                {PROFILE.education.currentYear} • Expected Graduation {PROFILE.education.expectedGraduation}
              </span>
            </div>

            <div className="mt-5 space-y-4">
              <div className="rounded-2xl border border-slate-700/50 bg-slate-900/55 p-4">
                <p className="font-mono text-[11px] tracking-wider text-cyan-300 uppercase">
                  Academic Track
                </p>
                <p className="mt-1 text-sm font-semibold text-white">
                  {PROFILE.education.degree}
                </p>
                <p className="mt-0.5 text-xs text-slate-400">
                  {PROFILE.education.college}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="rounded-2xl border border-slate-700/50 bg-slate-900/55 p-4">
                  <div className="flex items-center gap-2 text-indigo-300">
                    <Cpu className="h-4 w-4" aria-hidden="true" />
                    <span className="font-mono text-[11px] uppercase">Core Stack</span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                    Python, Java DSA, FastAPI, Flask, Scikit-learn, Pandas
                  </p>
                </div>
                <div className="rounded-2xl border border-slate-700/50 bg-slate-900/55 p-4">
                  <div className="flex items-center gap-2 text-violet-300">
                    <Orbit className="h-4 w-4" aria-hidden="true" />
                    <span className="font-mono text-[11px] uppercase">Targets</span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                    GATE 2028 • AI/ML Engineering • Space Technology
                  </p>
                </div>
              </div>

              <div className="rounded-2xl border border-indigo-400/20 bg-gradient-to-r from-indigo-500/10 via-violet-500/10 to-cyan-500/10 p-4">
                <p className="font-mono text-[11px] tracking-wider text-indigo-300 uppercase">
                  North Star
                </p>
                <p className="mt-1 text-xs leading-relaxed text-slate-200">
                  Combining Artificial Intelligence, Software Engineering, and Aerospace principles to build intelligent systems for Earth and beyond.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
