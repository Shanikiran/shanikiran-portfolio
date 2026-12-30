"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDownRight,
  Download,
  Mail,
  MapPin,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import { portfolio } from "@/data/portfolio";

export function Hero() {
  const [activePipelineId, setActivePipelineId] = useState(
    portfolio.pipelines[0].id
  );
  const activePipeline =
    portfolio.pipelines.find((p) => p.id === activePipelineId) ??
    portfolio.pipelines[0];

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-white/[0.06] pt-28 pb-16 sm:pt-36 sm:pb-24"
    >
      {/* Subtle grid + soft top radial glow */}
      <div className="bg-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_75%_60%_at_50%_0%,#000_40%,transparent_100%)]" />
      <div className="pointer-events-none absolute -top-24 left-1/2 h-[420px] w-[760px] -translate-x-1/2 rounded-full bg-emerald-500/[0.07] blur-[110px]" />

      <div className="relative mx-auto max-w-6xl px-6">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left column: Intro */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-xs text-zinc-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              {portfolio.profile.availability}
            </div>

            <h1 className="text-4xl font-semibold tracking-tight text-zinc-100 sm:text-6xl lg:text-[4rem] lg:leading-[1.05]">
              {portfolio.profile.name}
            </h1>

            <div className="mt-4 space-y-1">
              <p className="text-lg font-medium text-emerald-400 sm:text-xl">
                {portfolio.profile.title}
              </p>
              <p className="font-mono text-xs text-zinc-400 sm:text-sm">
                {portfolio.profile.tagline}
              </p>
            </div>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-[1.05rem]">
              {portfolio.profile.heroSummary}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-lg bg-zinc-100 px-5 py-2.5 text-sm font-medium text-zinc-950 transition hover:bg-white"
              >
                Explore Work
                <ArrowDownRight className="h-4 w-4" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-lg border border-white/12 bg-white/[0.03] px-5 py-2.5 text-sm font-medium text-zinc-100 transition hover:border-white/25 hover:bg-white/[0.06]"
              >
                Get in Touch
              </a>
              {portfolio.profile.resumeUrl && (
                <a
                  href={portfolio.profile.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-emerald-500/25 bg-emerald-500/[0.08] px-4 py-2.5 text-sm font-medium text-emerald-300 transition hover:bg-emerald-500/15"
                >
                  <Download className="h-4 w-4" />
                  Resume
                </a>
              )}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-zinc-400">
              <a
                href={portfolio.profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition hover:text-zinc-100"
              >
                <GithubIcon className="h-4 w-4" />
                GitHub
              </a>
              <a
                href={portfolio.profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition hover:text-zinc-100"
              >
                <LinkedinIcon className="h-4 w-4" />
                LinkedIn
              </a>
              <a
                href={`mailto:${portfolio.profile.email}`}
                className="inline-flex items-center gap-2 transition hover:text-zinc-100"
              >
                <Mail className="h-4 w-4" />
                Email
              </a>
              <span className="inline-flex items-center gap-1.5 text-zinc-500">
                <MapPin className="h-3.5 w-3.5" />
                {portfolio.profile.location}
              </span>
            </div>
          </motion.div>

          {/* Right column: Interactive Architecture Snapshot */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.6,
              delay: 0.12,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="lg:col-span-5"
          >
            <div className="rounded-2xl border border-white/[0.09] bg-[#111114]/90 p-5 shadow-2xl shadow-black/50 backdrop-blur-sm">
              {/* Top window chrome + tabs */}
              <div className="flex items-center justify-between border-b border-white/[0.07] pb-3.5">
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-500">
                  Production Systems
                </span>
                <div className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
                  <span className="font-mono text-[11px] text-emerald-400/90">
                    shipped
                  </span>
                </div>
              </div>

              {/* Switcher */}
              <div className="mt-4 grid grid-cols-3 gap-1.5 rounded-lg border border-white/[0.06] bg-black/30 p-1">
                {portfolio.pipelines.map((tab) => {
                  const active = tab.id === activePipelineId;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActivePipelineId(tab.id)}
                      className={`relative rounded-md px-2 py-1.5 font-mono text-[11px] transition ${
                        active
                          ? "text-zinc-100"
                          : "text-zinc-500 hover:text-zinc-300"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="pipeline-active-bg"
                          className="absolute inset-0 rounded-md border border-white/10 bg-white/[0.07]"
                          transition={{
                            type: "spring",
                            stiffness: 420,
                            damping: 34,
                          }}
                        />
                      )}
                      <span className="relative z-10">{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activePipeline.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                  className="mt-5"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-base font-medium text-zinc-100">
                        {activePipeline.title}
                      </h3>
                      <p className="mt-0.5 font-mono text-xs text-zinc-500">
                        {activePipeline.subtitle}
                      </p>
                    </div>
                    <span className="shrink-0 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-emerald-300">
                      {activePipeline.tag}
                    </span>
                  </div>

                  {/* Flow stages */}
                  <div className="relative mt-5 space-y-2.5">
                    <div
                      aria-hidden="true"
                      className="absolute left-[11px] top-4 bottom-4 w-px bg-gradient-to-b from-emerald-500/40 via-white/10 to-emerald-500/40"
                    />
                    {activePipeline.stages.map((stage, idx) => (
                      <div key={stage.name} className="relative flex items-center gap-3">
                        <div className="relative z-10 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-white/12 bg-[#111114] font-mono text-[10px] text-emerald-400">
                          0{idx + 1}
                        </div>
                        <div className="flex flex-1 items-center justify-between rounded-lg border border-white/[0.06] bg-black/25 px-3 py-2">
                          <span className="text-sm font-medium text-zinc-200">
                            {stage.name}
                          </span>
                          <span className="font-mono text-[11px] text-zinc-500">
                            {stage.role}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Metrics */}
                  <div className="mt-5 grid grid-cols-2 gap-3">
                    {activePipeline.metrics.map((metric) => (
                      <div
                        key={metric.label}
                        className="rounded-lg border border-white/[0.06] bg-white/[0.02] px-3 py-2.5"
                      >
                        <div className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                          {metric.label}
                        </div>
                        <div className="mt-1 font-mono text-sm font-semibold text-emerald-400">
                          {metric.value}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Stack */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {activePipeline.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-white/[0.07] bg-white/[0.02] px-2 py-0.5 font-mono text-[11px] text-zinc-400"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        </div>

        {/* Impact metrics strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-white/[0.08] bg-white/[0.06] md:grid-cols-4"
        >
          {portfolio.metrics.map((item) => (
            <div key={item.label} className="bg-[#0c0c0f] p-5 sm:p-6">
              <div className="font-mono text-2xl font-semibold tracking-tight text-zinc-100 sm:text-3xl">
                {item.value}
              </div>
              <div className="mt-1 text-sm font-medium text-emerald-400">
                {item.label}
              </div>
              <div className="mt-1 font-mono text-[11px] text-zinc-500">
                {item.detail}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
