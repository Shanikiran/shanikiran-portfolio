"use client";

import { motion } from "framer-motion";
import { portfolio } from "@/data/portfolio";
import { SectionHeading } from "./SectionHeading";

export function Skills() {
  return (
    <section
      id="skills"
      className="border-b border-white/[0.06] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          index="04"
          eyebrow="Technical Stack"
          title="Tools & technologies I build with."
          description="Deep focus on the Java/Spring Boot backend, event-driven streaming, modern TypeScript frontends, cloud-native Kubernetes delivery, and practical AI tooling."
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {portfolio.skillGroups.map((group, idx) => (
            <motion.div
              key={group.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.04 }}
              className="flex flex-col rounded-xl border border-white/[0.08] bg-[#111114] p-5 transition-colors hover:border-white/[0.15]"
            >
              <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-emerald-400">
                {group.title}
              </div>
              <p className="mt-1 text-xs text-zinc-500">{group.description}</p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-md border border-white/[0.07] bg-white/[0.025] px-2 py-1 font-mono text-[11px] text-zinc-300 transition-colors hover:border-emerald-500/30 hover:text-zinc-100"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
