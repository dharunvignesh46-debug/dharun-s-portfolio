import { Mail, Rocket } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";

export function Footer() {
  return (
    <footer className="border-t border-slate-800/80 bg-[#060A14]/90 py-10 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <div className="flex items-center gap-2">
            <Rocket className="h-4 w-4 text-cyan-400" aria-hidden="true" />
            <span className="font-display text-base font-bold text-white">
              {PROFILE.fullName}
            </span>
          </div>
          <p className="mt-1 text-xs text-slate-400">
            {PROFILE.education.degree} • {PROFILE.education.college} (Class of{" "}
            {PROFILE.education.expectedGraduation})
          </p>
          <p className="mt-1 font-mono text-[11px] text-slate-500">
            © 2026 {PROFILE.fullName}. Built with Next.js, TypeScript, Tailwind CSS, Framer Motion, GSAP & Three.js.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href={PROFILE.contacts.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-800 bg-slate-900/70 px-3.5 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-indigo-400/60 hover:text-white"
          >
            <GitHubIcon className="h-3.5 w-3.5 text-indigo-400" />
            <span>GitHub</span>
          </a>
          <a
            href={PROFILE.contacts.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-800 bg-slate-900/70 px-3.5 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-cyan-400/60 hover:text-white"
          >
            <LinkedInIcon className="h-3.5 w-3.5 text-cyan-400" />
            <span>LinkedIn</span>
          </a>
          <a
            href={`mailto:${PROFILE.contacts.email}`}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-800 bg-slate-900/70 px-3.5 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-violet-400/60 hover:text-white"
          >
            <Mail className="h-3.5 w-3.5 text-violet-400" aria-hidden="true" />
            <span>{PROFILE.contacts.email}</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
