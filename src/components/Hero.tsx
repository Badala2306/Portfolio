"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Github, Linkedin, FileDown, Mail, ArrowRight } from "lucide-react";
import ParticleGrid from "./ParticleGrid";
import { profile } from "@/data/profile";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center overflow-hidden bg-base pb-20 pt-28 sm:pt-32"
    >
      <ParticleGrid />

      {/* Atmospheric violet glows matching the Figma background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/4 top-28 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-[#7127BA]/25 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-1/4 top-1/3 h-[360px] w-[360px] rounded-full bg-[#9857D3]/20 blur-[140px]"
      />

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 px-6 lg:grid-cols-12">
        {/* Left Column: Figma Avatar + Headline + Role & CTAs */}
        <div className="relative z-20 lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col items-center gap-6 sm:flex-row sm:items-center sm:gap-8"
          >
            {/* Left Avatar Cluster */}
            <div className="relative flex-shrink-0">
              <div className="relative flex h-48 w-48 items-center justify-center sm:h-52 sm:w-52">
                <Image
                  src="/figma/avatar-glow.svg"
                  alt=""
                  width={258}
                  height={259}
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 h-full w-full object-contain"
                />
                <Image
                  src="/figma/avatar.png"
                  alt="Manan Badala stylized 3D avatar"
                  width={176}
                  height={208}
                  priority
                  className="relative z-10 h-40 w-32 object-contain drop-shadow-[0_12px_28px_rgba(113,39,186,0.45)] sm:h-44 sm:w-36"
                />
              </div>
            </div>

            {/* Headline Block (greeting sits cleanly above kicker — zero overlap) */}
            <div className="relative z-20 text-center sm:text-left">
              <div className="mb-3 flex items-center justify-center gap-2 sm:justify-start">
                <Image
                  src="/figma/arrow.svg"
                  alt=""
                  width={92}
                  height={82}
                  aria-hidden="true"
                  className="hidden h-10 w-12 -scale-y-100 rotate-[-148deg] opacity-90 sm:block"
                />
                <p
                  className="font-display text-sm tracking-[-0.01em] sm:text-base"
                  style={{ color: "#F5F3FF" }}
                >
                  Hello! I Am{" "}
                  <span className="font-semibold" style={{ color: "#C084FC" }}>
                    {profile.name}
                  </span>
                </p>
              </div>

              <p
                className="font-display text-sm font-medium tracking-[0.03em] underline decoration-[#A362FF] underline-offset-4 sm:text-base"
                style={{ color: "#E9D5FF" }}
              >
                Building with data &amp; code
              </p>

              <h1
                className="mt-3 font-display text-3xl font-semibold leading-[1.15] tracking-[0.01em] sm:text-4xl xl:text-[44px]"
                style={{ color: "#FFFFFF" }}
              >
                Turning raw data
                <br />
                into{" "}
                <span
                  className="relative mx-1 inline-block px-3"
                  style={{ color: "#C084FC" }}
                >
                  insight
                  <Image
                    src="/figma/word-oval.svg"
                    alt=""
                    width={189}
                    height={58}
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 h-full w-full object-fill"
                  />
                </span>
                ...
              </h1>

              <p
                className="mt-4 text-xs tracking-[0.02em] sm:text-[13px]"
                style={{ color: "#D8CCF0" }}
              >
                Where clean data pipelines meet practical AI.
              </p>
            </div>
          </motion.div>

          {/* Role & Bio Block */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.15 }}
            className="mt-10 sm:mt-12"
          >
            <h2
              className="font-display text-2xl font-semibold tracking-[0.01em] sm:text-4xl"
              style={{ color: "#FFFFFF" }}
            >
              I&apos;m a {profile.title}.
              <span className="animate-blink" style={{ color: "#A362FF" }}>
                |
              </span>
            </h2>

            <p
              className="mt-3 font-display text-sm sm:text-base"
              style={{ color: "#F5F3FF" }}
            >
              B.Tech (ENC) ·{" "}
              <span className="font-semibold" style={{ color: "#C084FC" }}>
                Thapar Institute, Patiala
              </span>
              <span style={{ color: "#D8CCF0" }}> · Class of &apos;27</span>
            </p>

            <p
              className="mt-5 max-w-2xl text-sm leading-relaxed sm:text-base"
              style={{ color: "#E9D5FF" }}
            >
              {profile.summary}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl bg-[#7127BA] px-5 py-3 font-display text-sm font-semibold text-white shadow-[0_0_28px_rgba(113,39,186,0.5)] transition hover:-translate-y-0.5 hover:bg-[#8232d4]"
              >
                Featured Projects <ArrowRight size={16} />
              </a>
              <a
                href={profile.resumeFile}
                target="_blank"
                rel="noopener noreferrer"
                className="glass card-interactive inline-flex items-center gap-2 rounded-xl px-5 py-3 font-display text-sm font-medium text-white"
              >
                <FileDown size={16} className="text-[#C084FC]" /> Resume
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="glass card-interactive inline-flex h-11 w-11 items-center justify-center rounded-xl text-[#E9D5FF] hover:text-[#C084FC]"
              >
                <Github size={18} />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="glass card-interactive inline-flex h-11 w-11 items-center justify-center rounded-xl text-[#E9D5FF] hover:text-[#C084FC]"
              >
                <Linkedin size={18} />
              </a>
              <a
                href="#contact"
                aria-label="Contact section"
                className="glass card-interactive inline-flex h-11 w-11 items-center justify-center rounded-xl text-[#E9D5FF] hover:text-[#C084FC]"
              >
                <Mail size={18} />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Right Column: Uploaded Personal Portrait */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.2 }}
          className="relative mx-auto w-full max-w-sm lg:col-span-5 lg:max-w-md"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-4 rounded-full bg-gradient-to-tr from-[#7127BA]/45 via-[#A362FF]/25 to-transparent blur-3xl"
          />

          <div className="glass relative overflow-hidden rounded-3xl border-[#A362FF]/40 p-2.5 shadow-[0_24px_70px_-15px_rgba(113,39,186,0.6)]">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-[#1A0B2E]">
              <Image
                src="/manan-photo.jpg"
                alt="Portrait of Manan Badala"
                fill
                priority
                sizes="(max-width: 1024px) 384px, 448px"
                className="object-cover object-[50%_75%]"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#11071F]/85 via-transparent to-transparent" />

              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-xl border border-white/15 bg-[#11071F]/75 px-4 py-2.5 backdrop-blur-md">
                <div>
                  <p className="font-display text-sm font-semibold text-white">
                    {profile.name}
                  </p>
                  <p className="font-mono text-[11px] text-[#C084FC]">
                    Data &amp; AI Enthusiast · Thapar &apos;27
                  </p>
                </div>
                <span className="flex h-2.5 w-2.5 rounded-full bg-[#A362FF] shadow-[0_0_12px_#A362FF]" />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
