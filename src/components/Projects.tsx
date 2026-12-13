"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Github,
  ArrowUpRight,
  Search,
  X,
  Eye,
  Database,
  BarChart3,
  Cpu
} from "lucide-react";
import { projects, profile, type Project } from "@/data/profile";

function ProjectPreview({
  project,
  tall = false
}: {
  project: Project;
  tall?: boolean;
}) {
  const heightClass = tall ? "h-52 sm:h-60" : "h-36";

  if (project.slug === "opsmind") {
    return (
      <div
        className={`relative ${heightClass} w-full overflow-hidden rounded-xl border border-[#3B1D63] bg-gradient-to-br from-[#130428] via-[#1B0B33] to-[#261045] p-4`}
      >
        <div className="flex items-center justify-between font-mono text-[10px] text-muted">
          <span className="text-[#C084FC]">LANGGRAPH · 5-AGENT RAG</span>
          <span>MCP + CHROMADB</span>
        </div>
        <svg viewBox="0 0 280 95" className="mt-3 h-[76%] w-full" aria-hidden="true">
          <line x1="56" y1="48" x2="108" y2="24" stroke="#A362FF" strokeOpacity="0.65" strokeWidth="1.6" />
          <line x1="56" y1="48" x2="108" y2="72" stroke="#A362FF" strokeOpacity="0.65" strokeWidth="1.6" />
          <line x1="168" y1="24" x2="212" y2="48" stroke="#E879F9" strokeOpacity="0.7" strokeWidth="1.6" />
          <line x1="168" y1="72" x2="212" y2="48" stroke="#E879F9" strokeOpacity="0.7" strokeWidth="1.6" />
          <rect x="6" y="34" width="56" height="26" rx="6" fill="#1A0B2E" stroke="#A362FF" strokeOpacity="0.7" />
          <rect x="104" y="11" width="66" height="24" rx="6" fill="#1A0B2E" stroke="#9857D3" strokeOpacity="0.6" />
          <rect x="104" y="59" width="66" height="24" rx="6" fill="#1A0B2E" stroke="#9857D3" strokeOpacity="0.6" />
          <rect x="208" y="34" width="66" height="26" rx="6" fill="#2C1250" stroke="#E879F9" strokeOpacity="0.85" />
          <text x="34" y="50" textAnchor="middle" fill="#FFFFFF" fontSize="8" fontFamily="monospace">
            planner
          </text>
          <text x="137" y="26" textAnchor="middle" fill="#CCD6F6" fontSize="8" fontFamily="monospace">
            web_rag
          </text>
          <text x="137" y="74" textAnchor="middle" fill="#CCD6F6" fontSize="8" fontFamily="monospace">
            chromadb
          </text>
          <text x="241" y="50" textAnchor="middle" fill="#E879F9" fontSize="8" fontFamily="monospace">
            critic_out
          </text>
        </svg>
      </div>
    );
  }

  if (project.slug === "text-to-sql") {
    return (
      <div
        className={`relative ${heightClass} flex w-full flex-col justify-between overflow-hidden rounded-xl border border-[#3B1D63] bg-gradient-to-br from-[#130428] via-[#1B0B33] to-[#261045] p-4`}
      >
        <div className="flex items-center justify-between font-mono text-[10px] text-muted">
          <span className="text-[#C084FC]">QUERYLOOM · GEMINI</span>
          <span className="text-[#E879F9]">NL → SQL</span>
        </div>
        <div className="my-auto space-y-2.5 font-mono text-[11px]">
          <div className="rounded-lg border border-[#3B1D63] bg-[#11071F]/80 px-3 py-2 text-white/90">
            &gt; &quot;Show top 5 revenue products this quarter&quot;
          </div>
          <div className="rounded-lg border border-[#A362FF]/45 bg-[#251043]/80 px-3 py-2 text-[#E9D5FF]">
            SELECT product_name, SUM(revenue) FROM orders GROUP BY 1 LIMIT 5;
          </div>
        </div>
        <div className="flex items-center justify-between font-mono text-[10px] text-muted">
          <span>2 SQLite DBs · Streamlit</span>
          <span className="text-[#A362FF]">Live on Render</span>
        </div>
      </div>
    );
  }

  if (project.slug === "risklens") {
    return (
      <div
        className={`relative ${heightClass} w-full overflow-hidden rounded-xl border border-[#3B1D63] bg-gradient-to-br from-[#130428] via-[#1B0B33] to-[#261045] p-4`}
      >
        <div className="flex items-center justify-between font-mono text-[10px] text-muted">
          <span className="text-[#C084FC]">CREDIT RISK · ML</span>
          <span>THRESHOLD p*</span>
        </div>
        <svg viewBox="0 0 280 86" className="mt-3 h-[74%] w-full" aria-hidden="true">
          <line x1="158" y1="8" x2="158" y2="78" stroke="#E879F9" strokeDasharray="3 3" strokeWidth="1.5" />
          <path d="M 10 68 Q 70 64 120 44 T 268 14" fill="none" stroke="#A362FF" strokeWidth="2.4" />
          <circle cx="158" cy="30" r="5" fill="#E879F9" />
          <text x="167" y="26" fill="#E879F9" fontSize="8.5" fontFamily="monospace">
            optimal p*
          </text>
        </svg>
      </div>
    );
  }

  // Fallback preview for spotlight/modal if needed
  const heights =
    project.slug === "monday-coffee"
      ? [88, 72, 64, 48, 38, 28]
      : project.slug === "netflix-dashboard"
      ? [66, 86, 54, 78, 92, 60]
      : [52, 68, 84, 62, 92, 74];

  return (
    <div
      className={`relative ${heightClass} w-full overflow-hidden rounded-xl border border-[#3B1D63] bg-gradient-to-br from-[#130428] via-[#1B0B33] to-[#261045] p-4`}
    >
      <div className="flex items-center justify-between font-mono text-[10px] text-muted">
        <span className="text-[#C084FC]">{project.category.toUpperCase()}</span>
        <span className="text-[#E879F9]">{project.stack[0]}</span>
      </div>
      <div className="mt-3 flex h-20 items-end gap-2.5 px-1">
        {heights.map((h, idx) => (
          <div key={idx} className="flex h-full flex-1 items-end rounded-t-md bg-[#1A0B2E]">
            <div
              className="w-full rounded-t-md"
              style={{
                height: `${h}%`,
                background:
                  idx < 2
                    ? "linear-gradient(180deg, #E879F9 0%, #7127BA 100%)"
                    : "linear-gradient(180deg, #A362FF 0%, #4F228D 100%)"
              }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Projects() {
  const categories = useMemo(() => {
    const present = Array.from(new Set(projects.map((p) => p.category)));
    return ["All", ...present] as const;
  }, []);

  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [query, setQuery] = useState("");
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  useEffect(() => {
    if (!activeProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeProject]);

  const showSpotlight = selectedCategory === "All" && query.trim() === "";
  const featuredProjects = useMemo(() => projects.slice(0, 3), []);

  const filteredProjects = useMemo(() => {
    const q = query.trim().toLowerCase();
    const baseList = showSpotlight
      ? projects.slice(3, 7)
      : selectedCategory === "Data Analytics" && !q
      ? projects.filter((p) => p.category === "Data Analytics").slice(0, 4)
      : projects;

    return baseList.filter((p) => {
      const matchesCat = selectedCategory === "All" || p.category === selectedCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.stack.some((s) => s.toLowerCase().includes(q))
      );
    });
  }, [selectedCategory, query, showSpotlight]);

  return (
    <section id="projects" className="relative overflow-hidden bg-surface px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="section-eyebrow">04 — Projects</p>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Featured <span className="text-gradient">AI &amp; Analytics</span> Work
            </h2>
            <p className="mt-3 max-w-xl text-sm text-muted">
              Multi-agent RAG, generative Text-to-SQL, ML risk intelligence, and executive BI
              dashboards shipped on GitHub.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="relative">
              <Search
                size={14}
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search LangGraph, SQL, Power BI..."
                aria-label="Filter projects by keyword or stack"
                className="w-64 rounded-xl border border-border bg-base/85 py-2.5 pl-9 pr-3 font-mono text-xs text-white outline-none transition focus:border-[#A362FF]"
              />
            </div>

            <div className="flex flex-wrap gap-1.5 rounded-xl border border-border bg-base/80 p-1">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`rounded-lg px-3 py-1.5 font-mono text-xs transition ${
                    selectedCategory === cat
                      ? "bg-[#7127BA] font-semibold text-white"
                      : "text-muted hover:text-white"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Figma Alternating Overlapping Featured Project Rows */}
        {showSpotlight && (
          <div className="mt-16 space-y-20">
            {featuredProjects.map((project, index) => {
              const reversed = index % 2 === 1;

              return (
                <motion.div
                  key={project.slug}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                  className="relative grid items-center gap-6 lg:grid-cols-12"
                >
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute top-1/2 h-80 w-80 -translate-y-1/2 rounded-full bg-[#7127BA]/25 blur-[110px] ${
                      reversed ? "left-10" : "right-10"
                    }`}
                  />

                  <div
                    className={`relative z-20 lg:col-span-6 ${
                      reversed ? "lg:order-2 lg:text-right" : "lg:order-1"
                    }`}
                  >
                    <p className="font-display text-sm font-semibold tracking-[0.02em] text-[#9857D3]">
                      Featured Project · {project.category}
                    </p>
                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      className={`mt-1 block font-display text-2xl font-semibold tracking-[0.01em] text-[#E9D5FF] transition hover:text-white sm:text-3xl ${
                        reversed ? "lg:ml-auto" : ""
                      }`}
                    >
                      {project.title}
                    </button>

                    <div
                      className={`figma-project-glass mt-5 rounded-[14px] p-5 text-left sm:p-6 ${
                        reversed ? "lg:-ml-16" : "lg:-mr-16"
                      }`}
                    >
                      <p className="text-sm leading-relaxed text-[#E2D9F3] sm:text-[15px]">
                        {project.description}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {project.stack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-[#3B1D63] bg-[#11071F]/70 px-2.5 py-1 font-mono text-[11px] text-[#C084FC]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div
                      className={`mt-4 flex flex-wrap items-center gap-4 ${
                        reversed ? "lg:justify-end" : ""
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setActiveProject(project)}
                        className="inline-flex items-center gap-1.5 font-mono text-xs text-[#E2D9F3] transition hover:text-[#A362FF]"
                      >
                        <Eye size={15} /> Case study
                      </button>
                      {project.liveDemo && (
                        <a
                          href={project.liveDemo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-mono text-xs text-[#E879F9] transition hover:underline"
                        >
                          Live Demo <ArrowUpRight size={14} />
                        </a>
                      )}
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-mono text-xs text-white transition hover:text-[#A362FF]"
                      >
                        <Github size={15} /> GitHub
                      </a>
                    </div>
                  </div>

                  <div
                    className={`relative z-10 lg:col-span-6 ${
                      reversed ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      className="group block w-full rounded-[16px] border border-[#3B1D63] bg-[#2B0B3A]/85 p-3 text-left shadow-2xl transition hover:border-[#A362FF]/60 sm:p-4"
                      aria-label={`Inspect ${project.title}`}
                    >
                      <ProjectPreview project={project} tall />
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}

        {/* Compact Analytics & Database Cards */}
        {showSpotlight && filteredProjects.length > 0 && (
          <div className="mt-16 border-t border-border pt-12">
            <h3 className="font-display text-xl font-semibold text-white sm:text-2xl">
              Analytics &amp; Database Projects
            </h3>
            <p className="mt-1 text-xs text-muted sm:text-sm">
              Concise SQL, Power BI, and Excel case studies — click any card for full details.
            </p>
          </div>
        )}

        {filteredProjects.length === 0 ? (
          <div className="glass mt-10 rounded-2xl p-8 text-center">
            <p className="font-display text-lg font-semibold text-white">
              No matching projects
            </p>
            <p className="mt-2 text-sm text-muted">
              Try clearing your search filter to view all {projects.length} projects.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setSelectedCategory("All");
              }}
              className="mt-4 rounded-xl bg-[#7127BA] px-4 py-2 font-mono text-xs font-semibold text-white"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {filteredProjects.map((p, i) => {
              const Icon =
                p.category === "AI / ML"
                  ? Cpu
                  : p.slug === "bookstore-db" || p.slug === "monday-coffee"
                  ? Database
                  : BarChart3;

              return (
                <motion.article
                  key={p.slug}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: (i % 4) * 0.04 }}
                  className="glass card-interactive group flex flex-col justify-between rounded-xl p-4 sm:p-5"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-2.5">
                        <span className="rounded-lg bg-[#7127BA]/25 p-2 text-[#C084FC] ring-1 ring-[#A362FF]/25">
                          <Icon size={15} />
                        </span>
                        <button
                          type="button"
                          onClick={() => setActiveProject(p)}
                          className="text-left font-display text-base font-semibold text-white transition group-hover:text-[#A362FF]"
                        >
                          {p.title}
                        </button>
                      </div>
                      <span className="flex-shrink-0 rounded-full border border-[#3B1D63] bg-base/80 px-2.5 py-0.5 font-mono text-[10px] text-[#E879F9]">
                        {p.metric}
                      </span>
                    </div>

                    <p className="mt-2.5 line-clamp-2 text-xs leading-relaxed text-muted">
                      {p.description}
                    </p>
                  </div>

                  <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 border-t border-border/80 pt-3">
                    <div className="flex flex-wrap gap-1.5">
                      {p.stack.slice(0, 3).map((s) => (
                        <span
                          key={s}
                          className="rounded bg-base/75 px-2 py-0.5 font-mono text-[10px] text-[#E2D9F3]"
                        >
                          {s}
                        </span>
                      ))}
                      {p.stack.length > 3 && (
                        <span className="rounded bg-base/75 px-2 py-0.5 font-mono text-[10px] text-muted">
                          +{p.stack.length - 3}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setActiveProject(p)}
                        className="inline-flex items-center gap-1 font-mono text-[11px] text-muted transition hover:text-[#A362FF]"
                      >
                        <Eye size={13} /> Details
                      </button>
                      {p.liveDemo && (
                        <a
                          href={p.liveDemo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-0.5 font-mono text-[11px] text-[#E879F9] transition hover:underline"
                        >
                          Live <ArrowUpRight size={12} />
                        </a>
                      )}
                      <a
                        href={p.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-[11px] text-white/90 transition hover:text-[#A362FF]"
                        aria-label={`View ${p.title} on GitHub`}
                      >
                        <Github size={13} /> GitHub
                      </a>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}

        {/* GitHub CTA for additional projects */}
        <div className="glass mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border-[#3B1D63] px-6 py-5">
          <div>
            <p className="font-display text-base font-semibold text-white">
              Looking for more analytics, Excel &amp; SQL projects?
            </p>
            <p className="mt-1 text-xs text-muted sm:text-sm">
              Visit my GitHub profile to explore all repositories, dashboards, and notebooks:{" "}
              <a
                href={`${profile.github}?tab=repositories`}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-[#C084FC] underline decoration-[#7127BA] underline-offset-4 hover:text-white"
              >
                github.com/{profile.githubUsername}
              </a>
            </p>
          </div>
          <a
            href={`${profile.github}?tab=repositories`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-[#7127BA] px-4 py-2.5 font-mono text-xs font-semibold text-white transition hover:bg-[#8232d4]"
          >
            <Github size={15} /> Visit GitHub <ArrowUpRight size={14} />
          </a>
        </div>
      </div>

      {activeProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#11071F]/85 p-4 backdrop-blur-md"
          onClick={() => setActiveProject(null)}
          role="dialog"
          aria-modal="true"
          aria-label={activeProject.title}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass relative w-full max-w-xl rounded-2xl border-[#A362FF]/45 p-6 sm:p-7"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveProject(null)}
              aria-label="Close project details"
              className="absolute right-4 top-4 rounded-xl border border-border bg-base/75 p-2 text-muted transition hover:border-[#A362FF] hover:text-white"
            >
              <X size={16} />
            </button>

            <span className="inline-flex items-center gap-1 rounded-full border border-[#7127BA]/45 bg-[#2C1250] px-2.5 py-0.5 font-mono text-[10px] text-[#C084FC]">
              {activeProject.category}
            </span>
            <h3 className="mt-2.5 pr-8 font-display text-2xl font-semibold text-white">
              {activeProject.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#E2D9F3]">
              {activeProject.description}
            </p>

            <div className="mt-5 rounded-xl border border-border bg-base/75 p-4">
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#A362FF]">
                Impact &amp; Key Work
              </p>
              <ul className="mt-3 space-y-2">
                {activeProject.features.map((f) => (
                  <li key={f} className="flex gap-2.5 text-xs text-[#E2D9F3]">
                    <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[#E879F9]" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-3 font-mono text-xs text-[#E879F9]">
                {activeProject.metric}
              </p>
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {activeProject.stack.map((s) => (
                <span
                  key={s}
                  className="rounded-lg border border-border bg-surface-2 px-2.5 py-1 font-mono text-xs text-[#C084FC]"
                >
                  {s}
                </span>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap justify-end gap-3 border-t border-border pt-4">
              {activeProject.liveDemo && (
                <a
                  href={activeProject.liveDemo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass card-interactive flex items-center gap-1.5 rounded-xl px-4 py-2.5 font-mono text-xs text-white"
                >
                  Live Demo <ArrowUpRight size={14} />
                </a>
              )}
              <a
                href={activeProject.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-xl bg-[#7127BA] px-4 py-2.5 font-mono text-xs font-semibold text-white transition hover:bg-[#8232d4]"
              >
                <Github size={14} /> View on GitHub
              </a>
            </div>
          </motion.div>
        </div>
      )}
    </section>
  );
}
