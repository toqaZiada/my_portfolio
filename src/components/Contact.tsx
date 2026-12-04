"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, Check, Copy, Mail, MapPin, Send } from "lucide-react";
import { Github, Linkedin } from "./ui/BrandIcons";
import Section from "./ui/Section";
import Reveal from "./ui/Reveal";
import { profile } from "@/data/portfolio";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  // No backend needed: the form opens the visitor's email app with the message pre-filled.
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const subject = String(data.get("subject") ?? "").trim() || "Opportunity for Toqa";
    const message = String(data.get("message") ?? "").trim();
    const body = `${message}\n\n— ${name}`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const channels = [
    { label: "LinkedIn", value: "toqa-hassan", href: profile.linkedin, icon: Linkedin },
    { label: "GitHub", value: "@toqaZiada", href: profile.github, icon: Github },
  ];

  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title={<>Let&apos;s build something <span className="text-gradient">intelligent</span></>}
      intro="I'm looking for AI and data science internships, graduate programmes and entry-level roles. If you have an opportunity or a question about my work, I'd love to hear from you."
    >
      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <Reveal className="flex flex-col gap-4">
          <div className="card-glow rounded-2xl border border-white/[0.08] bg-gradient-to-br from-iris-500/10 to-aqua-500/5 p-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500">Email</p>
            <a href={`mailto:${profile.email}`} className="mt-2 block break-all font-display text-xl font-semibold text-white hover:text-aqua-300 sm:text-2xl">
              {profile.email}
            </a>
            <div className="mt-5 flex flex-wrap gap-2">
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2 text-sm font-semibold text-ink-950 transition hover:bg-zinc-200"
              >
                <Mail className="h-4 w-4" aria-hidden="true" /> Send email
              </a>
              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-4 py-2 text-sm font-medium text-zinc-200 transition hover:border-white/30 hover:bg-white/5"
              >
                {copied ? <Check className="h-4 w-4 text-emerald-400" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
                {copied ? "Copied" : "Copy address"}
              </button>
              <span className="sr-only" role="status" aria-live="polite">
                {copied ? "Email address copied to clipboard" : ""}
              </span>
            </div>
          </div>

          {channels.map((c) => (
            <a
              key={c.label}
              href={c.href}
              target="_blank"
              rel="noopener noreferrer"
              className="card-glow group flex items-center gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5 transition hover:bg-white/[0.04]"
            >
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-white/[0.05] text-zinc-200 ring-1 ring-white/10">
                <c.icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="flex-1">
                <span className="block font-medium text-white">{c.label}</span>
                <span className="block text-sm text-zinc-400">{c.value}</span>
              </span>
              <ArrowUpRight className="h-5 w-5 text-zinc-500 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" aria-hidden="true" />
            </a>
          ))}

          <p className="flex items-center gap-2 px-1 text-sm text-zinc-500">
            <MapPin className="h-4 w-4" aria-hidden="true" /> Based in {profile.location}. Open to remote and on-site roles.
          </p>
        </Reveal>

        <Reveal delay={0.08}>
          <form onSubmit={onSubmit} className="rounded-2xl border border-white/[0.08] bg-ink-900/70 p-6 sm:p-7" aria-labelledby="contact-form-title">
            <h3 id="contact-form-title" className="font-display text-lg font-semibold text-white">
              Send a message
            </h3>
            <p className="mt-1 text-sm text-zinc-500">Opens your email app with the message ready to send.</p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <Field label="Your name" name="name" autoComplete="name" required />
              <Field label="Subject" name="subject" placeholder="Internship opportunity" />
            </div>
            <div className="mt-4">
              <label htmlFor="message" className="mb-1.5 block text-sm text-zinc-300">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={5}
                className="w-full resize-y rounded-xl border border-white/10 bg-ink-950/60 px-4 py-3 text-sm text-white placeholder:text-zinc-600 transition focus:border-aqua-400/60 focus:outline-none focus:ring-2 focus:ring-aqua-400/20"
                placeholder="Hi Toqa, I'd like to talk about…"
              />
            </div>
            <button
              type="submit"
              className="group mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-iris-500 to-aqua-500 px-5 py-3 text-sm font-semibold text-white transition hover:brightness-110 sm:w-auto"
            >
              Send message
              <Send className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </button>
          </form>
        </Reveal>
      </div>
    </Section>
  );
}

function Field({
  label,
  name,
  placeholder,
  autoComplete,
  required = false,
}: {
  label: string;
  name: string;
  placeholder?: string;
  autoComplete?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label htmlFor={name} className="mb-1.5 block text-sm text-zinc-300">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type="text"
        required={required}
        placeholder={placeholder}
        autoComplete={autoComplete}
        className="w-full rounded-xl border border-white/10 bg-ink-950/60 px-4 py-3 text-sm text-white placeholder:text-zinc-600 transition focus:border-aqua-400/60 focus:outline-none focus:ring-2 focus:ring-aqua-400/20"
      />
    </div>
  );
}
