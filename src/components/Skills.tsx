"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { skillCategories } from "@/data/profile";

export default function Skills() {
  const [selectedId, setSelectedId] = useState<string>("all");

  const visibleCategories =
    selectedId === "all"
      ? skillCategories
      : skillCategories.filter((c) => c.id === selectedId);

  const allItems = visibleCategories.flatMap((c) => c.items);
  const splitIndex = Math.ceil(allItems.length / 2);
  const topRow = allItems.slice(0, splitIndex);
  const bottomRow = allItems.slice(splitIndex);

  return (
    <section id="skills" className="relative overflow-hidden bg-base px-6 py-24">
      <div className="relative mx-auto max-w-5xl text-center">
        <p className="section-eyebrow">03 — Tech Stack</p>
        <h2 className="mt-5 font-display text-2xl font-medium leading-snug tracking-[0.01em] text-white sm:text-3xl">
          Focused on building{" "}
          <span className="text-[#A362FF]">production-ready</span> Analytics &amp; AI
          systems
        </h2>
        <p className="mt-2 text-sm text-muted">
          Multi-agent LLM pipelines, relational data warehouses, and executive BI tools
        </p>

        {/* Interactive Domain Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter tech stack"
          className="mt-8 inline-flex flex-wrap justify-center gap-1.5 rounded-xl border border-border bg-surface p-1.5"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedId === "all"}
            onClick={() => setSelectedId("all")}
            className={`rounded-lg px-3.5 py-1.5 font-mono text-xs transition ${
              selectedId === "all"
                ? "bg-[#7127BA] font-semibold text-white"
                : "text-muted hover:text-white"
            }`}
          >
            All Stack
          </button>
          {skillCategories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={selectedId === cat.id}
              onClick={() => setSelectedId(cat.id)}
              className={`rounded-lg px-3.5 py-1.5 font-mono text-xs transition ${
                selectedId === cat.id
                  ? "bg-[#7127BA] font-semibold text-white"
                  : "text-muted hover:text-white"
              }`}
            >
              {cat.title.split(" &")[0]}
            </button>
          ))}
        </div>

        {/* Two centered rows of tech badges matching the Figma node cluster */}
        <motion.div
          key={selectedId}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="mt-10 space-y-3"
        >
          <div className="flex flex-wrap justify-center gap-2.5">
            {topRow.map((item) => (
              <span
                key={item}
                className="rounded-full border border-[#3B1D63] bg-[#18181B]/90 px-4 py-2 font-mono text-xs text-[#E2D9F3] shadow-[0_4px_16px_rgba(17,7,31,0.6)] transition hover:-translate-y-0.5 hover:border-[#A362FF] hover:text-white"
              >
                {item}
              </span>
            ))}
          </div>
          {bottomRow.length > 0 && (
            <div className="flex flex-wrap justify-center gap-2.5">
              {bottomRow.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-[#3B1D63] bg-[#18181B]/90 px-4 py-2 font-mono text-xs text-[#E2D9F3] shadow-[0_4px_16px_rgba(17,7,31,0.6)] transition hover:-translate-y-0.5 hover:border-[#A362FF] hover:text-white"
                >
                  {item}
                </span>
              ))}
            </div>
          )}
        </motion.div>

        {/* Radiating connector lines + Figma Orbiting Glowing Core */}
        <div className="relative mx-auto mt-4 flex h-64 max-w-3xl items-center justify-center sm:h-72">
          <svg
            viewBox="0 0 600 180"
            className="pointer-events-none absolute -top-4 h-44 w-full opacity-55"
            aria-hidden="true"
          >
            <g stroke="#7127BA" strokeWidth="1.2" fill="none">
              <path d="M 90 0 Q 210 70 300 140" />
              <path d="M 165 0 Q 240 65 300 140" />
              <path d="M 240 0 Q 275 65 300 140" />
              <path d="M 360 0 Q 325 65 300 140" />
              <path d="M 435 0 Q 360 65 300 140" />
              <path d="M 510 0 Q 390 70 300 140" />
            </g>
          </svg>

          {/* Orbit rings from Figma */}
          <Image
            src="/figma/orbit-ring-1.svg"
            alt=""
            width={881}
            height={269}
            aria-hidden="true"
            className="pointer-events-none absolute bottom-2 w-full max-w-[640px] opacity-75"
          />
          <Image
            src="/figma/orbit-ring-2.svg"
            alt=""
            width={764}
            height={269}
            aria-hidden="true"
            className="pointer-events-none absolute bottom-4 w-[86%] max-w-[540px] opacity-75"
          />
          <Image
            src="/figma/orbit-ring-3.svg"
            alt=""
            width={695}
            height={269}
            aria-hidden="true"
            className="pointer-events-none absolute bottom-6 w-[74%] max-w-[460px] opacity-75"
          />

          {/* Central Glowing Orb */}
          <div className="relative z-10 mt-10 flex h-36 w-36 items-center justify-center">
            <Image
              src="/figma/orbit-core.svg"
              alt=""
              width={180}
              height={180}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full object-contain"
            />
            <div className="relative flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-[#7127BA] to-[#2C1250] shadow-[0_0_50px_rgba(163,98,255,0.65)] ring-1 ring-[#A362FF]/50">
              <span className="font-display text-2xl font-bold tracking-wider text-white">
                MB
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
