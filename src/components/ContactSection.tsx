"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import {
  AlertCircle,
  CheckCircle2,
  Copy,
  Mail,
  Send,
} from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";
import { SectionHeader } from "./SectionHeader";

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
  website: string; // honeypot
}

interface FieldErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const INITIAL_FORM: FormState = {
  name: "",
  email: "",
  subject: "",
  message: "",
  website: "",
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function ContactSection() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{
    type: "success" | "error";
    text: string;
    deliveryMode?: string;
  } | null>(null);

  function validateClient(values: FormState): FieldErrors {
    const errors: FieldErrors = {};
    if (values.name.trim().length < 2) {
      errors.name = "Please enter your name (at least 2 characters).";
    }
    if (!EMAIL_REGEX.test(values.email.trim())) {
      errors.email = "Please enter a valid email address.";
    }
    if (values.subject.trim().length < 3) {
      errors.subject = "Please enter a subject (at least 3 characters).";
    }
    if (values.message.trim().length < 10) {
      errors.message = "Please write a message of at least 10 characters.";
    }
    return errors;
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatusMessage(null);

    const clientErrors = validateClient(form);
    setFieldErrors(clientErrors);
    if (Object.keys(clientErrors).length > 0) {
      setStatusMessage({
        type: "error",
        text: "Please check the highlighted fields before sending.",
      });
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = (await response.json()) as {
        ok?: boolean;
        error?: string;
        message?: string;
        deliveryMode?: string;
        fieldErrors?: FieldErrors;
      };

      if (!response.ok || !data.ok) {
        if (data.fieldErrors) setFieldErrors(data.fieldErrors);
        setStatusMessage({
          type: "error",
          text: data.error || "Unable to submit your message right now.",
        });
        return;
      }

      setStatusMessage({
        type: "success",
        text: data.message || "Thank you! Your message has been submitted.",
        deliveryMode: data.deliveryMode,
      });
      setForm(INITIAL_FORM);
      setFieldErrors({});
    } catch {
      setStatusMessage({
        type: "error",
        text: "Network error while sending your message. You can email dharunvignesh46@gmail.com directly.",
      });
    } finally {
      setSubmitting(false);
    }
  }

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(PROFILE.contacts.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  }

  const mailtoFallbackHref = `mailto:${PROFILE.contacts.email}?subject=${encodeURIComponent(
    form.subject || "Portfolio Inquiry"
  )}&body=${encodeURIComponent(form.message || "")}`;

