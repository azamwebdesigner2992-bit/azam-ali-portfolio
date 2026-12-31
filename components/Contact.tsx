"use client";

import { useState } from "react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import Icon from "./Icon";
import { profile } from "@/data/portfolio";

// Contact section. The form posts to the /api/contact backend, which emails
// the message to Azam's Gmail. WhatsApp stays as a direct alternative.
export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [company, setCompany] = useState(""); // honeypot, hidden from visitors
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [statusText, setStatusText] = useState("");

  const whatsappText = encodeURIComponent(`Assalamualaikum Azam, I am ${name}. ${message}`);
  const whatsapp = `https://wa.me/${profile.whatsapp[0]}?text=${whatsappText}`;

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    setStatus("sending");
    setStatusText("");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, subject, message, company }),
      });
      const result = (await response.json().catch(() => null)) as
        | { ok?: boolean; message?: string; error?: string }
        | null;
      if (response.ok && result?.ok) {
        setStatus("success");
        setStatusText(result.message || "Message sent successfully. I will reply soon.");
        setName("");
        setEmail("");
        setSubject("");
        setMessage("");
      } else {
        setStatus("error");
        setStatusText(
          result?.error ||
            "Your message could not be sent right now. Please contact me by email or WhatsApp instead.",
        );
      }
    } catch {
      setStatus("error");
      setStatusText("Your message could not be sent right now. Please contact me by email or WhatsApp instead.");
    }
  }

  const cards = [
    { icon: "mail", label: "Email", value: profile.email, href: `mailto:${profile.email}` },
    {
      icon: "phone",
      label: "WhatsApp",
      value: profile.phones.join("  •  "),
      href: `https://wa.me/${profile.whatsapp[0]}`,
    },
    { icon: "pin", label: "Location", value: profile.location, href: "#contact" },
    { icon: "github", label: "GitHub", value: profile.githubName, href: profile.github },
    { icon: "linkedin", label: "LinkedIn", value: profile.linkedinName, href: profile.linkedin },
    { icon: "facebook", label: "Facebook", value: profile.facebookName, href: profile.facebook },
  ];

  return (
    <section id="contact" className="relative scroll-mt-32 py-24">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading
          number="07"
          eyebrow="Contact"
          title="Let's build something great"
          ghost="CONTACT"
          description="Have a job opportunity or a project in mind? Send a message and I will reply as soon as I can."
        />
        <div className="grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)]">
          <div className="grid grid-cols-[minmax(0,1fr)] content-start gap-4 sm:grid-cols-2">
            {cards.map((card, index) => (
              <Reveal key={card.label} delay={index * 90}>
                <a
                  href={card.href}
                  target={card.href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  className="glass spotlight lift flex h-full items-center gap-3 rounded-[1.6rem] p-5"
                >
                  <span className="icon-tile grid h-13 w-13 shrink-0 place-items-center rounded-2xl p-3">
                    <Icon name={card.icon} size={24} />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-bold uppercase tracking-wider text-purple-500">
                      {card.label}
                    </span>
                    <span className="mt-1 block break-words font-bold leading-6">{card.value}</span>
                  </span>
                </a>
              </Reveal>
            ))}
          </div>

          <Reveal delay={120}>
            <div className="gradient-border">
              <form className="gradient-border-inner p-7 sm:p-9" onSubmit={handleSubmit}>
                <h3 className="text-2xl font-extrabold">Send a message</h3>
                <p className="mt-2 leading-7 text-[var(--muted)]">
                  Fill in this form and your message will come straight to my Gmail. I usually reply within a day.
                </p>
                {/* Honeypot: hidden from real visitors, catches spam bots. */}
                <input
                  type="text"
                  name="company"
                  value={company}
                  onChange={(event) => setCompany(event.target.value)}
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="hidden"
                />
                <div className="mt-7 grid gap-4 sm:grid-cols-2">
                  <label className="block">
                    <span className="mb-2 block text-sm font-bold">Your name</span>
                    <input
                      required
                      value={name}
                      onChange={(event) => setName(event.target.value)}
                      placeholder="Your full name"
                      className="field w-full rounded-2xl px-4 py-3.5"
                    />
                  </label>
                  <label className="block">
                    <span className="mb-2 block text-sm font-bold">Your email</span>
                    <input
                      required
                      type="email"
                      value={email}
                      onChange={(event) => setEmail(event.target.value)}
                      placeholder="you@example.com"
                      className="field w-full rounded-2xl px-4 py-3.5"
                    />
                  </label>
                </div>
                <label className="mt-4 block">
                  <span className="mb-2 block text-sm font-bold">Subject (optional)</span>
                  <input
                    value={subject}
                    onChange={(event) => setSubject(event.target.value)}
                    placeholder="Job opportunity / Project inquiry"
                    className="field w-full rounded-2xl px-4 py-3.5"
                  />
                </label>
                <label className="mt-4 block">
                  <span className="mb-2 block text-sm font-bold">Message</span>
                  <textarea
                    required
                    rows={5}
                    value={message}
                    onChange={(event) => setMessage(event.target.value)}
                    placeholder="Tell me about the job or project..."
                    className="field w-full resize-none rounded-2xl px-4 py-3.5"
                  />
                </label>
                {statusText ? (
                  <p
                    role="status"
                    className={`mt-5 rounded-2xl px-4 py-3 font-semibold leading-6 ${
                      status === "success"
                        ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
                        : "bg-red-500/15 text-red-600 dark:text-red-400"
                    }`}
                  >
                    {statusText}
                    {status === "error" ? (
                      <>
                        {" "}
                        Email:{" "}
                        <a href={`mailto:${profile.email}`} className="underline">
                          {profile.email}
                        </a>{" "}
                        or WhatsApp: {profile.phones[0]}.
                      </>
                    ) : null}
                  </p>
                ) : null}
                <div className="mt-7 flex flex-wrap gap-4">
                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="btn-primary inline-flex items-center gap-2 rounded-full px-7 py-4 font-bold disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <Icon name="mail" size={18} />
                    {status === "sending" ? "Sending..." : "Send Message"}
                  </button>
                  <a
                    href={whatsapp}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-ghost inline-flex items-center gap-2 rounded-full px-7 py-4 font-bold"
                  >
                    <Icon name="phone" size={18} />
                    Send on WhatsApp
                  </a>
                </div>
              </form>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
