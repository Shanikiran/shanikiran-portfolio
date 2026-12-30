"use client";

import { motion } from "framer-motion";
import { Cloud, Layers, ShieldCheck } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { SectionHeading } from "./SectionHeading";

const icons = [Layers, ShieldCheck, Cloud];

export function About() {
  return (
    <section
      id="about"
      className="border-b border-white/[0.06] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          index="01"
          eyebrow="About"
          title="Engineering reliable systems that scale under real load."
        />

        <div className="grid gap-12 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45 }}
            className="space-y-4 text-base leading-relaxed text-zinc-400 lg:col-span-6"
          >
            {portfolio.profile.aboutParagraphs.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </motion.div>

          <div className="grid gap-4 lg:col-span-6">
            {portfolio.capabilities.map((cap, i) => {
              const Icon = icons[i % icons.length];
              return (
                <motion.div
                  key={cap.title}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.4, delay: i * 0.06 }}
                  className="group rounded-xl border border-white/[0.08] bg-[#111114] p-5 transition-colors hover:border-white/[0.16]"
                >
                  <div className="flex items-start gap-4">
                    <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-emerald-500/20 bg-emerald-500/[0.08] text-emerald-400">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div>
                      <h3 className="text-base font-medium text-zinc-100">
                        {cap.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">
                        {cap.description}
                      </p>
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {cap.highlights.map((tag) => (
                          <span
                            key={tag}
                            className="rounded border border-white/[0.06] bg-white/[0.02] px-2 py-0.5 font-mono text-[11px] text-zinc-400"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
