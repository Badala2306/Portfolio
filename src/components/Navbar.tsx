"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { profile } from "@/data/profile";

const links = [
  { href: "#top", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#education", label: "Education" },
  { href: "#skills", label: "Stack" },
  { href: "#projects", label: "Projects" },
  { href: "#interests", label: "Interests" },
  { href: "#resume", label: "Resume" },
  { href: "#contact", label: "Contact" }
];

export default function Navbar() {
  const [progress, setProgress] = useState(0);
  const [activeId, setActiveId] = useState("top");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? Math.min(100, Math.max(0, (y / docHeight) * 100)) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = links.map((l) => l.href.slice(1));
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0.1, 0.35] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="fixed top-0 z-50 w-full bg-[#1A0B2E]/95 shadow-[0px_6px_22px_-3px_rgba(0,0,0,0.35)] backdrop-blur-md">
      <div className="h-[2px] w-full bg-transparent">
        <div
          className="h-full bg-gradient-to-r from-[#7127BA] via-[#A362FF] to-[#E879F9] transition-[width] duration-150"
          style={{ width: `${progress}%` }}
        />
      </div>

      <nav
        aria-label="Primary navigation"
        className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4"
      >
        <a
          href="#top"
          className="flex items-center gap-3 font-display text-lg font-semibold tracking-wide text-white"
        >
          {/* Figma-style geometric monogram mark */}
          <svg
            width="30"
            height="34"
            viewBox="0 0 32 36"
            fill="none"
            aria-hidden="true"
            className="text-white"
          >
            <path
              d="M4 6H28L14 18L28 30H4"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="24" cy="18" r="2.5" fill="#A362FF" />
          </svg>
          <span className="hidden sm:inline">{profile.name.split(" ")[0]}</span>
        </a>

        <ul className="hidden items-center gap-7 font-display text-[15px] font-semibold tracking-[0.02em] text-white/80 lg:flex">
          {links.map((l) => {
            const isActive = activeId === l.href.slice(1);
            return (
              <li key={l.href}>
                <a
                  href={l.href}
                  className={`transition-colors hover:text-[#A362FF] ${
                    isActive ? "text-[#A362FF]" : ""
                  }`}
                >
                  {l.label}
                </a>
              </li>
            );
          })}
        </ul>

        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          className="rounded-lg border border-border bg-surface-2 p-2 text-white lg:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={open}
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </nav>

      {open && (
        <ul className="border-t border-border bg-[#1A0B2E] px-6 py-4 font-display text-sm font-semibold lg:hidden">
          {links.map((l) => {
            const isActive = activeId === l.href.slice(1);
            return (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className={`block rounded-lg px-3 py-2.5 transition-colors hover:text-[#A362FF] ${
                    isActive ? "bg-surface-2 text-[#A362FF]" : "text-white/85"
                  }`}
                >
                  {l.label}
                </a>
              </li>
            );
          })}
        </ul>
      )}
    </header>
  );
}
