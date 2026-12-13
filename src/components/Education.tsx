"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { GraduationCap, MapPin, Calendar, BookOpen, ChevronDown } from "lucide-react";
import { qualifications } from "@/data/profile";

export default function Education() {
  const [expandedId, setExpandedId] = useState<string>(qualifications[0]?.id ?? "");

  return (
    <section id="education" className="border-t border-border bg-surface px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <p className="section-eyebrow">02 — Academic Qualifications</p>
        <h2 className="mt-4 font-display text-3xl font-bold tracking-tight sm:text-4xl">
          Foundation built through <span className="text-gradient">engineering &amp; CS</span>
        </h2>

        <div className="relative mt-12 space-y-6 before:absolute before:left-4 before:top-4 before:hidden before:h-[calc(100%-32px)] before:w-px before:bg-gradient-to-b before:from-cyan/60 before:to-border md:before:block">
          {qualifications.map((q, idx) => {
            const isExpanded = expandedId === q.id;
            const hasDetails = Boolean(q.highlights?.length || q.coursework?.length);

            return (
              <motion.div
                key={q.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="relative md:pl-12"
              >
                <span className="absolute left-2.5 top-8 hidden h-3.5 w-3.5 rounded-full border-2 border-cyan bg-base shadow-[0_0_12px_rgba(34,211,238,0.6)] md:block" />

                <div
                  className={`glass card-interactive rounded-2xl p-6 sm:p-7 ${
                    isExpanded ? "border-cyan/40" : ""
                  }`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan/25 bg-cyan/10 px-3 py-1 font-mono text-[11px] text-cyan">
                          <GraduationCap size={13} />
                          {q.level}
                        </span>
                        <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted">
                          <Calendar size={12} />
                          {q.period}
                        </span>
                      </div>

                      <h3 className="mt-3 font-display text-xl font-semibold text-ink">
                        {q.degree}
                      </h3>
                      <p className="mt-1 text-sm text-ink/90">{q.institution}</p>
                      <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-muted">
                        <MapPin size={12} className="text-cyan" />
                        {q.location}
                      </p>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="rounded-xl border border-border bg-base/70 px-4 py-2.5 text-right">
                        <p className="font-mono text-[10px] uppercase tracking-wider text-muted">
                          {q.scoreLabel}
                        </p>
                        <p className="font-display text-lg font-semibold text-amber">{q.score}</p>
                      </div>

                      {hasDetails && (
                        <button
                          type="button"
                          onClick={() => setExpandedId(isExpanded ? "" : q.id)}
                          aria-expanded={isExpanded}
                          aria-label={`Toggle details for ${q.degree}`}
                          className="rounded-xl border border-border bg-surface-2 p-2.5 text-muted transition hover:border-cyan/40 hover:text-cyan"
                        >
                          <ChevronDown
                            size={16}
                            className={`transition-transform duration-200 ${
                              isExpanded ? "rotate-180 text-cyan" : ""
                            }`}
                          />
                        </button>
                      )}
                    </div>
                  </div>

                  {isExpanded && hasDetails && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.25 }}
                      className="mt-6 grid gap-6 border-t border-border pt-6 md:grid-cols-2"
                    >
                      {q.highlights && q.highlights.length > 0 && (
                        <div>
                          <p className="font-mono text-xs uppercase tracking-wider text-cyan">
                            Academic Highlights
                          </p>
                          <ul className="mt-3 space-y-2">
                            {q.highlights.map((item) => (
                              <li key={item} className="flex gap-2.5 text-sm text-muted">
                                <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-amber" />
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {q.coursework && q.coursework.length > 0 && (
                        <div>
                          <p className="flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-cyan">
                            <BookOpen size={13} /> Relevant Coursework
                          </p>
                          <div className="mt-3 flex flex-wrap gap-2">
                            {q.coursework.map((course) => (
                              <span
                                key={course}
                                className="rounded-lg border border-border bg-base/60 px-3 py-1.5 font-mono text-xs text-ink/90 transition hover:border-cyan/40 hover:text-cyan"
                              >
                                {course}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </motion.div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
