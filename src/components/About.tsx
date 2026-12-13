"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Briefcase, Calendar, MapPin } from "lucide-react";
import { achievements, experience } from "@/data/profile";

const FOCUS_CARDS = [
  {
    id: "multi-agent",
    title: "Multi-Agent AI & RAG",
    subtitle: "5-agent LangGraph research workflows with ChromaDB, FastMCP & RAGAS.",
    detail:
      "Built OpsMind with task-based LLM routing (Llama 3.1 8B & 3.3 70B), 3-tier safety guardrails, and a 250-case golden evaluation dataset (47/47 passing tests).",
    icon: "/figma/exp-icon-1.png"
  },
  {
    id: "genai-sql",
    title: "Generative AI & QueryLoom",
    subtitle: "Natural-language Text-to-SQL powered by Google Gemini and LangChain.",
    detail:
      "Shipped QueryLoom using Gemini, LangChain, 2 relational SQLite databases, Streamlit, and Docker — deployed live on Render.",
    icon: "/figma/exp-icon-2.png"
  },
  {
    id: "bi-analytics",
    title: "BI Dashboards & SQL Analytics",
    subtitle: "Production Power BI, Excel, PostgreSQL, and MySQL reporting pipelines.",
    detail:
      "Applied across Kurved Technologies internship reporting and 7 analytics & database projects covering RFM cohorts, city expansion, and 3NF schemas.",
    icon: "/figma/exp-icon-3.png"
  },
  {
    id: "risk-ml",
    title: "ML Risk & Full-Stack Apps",
    subtitle: "Decision optimization with TypeScript, React, Express, and Gemini AI.",
    detail:
      "Engineered RiskLens to normalize 2,500+ credit profiles and optimize lending cutoffs using profit-utility cost-benefit thresholds.",
    icon: "/figma/exp-icon-4.png"
  }
];

export default function About() {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  return (
    <section id="about" className="relative overflow-hidden bg-base px-6 py-24">
      {/* Centered Figma purple glow behind the grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 opacity-80"
      >
        <Image
          src="/figma/gradient-orb.svg"
          alt=""
          width={625}
          height={700}
          className="h-full w-full object-contain"
        />
      </div>

      <div className="relative mx-auto max-w-5xl">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="section-eyebrow">01 — Experience &amp; Focus</p>
            <h2 className="mt-4 font-display text-3xl font-semibold tracking-[0.01em] text-white sm:text-4xl">
              Experience &amp; What I Build
            </h2>
          </div>
          <p className="max-w-md text-xs leading-relaxed text-muted sm:text-sm">
            Real-world data analytics internship experience paired with 4 core engineering
            pillars.
          </p>
        </div>

        {/* Experience Card from Resume */}
        <div className="mt-10 space-y-4">
          {experience.map((exp) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45 }}
              className="figma-exp-card rounded-[15px] p-6 sm:p-7"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex items-start gap-3.5">
                  <span className="mt-0.5 rounded-xl bg-[#7127BA]/25 p-2.5 text-[#C084FC] ring-1 ring-[#A362FF]/35">
                    <Briefcase size={18} />
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-semibold text-white">
                      {exp.role}
                    </h3>
                    <p className="mt-0.5 font-display text-sm font-medium text-[#C084FC]">
                      {exp.company}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-4 font-mono text-xs text-muted">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin size={12} className="text-[#A362FF]" />
                    {exp.location}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#3B1D63] bg-[#11071F]/70 px-3 py-1 text-[#E2D9F3]">
                    <Calendar size={12} className="text-[#A362FF]" />
                    {exp.period}
                  </span>
                </div>
              </div>

              <ul className="mt-4 space-y-2 border-t border-white/10 pt-4">
                {exp.bullets.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex items-start gap-2.5 text-xs leading-relaxed text-[#E2D9F3] sm:text-[13px]"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[#A362FF]" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Figma 2x2 Gradient Domain Cards */}
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {FOCUS_CARDS.map((card, i) => {
            const isOpen = expandedId === card.id;
            return (
              <motion.div
                key={card.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: i * 0.06 }}
                className="figma-exp-card card-interactive rounded-[15px] p-6"
              >
                <div className="flex items-center gap-5">
                  <Image
                    src={card.icon}
                    alt=""
                    width={88}
                    height={88}
                    aria-hidden="true"
                    className="h-20 w-20 flex-shrink-0 object-contain drop-shadow-[0_10px_20px_rgba(113,39,186,0.45)]"
                  />
                  <div className="min-w-0 flex-1">
                    <h3 className="font-display text-lg font-semibold leading-snug text-white sm:text-xl">
                      {card.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#D8CCF0]">
                      {card.subtitle}
                    </p>
                    <button
                      type="button"
                      onClick={() => setExpandedId(isOpen ? null : card.id)}
                      aria-expanded={isOpen}
                      className="mt-3.5 inline-flex items-center justify-center rounded-[10px] border border-[#693B93] bg-[#2C1250] px-4 py-1.5 font-display text-[10px] font-medium uppercase tracking-[0.08em] text-white transition hover:border-[#A362FF] hover:bg-[#38126D]"
                    >
                      {isOpen ? "SHOW LESS" : "LEARN MORE"}
                    </button>
                  </div>
                </div>

                {isOpen && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="mt-4 border-t border-white/10 pt-3.5 text-xs leading-relaxed text-[#E2D9F3]"
                  >
                    {card.detail}
                  </motion.div>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Highlights strip */}
        <div className="glass mt-6 rounded-2xl p-6">
          <p className="font-mono text-xs uppercase tracking-wider text-[#C084FC]">
            Key Highlights
          </p>
          <ul className="mt-3 grid gap-3 sm:grid-cols-3">
            {achievements.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-xs leading-relaxed text-[#E2D9F3]"
              >
                <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[#A362FF]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
