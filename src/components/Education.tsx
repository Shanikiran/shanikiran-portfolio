"use client";

import { motion } from "framer-motion";
import { Award, GraduationCap } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { SectionHeading } from "./SectionHeading";

export function Education() {
  return (
    <section
      id="education"
      className="border-b border-white/[0.06] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          index="05"
          eyebrow="Credentials"
          title="Education & certifications."
        />

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Education */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="rounded-2xl border border-white/[0.08] bg-[#111114] p-6 sm:p-7"
          >
            <div className="mb-6 flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.16em] text-zinc-400">
              <GraduationCap className="h-4 w-4 text-emerald-400" />
              <span>Academic Degrees</span>
            </div>

            <div className="space-y-6">
              {portfolio.education.map((edu, idx) => (
                <div
                  key={edu.degree}
                  className={
                    idx > 0 ? "border-t border-white/[0.07] pt-6" : ""
                  }
                >
                  <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-start">
                    <h3 className="text-base font-medium text-zinc-100">
                      {edu.degree}
                    </h3>
                    <span className="shrink-0 font-mono text-xs text-emerald-400">
                      {edu.period}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-zinc-400">
                    {edu.institution}
                  </p>
                  <p className="mt-0.5 font-mono text-xs text-zinc-500">
                    {edu.location}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Certifications */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="rounded-2xl border border-white/[0.08] bg-[#111114] p-6 sm:p-7"
          >
            <div className="mb-6 flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.16em] text-zinc-400">
              <Award className="h-4 w-4 text-emerald-400" />
              <span>Certifications</span>
            </div>

            <div className="space-y-4">
              {portfolio.certifications.map((cert) => (
                <div
                  key={cert.title}
                  className="flex items-start justify-between gap-4 rounded-xl border border-white/[0.06] bg-black/25 px-4 py-3.5"
                >
                  <div>
                    <h3 className="text-sm font-medium text-zinc-100">
                      {cert.title}
                    </h3>
                    <p className="mt-0.5 text-xs text-zinc-400">
                      {cert.issuer}
                    </p>
                  </div>
                  <span className="shrink-0 rounded border border-white/[0.08] bg-white/[0.03] px-2 py-0.5 font-mono text-[11px] text-zinc-300">
                    {cert.year}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
