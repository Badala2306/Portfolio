"use client";

import { FileDown, ExternalLink } from "lucide-react";
import { profile } from "@/data/profile";

export default function ResumeSection() {
  return (
    <section id="resume" className="border-t border-border bg-base px-6 py-24">
      <div className="mx-auto max-w-4xl">
        <div className="flex justify-center">
          <p className="section-eyebrow">07 — Resume</p>
        </div>
        <h2 className="mt-4 text-center font-display text-3xl font-bold tracking-tight sm:text-4xl">
          One page, <span className="text-gradient">no fluff</span>
        </h2>

        <div className="glass mt-10 overflow-hidden rounded-2xl">
          <object
            data={profile.resumeFile}
            type="application/pdf"
            className="h-[600px] w-full"
            aria-label="Manan Badala's resume"
          >
            <p className="p-6 text-center text-sm text-muted">
              Your browser can&apos;t preview PDFs inline.{" "}
              <a
                href={profile.resumeFile}
                target="_blank"
                rel="noopener noreferrer"
                className="text-cyan underline"
              >
                Open the resume directly
              </a>
              .
            </p>
          </object>
        </div>

        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <a
            href={profile.resumeFile}
            download
            className="flex items-center gap-2 rounded-xl bg-[#7127BA] px-6 py-3 font-mono text-sm font-semibold text-white transition hover:bg-[#8232d4]"
          >
            <FileDown size={16} /> Download Resume (PDF)
          </a>
          <a
            href={profile.resumeFile}
            target="_blank"
            rel="noopener noreferrer"
            className="glass flex items-center gap-2 rounded-lg px-6 py-3 font-mono text-sm transition hover:border-cyan/40"
          >
            <ExternalLink size={16} /> Open in New Tab
          </a>
        </div>
      </div>
    </section>
  );
}
