"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Sparkles,
  Server,
  X,
} from "lucide-react";
import { GithubIcon } from "./BrandIcons";
import { portfolio, ProjectCategory, ProjectItem } from "@/data/portfolio";
import { SectionHeading } from "./SectionHeading";

type FilterOption = "All" | ProjectCategory;

const filters: FilterOption[] = ["All", "AI & Personal", "Enterprise Systems"];

export function Projects() {
  const [filter, setFilter] = useState<FilterOption>("All");
  const [selected, setSelected] = useState<ProjectItem | null>(null);

  const visibleProjects =
    filter === "All"
      ? portfolio.projects
      : portfolio.projects.filter((p) => p.category === filter);

  useEffect(() => {
    if (!selected) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selected]);

  return (
    <section
      id="projects"
      className="border-b border-white/[0.06] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            index="03"
            eyebrow="Selected Work"
            title="AI builds & enterprise systems."
            description="Personal AI applications alongside flagship production platforms engineered at NIC and The Techlead Group."
          />

          <div
            className="mb-12 inline-flex w-fit items-center gap-1 rounded-lg border border-white/[0.08] bg-[#111114] p-1"
            role="tablist"
            aria-label="Filter projects"
          >
            {filters.map((option) => {
              const active = filter === option;
              return (
                <button
                  key={option}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(option)}
                  className={`relative rounded-md px-3 py-1.5 font-mono text-xs transition ${
                    active
                      ? "text-zinc-100"
                      : "text-zinc-500 hover:text-zinc-300"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="projects-filter-pill"
                      className="absolute inset-0 rounded-md border border-white/10 bg-white/[0.08]"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 32,
                      }}
                    />
                  )}
                  <span className="relative z-10">{option}</span>
                </button>
              );
            })}
          </div>
        </div>

        <motion.div
          layout
          className="grid gap-5 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project) => {
              const isAI = project.category === "AI & Personal";
              return (
                <motion.button
                  layout
                  key={project.id}
                  type="button"
                  onClick={() => setSelected(project)}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.25 }}
                  className="group flex h-full flex-col rounded-2xl border border-white/[0.08] bg-[#111114] p-6 text-left transition-all hover:border-emerald-500/35 hover:bg-[#141418]"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.03] text-emerald-400 transition-colors group-hover:border-emerald-500/30 group-hover:bg-emerald-500/10">
                      {isAI ? (
                        <Sparkles className="h-4 w-4" />
                      ) : (
                        <Server className="h-4 w-4" />
                      )}
                    </div>
                    <span className="rounded-full border border-emerald-500/20 bg-emerald-500/[0.08] px-2.5 py-0.5 font-mono text-[10px] font-medium text-emerald-300">
                      {project.impactBadge}
                    </span>
                  </div>

                  <div className="mt-5">
                    <div className="font-mono text-[11px] text-zinc-500">
                      {project.context} · {project.period}
                    </div>
                    <h3 className="mt-1.5 text-lg font-semibold tracking-tight text-zinc-100 transition-colors group-hover:text-white">
                      {project.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">
                      {project.tagline}
                    </p>
                  </div>

                  <div className="mt-auto pt-5">
                    <div className="flex flex-wrap gap-1.5">
                      {project.stack.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="rounded border border-white/[0.06] bg-white/[0.02] px-2 py-0.5 font-mono text-[11px] text-zinc-400"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.stack.length > 4 && (
                        <span className="rounded border border-white/[0.06] px-2 py-0.5 font-mono text-[11px] text-zinc-500">
                          +{project.stack.length - 4}
                        </span>
                      )}
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-white/[0.06] pt-3.5 font-mono text-xs text-zinc-400 transition-colors group-hover:text-emerald-400">
                      <span>View details</span>
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/[0.14] bg-[#0f0f13] p-6 shadow-[0_24px_80px_rgba(0,0,0,0.85)] sm:p-8"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close modal"
                className="absolute right-4 top-4 inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 text-zinc-400 transition hover:bg-white/5 hover:text-zinc-100"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="flex flex-wrap items-center gap-2 pr-10">
                <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-zinc-300">
                  {selected.category}
                </span>
                <span className="rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] text-emerald-300">
                  {selected.impactBadge}
                </span>
              </div>

              <h3
                id="project-modal-title"
                className="mt-4 text-2xl font-semibold tracking-tight text-zinc-100"
              >
                {selected.title}
              </h3>
              <p className="mt-1 font-mono text-xs text-zinc-500">
                {selected.context} · {selected.period}
              </p>

              <p className="mt-4 text-sm leading-relaxed text-zinc-300 sm:text-base">
                {selected.description}
              </p>

              {selected.architecture && selected.architecture.length > 0 && (
                <div className="mt-6">
                  <div className="mb-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-500">
                    Architecture Flow
                  </div>
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-2 rounded-xl border border-white/[0.08] bg-[#09090c] p-3.5">
                    {selected.architecture.map((node, i) => (
                      <div key={node} className="inline-flex shrink-0 items-center gap-2">
                        {i > 0 && (
                          <ArrowRight className="h-3.5 w-3.5 shrink-0 text-emerald-400/75" />
                        )}
                        <span className="rounded-md border border-white/10 bg-[#141418] px-2.5 py-1 font-mono text-xs text-zinc-200">
                          {node}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="mt-6">
                <div className="mb-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-500">
                  Key Highlights
                </div>
                <ul className="space-y-2 text-sm leading-relaxed text-zinc-300">
                  {selected.highlights.map((h, i) => (
                    <li key={i} className="flex gap-3">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400/70" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6">
                <div className="mb-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-500">
                  Tech Stack
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {selected.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-xs text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {(selected.githubUrl || selected.liveUrl) && (
                <div className="mt-7 flex flex-wrap gap-3 border-t border-white/[0.07] pt-5">
                  {selected.githubUrl && (
                    <a
                      href={selected.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg border border-white/12 bg-white/[0.04] px-4 py-2 text-sm font-medium text-zinc-100 transition hover:border-white/25 hover:bg-white/[0.08]"
                    >
                      <GithubIcon className="h-4 w-4" />
                      View on GitHub
                    </a>
                  )}
                  {selected.liveUrl && (
                    <a
                      href={selected.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg bg-zinc-100 px-4 py-2 text-sm font-medium text-zinc-950 transition hover:bg-white"
                    >
                      Live Demo
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  )}
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
