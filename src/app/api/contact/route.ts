import { NextResponse } from "next/server";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

interface ContactPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
  website?: string; // honeypot
}

interface FieldErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const RATE_LIMIT_WINDOW_MS = 60_000;
const MAX_REQUESTS_PER_WINDOW = 5;
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();

function checkRateLimit(clientKey: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(clientKey);
  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(clientKey, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return true;
  }
  if (entry.count >= MAX_REQUESTS_PER_WINDOW) {
    return false;
  }
  entry.count += 1;
  return true;
}

function validatePayload(data: Partial<ContactPayload>): {
  valid: boolean;
  errors: FieldErrors;
  cleaned: ContactPayload;
} {
  const name = typeof data.name === "string" ? data.name.trim() : "";
  const email = typeof data.email === "string" ? data.email.trim() : "";
  const subject = typeof data.subject === "string" ? data.subject.trim() : "";
  const message = typeof data.message === "string" ? data.message.trim() : "";
  const website = typeof data.website === "string" ? data.website.trim() : "";

  const errors: FieldErrors = {};

  if (name.length < 2 || name.length > 100) {
    errors.name = "Please enter your name (2–100 characters).";
  }
  if (!EMAIL_REGEX.test(email) || email.length > 160) {
    errors.email = "Please enter a valid email address.";
  }
  if (subject.length < 3 || subject.length > 140) {
    errors.subject = "Please enter a subject (3–140 characters).";
  }
  if (message.length < 10 || message.length > 3000) {
    errors.message = "Please enter a message (10–3000 characters).";
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    cleaned: { name, email, subject, message, website },
  };
}

async function saveLocalSubmission(submission: {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  submittedAt: string;
}) {
  try {
    const dataDir = path.join(process.cwd(), ".data");
    const filePath = path.join(dataDir, "contact-submissions.json");
    await mkdir(dataDir, { recursive: true });
    let existing: unknown[] = [];
    try {
      const raw = await readFile(filePath, "utf-8");
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) existing = parsed;
    } catch {
      existing = [];
    }
    existing.unshift(submission);
    await writeFile(filePath, JSON.stringify(existing.slice(0, 100), null, 2), "utf-8");
    return true;
  } catch {
    return false;
  }
}

export async function POST(request: Request) {
  const forwardedFor = request.headers.get("x-forwarded-for") ?? "local";
  const clientIp = forwardedFor.split(",")[0]?.trim() || "local";

  if (!checkRateLimit(clientIp)) {
    return NextResponse.json(
      {
        ok: false,
        error: "Too many submissions from your connection. Please wait a minute and try again.",
      },
      { status: 429 }
    );
  }

  let body: Partial<ContactPayload>;
  try {
    body = (await request.json()) as Partial<ContactPayload>;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  // Silently accept honeypot triggers without forwarding
  if (body.website && body.website.trim().length > 0) {
    return NextResponse.json({
      ok: true,
      deliveryMode: "filtered",
      message: "Thank you for your message.",
    });
  }

  const { valid, errors, cleaned } = validatePayload(body);
  if (!valid) {
    return NextResponse.json(
      {
        ok: false,
        error: "Please fix the highlighted fields before submitting.",
        fieldErrors: errors,
      },
      { status: 400 }
    );
  }

  const submittedAt = new Date().toISOString();
  const id = crypto.randomUUID();
  const toEmail = process.env.CONTACT_TO_EMAIL || "dharunvignesh46@gmail.com";
  const resendApiKey = process.env.RESEND_API_KEY;
  const webhookUrl = process.env.CONTACT_WEBHOOK_URL;

  if (resendApiKey) {
    const fromEmail =
      process.env.CONTACT_FROM_EMAIL || "Portfolio Contact <onboarding@resend.dev>";

    const resendRes = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: cleaned.email,
        subject: `[Portfolio] ${cleaned.subject}`,
        text: `New message from ${cleaned.name} (${cleaned.email})\n\nSubject: ${cleaned.subject}\n\n${cleaned.message}\n\nSubmitted at: ${submittedAt}`,
      }),
    });

    if (!resendRes.ok) {
      return NextResponse.json(
        {
          ok: false,
          error: "Email delivery service returned an error. Please email dharunvignesh46@gmail.com directly.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      ok: true,
      deliveryMode: "email",
      message: "Your message has been delivered to Dharun Vignesh P S!",
    });
  }

  if (webhookUrl) {
    const webhookRes = await fetch(webhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        id,
        name: cleaned.name,
        email: cleaned.email,
        subject: cleaned.subject,
        message: cleaned.message,
        submittedAt,
      }),
    });

    if (!webhookRes.ok) {
      return NextResponse.json(
        {
          ok: false,
          error: "Webhook forwarding failed. Please email dharunvignesh46@gmail.com directly.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      ok: true,
      deliveryMode: "webhook",
      message: "Your message has been submitted successfully!",
    });
  }

  // Vercel/serverless filesystems are ephemeral. Do not claim a production
  // message was delivered when no email or webhook provider is configured.
  if (process.env.NODE_ENV === "production") {
    return NextResponse.json(
      {
        ok: false,
        error:
          "The contact form is not connected to email delivery yet. Please email dharunvignesh46@gmail.com directly.",
      },
      { status: 503 }
    );
  }

  const savedLocally = await saveLocalSubmission({
    id,
    name: cleaned.name,
    email: cleaned.email,
    subject: cleaned.subject,
    message: cleaned.message,
    submittedAt,
  });

  return NextResponse.json({
    ok: true,
    deliveryMode: savedLocally ? "local-recorded" : "validated",
    message: savedLocally
      ? "Message validated and recorded locally! Configure RESEND_API_KEY or CONTACT_WEBHOOK_URL in .env.local for live inbox forwarding, or send directly via your email client."
      : "Message validated! Configure RESEND_API_KEY or CONTACT_WEBHOOK_URL in .env.local for live inbox forwarding, or send directly via your email client.",
  });
}
