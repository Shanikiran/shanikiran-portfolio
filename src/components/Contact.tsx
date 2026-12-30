"use client";

import { FormEvent, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import { portfolio } from "@/data/portfolio";
import { SectionHeading } from "./SectionHeading";

export function Contact() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sentNotice, setSentNotice] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(portfolio.profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback if clipboard API is unavailable
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${name.trim() || "Visitor"}`
    );
    const body = encodeURIComponent(
      `${message.trim()}\n\n— ${name.trim() || "Visitor"}${
        email.trim() ? ` (${email.trim()})` : ""
      }`
    );
    window.location.href = `mailto:${portfolio.profile.email}?subject=${subject}&body=${body}`;
    setSentNotice(true);
    setTimeout(() => setSentNotice(false), 4000);
  };

  return (
    <section id="contact" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          index="06"
          eyebrow="Contact"
          title="Let's build something reliable."
          description="Open to conversations around backend, full-stack Java/Spring Boot, microservices, fintech platforms, and AI engineering."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left direct contact column */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="flex flex-col justify-between gap-6 lg:col-span-5"
          >
            <div className="space-y-3">
              {/* Email card with copy */}
              <div className="flex items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-[#111114] p-4">
                <a
                  href={`mailto:${portfolio.profile.email}`}
                  className="flex min-w-0 items-center gap-3.5 group"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-emerald-500/20 bg-emerald-500/[0.08] text-emerald-400">
                    <Mail className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                      Email
                    </div>
                    <div className="truncate text-sm font-medium text-zinc-100 transition group-hover:text-emerald-400">
                      {portfolio.profile.email}
                    </div>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={handleCopy}
                  aria-label={copied ? "Email copied" : "Copy email address"}
                  className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-md border border-white/10 bg-white/[0.03] px-2.5 font-mono text-[11px] text-zinc-300 transition hover:border-emerald-500/40 hover:text-emerald-300"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              {/* Phone */}
              <a
                href={`tel:${portfolio.profile.phone.replace(/\s+/g, "")}`}
                className="flex items-center gap-3.5 rounded-xl border border-white/[0.08] bg-[#111114] p-4 transition hover:border-white/[0.16]"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.03] text-zinc-300">
                  <Phone className="h-4 w-4" />
                </div>
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                    Phone
                  </div>
                  <div className="font-mono text-sm text-zinc-100">
                    {portfolio.profile.phone}
                  </div>
                </div>
              </a>

              {/* Location */}
              <div className="flex items-center gap-3.5 rounded-xl border border-white/[0.08] bg-[#111114] p-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.03] text-zinc-300">
                  <MapPin className="h-4 w-4" />
                </div>
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                    Based in
                  </div>
                  <div className="text-sm text-zinc-100">
                    {portfolio.profile.location}
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <a
                href={portfolio.profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-white/[0.08] bg-[#111114] px-4 py-3 text-sm text-zinc-200 transition hover:border-emerald-500/35 hover:text-emerald-300"
              >
                <span className="inline-flex items-center gap-2">
                  <LinkedinIcon className="h-4 w-4" />
                  LinkedIn
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 text-zinc-500" />
              </a>
              <a
                href={portfolio.profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-white/[0.08] bg-[#111114] px-4 py-3 text-sm text-zinc-200 transition hover:border-emerald-500/35 hover:text-emerald-300"
              >
                <span className="inline-flex items-center gap-2">
                  <GithubIcon className="h-4 w-4" />
                  GitHub
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 text-zinc-500" />
              </a>
            </div>
          </motion.div>

          {/* Right lightweight message composer */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="rounded-2xl border border-white/[0.08] bg-[#111114] p-6 sm:p-7 lg:col-span-7"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-zinc-400"
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex Sharma"
                  className="w-full rounded-lg border border-white/[0.1] bg-black/35 px-3.5 py-2.5 text-sm text-zinc-100 placeholder-zinc-600 outline-none transition focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/30"
                />
              </div>
              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-zinc-400"
                >
                  Your Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alex@company.com"
                  className="w-full rounded-lg border border-white/[0.1] bg-black/35 px-3.5 py-2.5 text-sm text-zinc-100 placeholder-zinc-600 outline-none transition focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/30"
                />
              </div>
            </div>

            <div className="mt-4">
              <label
                htmlFor="contact-message"
                className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-zinc-400"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about the role, project, or collaboration you have in mind..."
                className="w-full resize-none rounded-lg border border-white/[0.1] bg-black/35 px-3.5 py-2.5 text-sm text-zinc-100 placeholder-zinc-600 outline-none transition focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/30"
              />
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-lg bg-zinc-100 px-5 py-2.5 text-sm font-medium text-zinc-950 transition hover:bg-white"
              >
                <Send className="h-4 w-4" />
                Open in Mail App
              </button>
              <span className="font-mono text-[11px] text-zinc-500">
                {sentNotice
                  ? "Draft opened in your default mail client."
                  : "No backend needed — launches a prefilled email."}
              </span>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
