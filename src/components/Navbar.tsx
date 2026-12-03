"use client";

import { useEffect, useState } from "react";
import { Mail, Menu, Rocket, X } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Education", href: "#education" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Space Tech", href: "#space" },
  { label: "Journey", href: "#journey" },
  { label: "Contact", href: "#contact" },
] as const;

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-slate-400/15 bg-[#080D19]/80 shadow-lg shadow-black/30 backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8"
      >
        <a
          href="#hero"
          className="group flex items-center gap-2.5 rounded-lg py-1 focus-visible:outline-cyan-400"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-indigo-400/35 bg-gradient-to-br from-indigo-500/25 via-violet-500/20 to-cyan-500/25 text-cyan-300 shadow-inner transition-transform duration-300 group-hover:scale-105">
            <Rocket className="h-4 w-4" aria-hidden="true" />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="font-display text-sm font-bold tracking-wide text-white sm:text-base">
              Dharun Vignesh <span className="text-cyan-400">P S</span>
            </span>
            <span className="font-mono text-[10px] tracking-widest text-slate-400 uppercase">
              AI • ML • Space Tech
            </span>
          </span>
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="rounded-lg px-3 py-2 text-sm font-medium text-slate-300 transition-colors hover:bg-white/5 hover:text-white"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-2 sm:flex">
          <a
            href={PROFILE.contacts.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub Profile"
            className="rounded-lg border border-slate-700/70 bg-slate-900/60 p-2 text-slate-300 transition-colors hover:border-indigo-400/60 hover:text-white"
          >
            <GitHubIcon className="h-4 w-4" />
          </a>
          <a
            href={PROFILE.contacts.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn Profile"
            className="rounded-lg border border-slate-700/70 bg-slate-900/60 p-2 text-slate-300 transition-colors hover:border-cyan-400/60 hover:text-cyan-300"
          >
            <LinkedInIcon className="h-4 w-4" />
          </a>
          <a
            href={`mailto:${PROFILE.contacts.email}`}
            aria-label="Send Email to Dharun Vignesh P S"
            className="rounded-lg border border-slate-700/70 bg-slate-900/60 p-2 text-slate-300 transition-colors hover:border-violet-400/60 hover:text-violet-300"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href="#contact"
            className="ml-1 rounded-xl bg-gradient-to-r from-indigo-500 via-violet-500 to-cyan-500 px-4 py-2 text-xs font-semibold tracking-wide text-white shadow-md shadow-indigo-500/25 transition-opacity hover:opacity-90"
          >
            Connect
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex items-center justify-center rounded-lg border border-slate-700/80 bg-slate-900/70 p-2 text-slate-200 hover:border-cyan-400/50 lg:hidden"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </nav>

      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-slate-800 bg-[#080D19]/95 px-4 pt-3 pb-5 backdrop-blur-xl lg:hidden"
        >
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-lg px-3 py-2.5 text-sm font-medium text-slate-200 hover:bg-indigo-500/15 hover:text-white"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex items-center gap-3 border-t border-slate-800 pt-4">
            <a
              href={PROFILE.contacts.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 rounded-lg border border-slate-700/70 px-3 py-2 text-xs font-medium text-slate-200"
            >
              <GitHubIcon className="h-4 w-4" /> GitHub
            </a>
            <a
              href={PROFILE.contacts.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 rounded-lg border border-slate-700/70 px-3 py-2 text-xs font-medium text-slate-200"
            >
              <LinkedInIcon className="h-4 w-4" /> LinkedIn
            </a>
            <a
              href={`mailto:${PROFILE.contacts.email}`}
              className="flex items-center gap-1.5 rounded-lg border border-slate-700/70 px-3 py-2 text-xs font-medium text-slate-200"
            >
              <Mail className="h-4 w-4" aria-hidden="true" /> Email
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
