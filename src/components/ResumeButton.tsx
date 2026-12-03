"use client";

import { useEffect, useState } from "react";
import { Download, FileText, Mail, X } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";

export function ResumeButton({ className = "" }: { className?: string }) {
  const [checking, setChecking] = useState(false);
  const [showPendingModal, setShowPendingModal] = useState(false);

  useEffect(() => {
    if (!showPendingModal) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setShowPendingModal(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [showPendingModal]);

  async function handleResumeClick() {
    setChecking(true);
    try {
      const response = await fetch(PROFILE.contacts.resumePath, { method: "HEAD" });
      if (response.ok) {
        const link = document.createElement("a");
        link.href = PROFILE.contacts.resumePath;
        link.download = "Dharun_Vignesh_PS_Resume.pdf";
        document.body.appendChild(link);
        link.click();
        link.remove();
        return;
      }
      setShowPendingModal(true);
    } catch {
      setShowPendingModal(true);
    } finally {
      setChecking(false);
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={handleResumeClick}
        disabled={checking}
        className={`inline-flex items-center justify-center gap-2 rounded-xl border border-slate-600/70 bg-slate-900/75 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition-all hover:border-cyan-400/70 hover:bg-slate-800/80 disabled:opacity-60 ${className}`}
      >
        <Download className="h-4 w-4 text-cyan-400" aria-hidden="true" />
        <span>{checking ? "Checking Resume..." : "Download Resume"}</span>
      </button>

      {showPendingModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
          className="fixed inset-0 z-[90] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          onClick={() => setShowPendingModal(false)}
        >
          <div
            className="glass-panel relative w-full max-w-md rounded-2xl p-6 text-left"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setShowPendingModal(false)}
              aria-label="Close resume notice"
              className="absolute top-4 right-4 rounded-lg p-1.5 text-slate-400 hover:bg-white/10 hover:text-white"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>

            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl border border-indigo-400/30 bg-indigo-500/15 text-indigo-300">
              <FileText className="h-5 w-5" aria-hidden="true" />
            </div>

            <h3
              id="resume-modal-title"
              className="font-display text-lg font-bold text-white"
            >
              Resume PDF Coming Soon
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              The downloadable resume file has not been uploaded to{" "}
              <code className="rounded bg-slate-800 px-1.5 py-0.5 font-mono text-xs text-cyan-300">
                /public/resume.pdf
              </code>{" "}
              yet. In the meantime, you can explore my profile or request my resume directly:
            </p>

            <div className="mt-5 flex flex-wrap gap-2.5">
              <a
                href={`mailto:${PROFILE.contacts.email}?subject=Resume%20Request%20-%20Dharun%20Vignesh%20P%20S`}
                className="inline-flex items-center gap-2 rounded-xl bg-indigo-500 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-400"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" /> Request via Email
              </a>
              <a
                href={PROFILE.contacts.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/80 px-4 py-2 text-xs font-semibold text-slate-200 hover:border-cyan-400/60"
              >
                <LinkedInIcon className="h-3.5 w-3.5 text-cyan-400" /> LinkedIn
              </a>
              <a
                href={PROFILE.contacts.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/80 px-4 py-2 text-xs font-semibold text-slate-200 hover:border-indigo-400/60"
              >
                <GitHubIcon className="h-3.5 w-3.5" /> GitHub
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
