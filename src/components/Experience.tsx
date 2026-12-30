"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Building2, ChevronDown, Info } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { SectionHeading } from "./SectionHeading";

export function Experience() {
  const [expandedSubRole, setExpandedSubRole] = useState<string>(
    "Techlead Software Engineering Pvt Ltd"
  );

  return (
    <section
      id="experience"
      className="border-b border-white/[0.06] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          index="02"
          eyebrow="Experience"
          title="4+ years shipping production platforms."
          description="From national-scale civic land records and grievance portals at NIC to PCI DSS fintech platforms and enterprise automation across The Techlead Group."
        />

        <div className="relative space-y-8 border-l border-white/[0.09] pl-6 sm:pl-9">
          {portfolio.experiences.map((exp, idx) => (
            <motion.article
              key={exp.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="relative"
            >
              {/* Timeline dot */}
              <span
                className={`absolute -left-[29px] top-2 h-2.5 w-2.5 rounded-full border sm:-left-[41px] ${
                  exp.current
                    ? "border-emerald-300 bg-emerald-400 shadow-[0_0_12px_rgba(16,185,129,0.65)]"
                    : "border-zinc-500 bg-[#09090b]"
                }`}
              />

              <div className="rounded-2xl border border-white/[0.08] bg-[#111114] p-6 sm:p-7">
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="text-xl font-semibold tracking-tight text-zinc-100">
                        {exp.role}
                      </h3>
                      {exp.current && (
                        <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-emerald-300">
                          Current
                        </span>
                      )}
                    </div>
                    <p className="mt-1 flex items-center gap-2 text-sm font-medium text-emerald-400">
                      <Building2 className="h-3.5 w-3.5 shrink-0" />
                      {exp.organization}
                    </p>
                    {exp.subtitle && (
                      <p className="mt-1 text-sm text-zinc-400">
                        {exp.subtitle}
                      </p>
                    )}
                  </div>
                  <div className="shrink-0 font-mono text-xs text-zinc-400 sm:text-right">
                    <div className="text-zinc-200">{exp.period}</div>
                    <div className="mt-0.5 text-zinc-500">{exp.location}</div>
                  </div>
                </div>

                {/* Direct highlights (NIC) */}
                {exp.highlights && (
                  <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-zinc-300">
                    {exp.highlights.map((item, i) => (
                      <li key={i} className="flex gap-3">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400/70" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {exp.stack && (
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {exp.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-white/[0.07] bg-white/[0.02] px-2 py-0.5 font-mono text-[11px] text-zinc-400"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}

                {/* Continuity note + Sub-roles (Techlead Group) */}
                {exp.summaryNote && (
                  <div className="mt-5 flex items-start gap-2.5 rounded-lg border border-white/[0.06] bg-black/25 px-3.5 py-2.5 text-xs leading-relaxed text-zinc-400">
                    <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-zinc-500" />
                    <span>{exp.summaryNote}</span>
                  </div>
                )}

                {exp.subRoles && (
                  <div className="mt-5 space-y-3">
                    {exp.subRoles.map((sub) => {
                      const isOpen = expandedSubRole === sub.company;
                      return (
                        <div
                          key={sub.company}
                          className={`overflow-hidden rounded-xl border transition-colors ${
                            isOpen
                              ? "border-white/[0.14] bg-white/[0.025]"
                              : "border-white/[0.07] bg-black/20 hover:border-white/[0.12]"
                          }`}
                        >
                          <button
                            type="button"
                            onClick={() =>
                              setExpandedSubRole(isOpen ? "" : sub.company)
                            }
                            aria-expanded={isOpen}
                            className="flex w-full items-center justify-between gap-4 px-4 py-3.5 text-left"
                          >
                            <div className="min-w-0">
                              <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                                <span className="text-sm font-medium text-zinc-100">
                                  {sub.company}
                                </span>
                                <span className="font-mono text-[11px] text-zinc-500">
                                  {sub.period}
                                </span>
                              </div>
                              <div className="mt-0.5 truncate text-xs text-emerald-400/90">
                                {sub.project}
                              </div>
                            </div>
                            <ChevronDown
                              className={`h-4 w-4 shrink-0 text-zinc-500 transition-transform duration-200 ${
                                isOpen ? "rotate-180 text-zinc-200" : ""
                              }`}
                            />
                          </button>

                          <AnimatePresence initial={false}>
                            {isOpen && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.22 }}
                                className="overflow-hidden"
                              >
                                <div className="border-t border-white/[0.06] px-4 pb-4 pt-3.5">
                                  <ul className="space-y-2 text-sm leading-relaxed text-zinc-300">
                                    {sub.highlights.map((bullet, bi) => (
                                      <li key={bi} className="flex gap-3">
                                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400/60" />
                                        <span>{bullet}</span>
                                      </li>
                                    ))}
                                  </ul>
                                  <div className="mt-4 flex flex-wrap gap-1.5">
                                    {sub.stack.map((tech) => (
                                      <span
                                        key={tech}
                                        className="rounded-md border border-white/[0.07] bg-white/[0.02] px-2 py-0.5 font-mono text-[11px] text-zinc-400"
                                      >
                                        {tech}
                                      </span>
                                    ))}
                                  </div>
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