  return (
    <section id="contact" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Contact"
          title="Have an Idea? Let's Build Something Innovative."
          subtitle="Open to learning collaborations, AI/ML project discussions, software engineering opportunities, and aerospace tech conversations."
          icon={<Mail className="h-3.5 w-3.5 text-cyan-300" aria-hidden="true" />}
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Contact Details Cards */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="flex flex-col gap-5 lg:col-span-5"
          >
            <div className="glass-panel rounded-3xl p-6 sm:p-7">
              <h3 className="font-display text-xl font-bold text-white">
                Direct Channels
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                Reach out directly via email or connect on GitHub and LinkedIn. Every link below opens directly.
              </p>

              <div className="mt-6 space-y-4">
                {/* Email */}
                <div className="rounded-2xl border border-slate-700/70 bg-slate-900/60 p-4 transition-colors hover:border-cyan-400/50">
                  <div className="flex items-center justify-between gap-2">
                    <a
                      href={`mailto:${PROFILE.contacts.email}`}
                      className="flex items-center gap-3 text-left"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyan-500/15 text-cyan-300">
                        <Mail className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <span className="font-mono text-[11px] text-slate-400 uppercase">
                          Email
                        </span>
                        <span className="block text-sm font-semibold text-white hover:text-cyan-300">
                          {PROFILE.contacts.email}
                        </span>
                      </div>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label="Copy email address"
                      className="rounded-lg border border-slate-700 bg-slate-800/80 px-2.5 py-1.5 text-xs font-medium text-slate-300 hover:border-cyan-400/50 hover:text-white"
                    >
                      <span className="inline-flex items-center gap-1">
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        {copiedEmail ? "Copied" : "Copy"}
                      </span>
                    </button>
                  </div>
                </div>

                {/* GitHub */}
                <a
                  href={PROFILE.contacts.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-2xl border border-slate-700/70 bg-slate-900/60 p-4 transition-colors hover:border-indigo-400/60"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-500/15 text-indigo-300">
                    <GitHubIcon className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <span className="font-mono text-[11px] text-slate-400 uppercase">
                      GitHub
                    </span>
                    <span className="block truncate text-sm font-semibold text-white">
                      github.com/dharunvignesh46-debug
                    </span>
                  </div>
                </a>

                {/* LinkedIn */}
                <a
                  href={PROFILE.contacts.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-2xl border border-slate-700/70 bg-slate-900/60 p-4 transition-colors hover:border-violet-400/60"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-500/15 text-violet-300">
                    <LinkedInIcon className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <span className="font-mono text-[11px] text-slate-400 uppercase">
                      LinkedIn
                    </span>
                    <span className="block truncate text-sm font-semibold text-white">
                      linkedin.com/in/dharunvignesh-p-s-993b53384
                    </span>
                  </div>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Validated Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="glass-panel rounded-3xl p-6 sm:p-8 lg:col-span-7"
          >
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              {/* Honeypot field for spam protection */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="contact-website">Website</label>
                <input
                  id="contact-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.website}
                  onChange={(e) => setForm({ ...form, website: e.target.value })}
                />
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-semibold tracking-wider text-slate-300 uppercase"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    placeholder="Alex Morgan"
                    value={form.name}
                    onChange={(e) => {
                      setForm({ ...form, name: e.target.value });
                      if (fieldErrors.name) setFieldErrors({ ...fieldErrors, name: undefined });
                    }}
                    aria-invalid={Boolean(fieldErrors.name)}
                    aria-describedby={fieldErrors.name ? "contact-name-error" : undefined}
                    className="w-full rounded-xl border border-slate-700/80 bg-slate-900/80 px-4 py-3 text-sm text-white placeholder-slate-500 transition-colors focus:border-cyan-400 focus:outline-none"
                  />
                  {fieldErrors.name && (
                    <p id="contact-name-error" className="mt-1.5 text-xs text-rose-400">
                      {fieldErrors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-xs font-semibold tracking-wider text-slate-300 uppercase"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={(e) => {
                      setForm({ ...form, email: e.target.value });
                      if (fieldErrors.email) setFieldErrors({ ...fieldErrors, email: undefined });
                    }}
                    aria-invalid={Boolean(fieldErrors.email)}
                    aria-describedby={fieldErrors.email ? "contact-email-error" : undefined}
                    className="w-full rounded-xl border border-slate-700/80 bg-slate-900/80 px-4 py-3 text-sm text-white placeholder-slate-500 transition-colors focus:border-cyan-400 focus:outline-none"
                  />
                  {fieldErrors.email && (
                    <p id="contact-email-error" className="mt-1.5 text-xs text-rose-400">
                      {fieldErrors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block text-xs font-semibold tracking-wider text-slate-300 uppercase"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  placeholder="Project collaboration, AI/ML idea, or internship opportunity"
                  value={form.subject}
                  onChange={(e) => {
                    setForm({ ...form, subject: e.target.value });
                    if (fieldErrors.subject) setFieldErrors({ ...fieldErrors, subject: undefined });
                  }}
                  aria-invalid={Boolean(fieldErrors.subject)}
                  aria-describedby={fieldErrors.subject ? "contact-subject-error" : undefined}
                  className="w-full rounded-xl border border-slate-700/80 bg-slate-900/80 px-4 py-3 text-sm text-white placeholder-slate-500 transition-colors focus:border-cyan-400 focus:outline-none"
                />
                {fieldErrors.subject && (
                  <p id="contact-subject-error" className="mt-1.5 text-xs text-rose-400">
                    {fieldErrors.subject}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-xs font-semibold tracking-wider text-slate-300 uppercase"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  placeholder="Tell me about what you would like to build or discuss..."
                  value={form.message}
                  onChange={(e) => {
                    setForm({ ...form, message: e.target.value });
                    if (fieldErrors.message) setFieldErrors({ ...fieldErrors, message: undefined });
                  }}
                  aria-invalid={Boolean(fieldErrors.message)}
                  aria-describedby={fieldErrors.message ? "contact-message-error" : undefined}
                  className="w-full resize-y rounded-xl border border-slate-700/80 bg-slate-900/80 px-4 py-3 text-sm text-white placeholder-slate-500 transition-colors focus:border-cyan-400 focus:outline-none"
                />
                {fieldErrors.message && (
                  <p id="contact-message-error" className="mt-1.5 text-xs text-rose-400">
                    {fieldErrors.message}
                  </p>
                )}
              </div>

              {statusMessage && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`flex flex-col gap-2 rounded-2xl border p-4 text-xs sm:text-sm ${
                    statusMessage.type === "success"
                      ? "border-emerald-400/40 bg-emerald-500/10 text-emerald-200"
                      : "border-rose-400/40 bg-rose-500/10 text-rose-200"
                  }`}
                >
                  <div className="flex items-start gap-2.5">
                    {statusMessage.type === "success" ? (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
                    ) : (
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" aria-hidden="true" />
                    )}
                    <span>{statusMessage.text}</span>
                  </div>
                  {(statusMessage.deliveryMode === "local-recorded" ||
                    statusMessage.deliveryMode === "validated") && (
                    <div className="pl-6">
                      <a
                        href={mailtoFallbackHref}
                        className="inline-flex items-center gap-1.5 font-semibold text-cyan-300 underline underline-offset-4 hover:text-cyan-200"
                      >
                        <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Open Email Client Directly</span>
                      </a>
                    </div>
                  )}
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <p className="text-xs text-slate-400">
                  Validated client & server side via <code className="font-mono text-cyan-300">/api/contact</code>.
                </p>
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 via-violet-500 to-cyan-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition-all hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>{submitting ? "Sending Message..." : "Send Message"}</span>
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
