"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Award } from "lucide-react";
import { certifications } from "@/data/profile";

export default function Certifications() {
  const issuers = useMemo(() => {
    const unique = Array.from(new Set(certifications.map((c) => c.issuer)));
    return ["All", ...unique];
  }, []);

  const [selectedIssuer, setSelectedIssuer] = useState("All");

  const visibleCerts = useMemo(() => {
    if (selectedIssuer === "All") return certifications;
    return certifications.filter((c) => c.issuer === selectedIssuer);
  }, [selectedIssuer]);

  return (
    <section id="certifications" className="border-t border-border bg-base px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="section-eyebrow">05 — Certifications</p>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight sm:text-4xl">
              Learning <span className="text-gradient">documented</span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-1.5 rounded-xl border border-border bg-surface p-1">
            {issuers.map((issuer) => (
              <button
                key={issuer}
                type="button"
                onClick={() => setSelectedIssuer(issuer)}
                className={`rounded-lg px-3 py-1.5 font-mono text-xs transition ${
                  selectedIssuer === issuer
                    ? "bg-[#7127BA] font-semibold text-white"
                    : "text-muted hover:text-ink"
                }`}
              >
                {issuer}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visibleCerts.map((c, i) => (
            <motion.div
              key={c.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: i * 0.04 }}
              className="glass card-interactive flex items-start gap-3.5 rounded-2xl p-5"
            >
              <Award className="mt-0.5 flex-shrink-0 text-amber" size={20} />
              <div>
                <p className="font-display text-sm font-semibold">{c.name}</p>
                <p className="mt-1 font-mono text-xs text-muted">{c.issuer}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
