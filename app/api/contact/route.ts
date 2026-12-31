import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

// Contact form backend: sends the visitor's message to Azam's Gmail.
// Secrets come only from environment variables (see .env.example / DEPLOY.md):
//   GMAIL_USER          the Gmail address that sends the mail
//   GMAIL_APP_PASSWORD  a 16-character Gmail App Password (never the real password)
//   CONTACT_TO_EMAIL    where messages arrive (default: Azam's Gmail)

export const runtime = "nodejs";

const DEFAULT_TO = "azamwebdesigner2992@gmail.com";
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Simple in-memory rate limit: max 5 messages per IP per 10 minutes.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_PER_WINDOW) {
    hits.set(ip, recent);
    return true;
  }
  recent.push(now);
  hits.set(ip, recent);
  return false;
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function fail(status: number, code: string, error: string) {
  return NextResponse.json({ ok: false, code, error }, { status });
}

export async function POST(request: Request) {
  let data: Record<string, unknown>;
  try {
    data = (await request.json()) as Record<string, unknown>;
  } catch {
    return fail(400, "INVALID_JSON", "Invalid request.");
  }

  // Honeypot: real visitors never fill this hidden field. Bots do.
  if (typeof data.company === "string" && data.company.trim() !== "") {
    return NextResponse.json({ ok: true });
  }

  const name = typeof data.name === "string" ? data.name.trim() : "";
  const email = typeof data.email === "string" ? data.email.trim() : "";
  const subject = typeof data.subject === "string" ? data.subject.trim() : "";
  const message = typeof data.message === "string" ? data.message.trim() : "";

  if (!name || !email || !message) {
    return fail(400, "VALIDATION", "Name, email and message are required.");
  }
  if (name.length > 100 || email.length > 200 || subject.length > 150 || message.length > 5000) {
    return fail(400, "VALIDATION", "One of the fields is too long.");
  }
  if (!EMAIL_RE.test(email)) {
    return fail(400, "VALIDATION", "Please enter a valid email address.");
  }

  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown";
  if (rateLimited(ip)) {
    return fail(429, "RATE_LIMITED", "Too many messages. Please try again in a few minutes.");
  }

  const gmailUser = process.env.GMAIL_USER?.trim();
  const gmailAppPassword = process.env.GMAIL_APP_PASSWORD?.trim();
  if (!gmailUser || !gmailAppPassword) {
    return fail(
      503,
      "EMAIL_NOT_CONFIGURED",
      "Email sending is not set up yet. Please contact me by email or WhatsApp instead.",
    );
  }

  const to = process.env.CONTACT_TO_EMAIL?.trim() || DEFAULT_TO;
  const date = new Date().toLocaleString("en-GB", { timeZone: "Asia/Karachi" });
  const mailSubject = `New Portfolio Message from ${name}`;

  const text = [
    "New message from your portfolio contact form",
    "",
    `Name: ${name}`,
    `Email: ${email}`,
    `Subject: ${subject || "(no subject)"}`,
    `Date: ${date} (Pakistan time)`,
    "",
    "Message:",
    message,
    "",
    "Reply directly to this email to answer the visitor.",
  ].join("\n");

  const html = `
    <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;color:#111827">
      <h2 style="color:#4c1d95">New Portfolio Message</h2>
      <p><strong>Name:</strong> ${escapeHtml(name)}</p>
      <p><strong>Email:</strong> ${escapeHtml(email)}</p>
      <p><strong>Subject:</strong> ${escapeHtml(subject || "(no subject)")}</p>
      <p><strong>Date:</strong> ${escapeHtml(date)} (Pakistan time)</p>
      <hr style="border:none;border-top:1px solid #e5e7eb" />
      <p style="white-space:pre-wrap;line-height:1.6">${escapeHtml(message)}</p>
      <hr style="border:none;border-top:1px solid #e5e7eb" />
      <p style="color:#6b7280;font-size:13px">Reply directly to this email to answer the visitor.</p>
    </div>`;

  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: { user: gmailUser, pass: gmailAppPassword },
    });
    await transporter.sendMail({
      from: `"Azam Ali Portfolio" <${gmailUser}>`,
      to,
      replyTo: email,
      subject: mailSubject,
      text,
      html,
    });
  } catch {
    // Never log or return secrets or raw SMTP errors to the visitor.
    return fail(
      502,
      "EMAIL_SEND_FAILED",
      "Your message could not be sent right now. Please contact me by email or WhatsApp instead.",
    );
  }

  return NextResponse.json({ ok: true, message: "Message sent successfully. I will reply soon." });
}
