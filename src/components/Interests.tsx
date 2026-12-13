"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Dumbbell, Music, Trophy, Mountain, Sparkles } from "lucide-react";
import { interests, type Interest } from "@/data/profile";

const ICON_MAP: Record<Interest["icon"], typeof Dumbbell> = {
  dumbbell: Dumbbell,
  music: Music,
  trophy: Trophy,
  mountain: Mountain,
  sparkles: Sparkles
};

export default function Interests() {
  const [activeId, setActiveId] = useState<string>(interests[0]?.id ?? "");
  const activeInterest = interests.find((item) => item.id === activeId) ?? interests[0];

  return (
    <section id="interests" className="border-t border-border bg-surface px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <p className="section-eyebrow">06 — Beyond Code</p>
        <h2 className="mt-4 font-display text-3xl font-bold tracking-tight sm:text-4xl">
          What keeps me <span className="text-gradient">energized</span> outside work
        </h2>
        <p className="mt-3 max-w-2xl text-sm text-muted">
          Click any card to explore how my free-time routines — fitness, music, cricket,
          and mountain treks — keep me sharp, curious, and balanced.
        </p>

        <div className="mt-10 grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            {interests.map((item, i) => {
              const Icon = ICON_MAP[item.icon] ?? Sparkles;
              const isSelected = item.id === activeInterest?.id;

              return (
                <motion.button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveId(item.id)}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.06 }}
                  className={`glass card-interactive flex w-full items-start gap-4 rounded-2xl p-5 text-left ${
                    isSelected
                      ? "border-cyan/60 shadow-[0_0_24px_rgba(34,211,238,0.1)]"
                      : ""
                  }`}
                >
                  <span
                    className={`rounded-xl p-3 transition ${
                      isSelected ? "bg-[#7127BA] text-white" : "bg-surface-2 text-[#A362FF]"
                    }`}
                  >
                    <Icon size={20} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display text-base font-semibold">{item.title}</h3>
                      {isSelected && (
                        <span className="font-mono text-[10px] uppercase tracking-wider text-amber">
                          Active
                        </span>
                      )}
                    </div>
                    <p className="mt-1 font-mono text-xs text-muted">{item.tagline}</p>
                  </div>
                </motion.button>
              );
            })}
          </div>

          {activeInterest && (
            <motion.div
              key={activeInterest.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="glass flex flex-col justify-between rounded-2xl border-cyan/30 p-7"
            >
              <div>
                <div className="flex items-center gap-3">
                  {(() => {
                    const ActiveIcon = ICON_MAP[activeInterest.icon] ?? Sparkles;
                    return (
                      <span className="rounded-xl bg-cyan/15 p-3 text-cyan">
                        <ActiveIcon size={24} />
                      </span>
                    );
                  })()}
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-amber">
                      Free-Time Spotlight
                    </p>
                    <h3 className="font-display text-2xl font-semibold">
                      {activeInterest.title}
                    </h3>
                  </div>
                </div>

                <p className="mt-5 text-[15px] leading-relaxed text-muted">
                  {activeInterest.description}
                </p>
              </div>

              <div className="mt-6 border-t border-border pt-5">
                <p className="font-mono text-[11px] uppercase tracking-wider text-cyan">
                  Highlights
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {activeInterest.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-border bg-surface-2 px-3 py-1 font-mono text-xs text-ink/90"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
