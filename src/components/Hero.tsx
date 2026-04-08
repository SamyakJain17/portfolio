"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Download, Mail } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import { personalInfo, proofPoints } from "@/data/resume";

export function Hero() {
  return (
    <section id="hero" className="relative overflow-hidden pt-28 md:pt-36">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[42rem] bg-[radial-gradient(circle_at_20%_18%,rgba(96,234,255,0.16),transparent_24%),radial-gradient(circle_at_75%_24%,rgba(139,255,176,0.12),transparent_20%)]" />
      <div className="shell section-padding">
        <div className="grid items-center gap-14 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="hero-kicker mb-6 inline-flex rounded-full px-4 py-2 text-xs uppercase tracking-[0.28em]"
              style={{ fontFamily: "var(--font-ibm-mono)" }}
            >
              Principal Software Engineer
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.08 }}
              className="mb-6 max-w-xl text-sm uppercase tracking-[0.32em] text-muted"
              style={{ fontFamily: "var(--font-ibm-mono)" }}
            >
              {personalInfo.heroTag}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.14 }}
              className="headline-serif max-w-5xl text-5xl leading-[0.92] text-[var(--foreground)] sm:text-6xl md:text-7xl xl:text-[6.1rem]"
            >
              Engineering
              <br />
              <span className="text-[var(--primary)]">distributed platforms</span>
              <br />
              <span className="headline-outline">with product-level impact.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.24 }}
              className="mt-8 max-w-2xl text-base leading-8 text-muted md:text-xl"
            >
              {personalInfo.heroSummary}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="hud-frame data-grid scanlines mt-8 max-w-2xl rounded-[1.6rem] p-5"
            >
              <div className="panel-header">
                <span>System Status</span>
                <span className="flex items-center gap-2 text-[var(--accent)]">
                  <span className="status-dot" />
                  Operational
                </span>
              </div>
              <div className="mt-5 grid gap-4 sm:grid-cols-3">
                {[
                  ["Focus", "Backend Architecture"],
                  ["Mode", "Platform Ownership"],
                  ["Region", "India / Remote"],
                ].map(([label, value]) => (
                  <div key={label} className="rounded-2xl border border-white/8 bg-black/20 p-4">
                    <div className="text-[0.68rem] uppercase tracking-[0.28em] text-muted" style={{ fontFamily: "var(--font-ibm-mono)" }}>
                      {label}
                    </div>
                    <div className="mt-2 text-sm font-medium text-[var(--foreground)]">{value}</div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.38 }}
              className="mt-10 flex flex-wrap gap-4"
            >
              <a href="#projects" className="primary-button">
                View Selected Work
                <ArrowRight size={16} />
              </a>
              <a href={`mailto:${personalInfo.email}`} className="secondary-button">
                Let&apos;s Connect
                <Mail size={16} />
              </a>
              <a href={personalInfo.resumeUrl} target="_blank" rel="noopener noreferrer" className="secondary-button">
                Resume
                <Download size={16} />
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.48 }}
              className="mt-12 flex flex-wrap items-center gap-5"
            >
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="secondary-button !h-12 !w-12 !rounded-full !px-0"
              >
                <FaLinkedinIn size={18} />
              </a>
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="secondary-button !h-12 !w-12 !rounded-full !px-0"
              >
                <FaGithub size={18} />
              </a>
              <p className="text-sm text-muted-strong">{personalInfo.availability}</p>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative"
          >
            <div className="absolute -left-10 top-16 hidden h-56 w-56 rounded-full bg-[rgba(96,234,255,0.2)] blur-3xl lg:block" />
            <div className="absolute -right-6 bottom-10 hidden h-52 w-52 rounded-full bg-[rgba(139,255,176,0.18)] blur-3xl lg:block" />
            <div className="project-slat hidden lg:block">Built for scale</div>
            <div className="section-card angled-panel relative p-5">
              <div className="panel-header mb-4">
                <span>Live Candidate Profile</span>
                <span>Node 01</span>
              </div>
              <div className="angled-panel hud-frame data-grid rounded-[1.6rem] p-4">
                <div className="relative overflow-hidden rounded-[1.3rem] bg-[radial-gradient(circle_at_top,#203245,transparent_60%),#0a1018]">
                  <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[rgba(96,234,255,0.16)] to-transparent" />
                  <Image
                    src="/samyak.jpg"
                    alt="Portrait of Samyak Jain"
                    width={760}
                    height={900}
                    priority
                    className="mx-auto h-auto w-full max-w-md object-contain"
                  />
                </div>
              </div>
              <div className="mt-5 grid gap-3 md:grid-cols-2">
                {proofPoints.slice(0, 4).map((point) => (
                  <div
                    key={point.label}
                    className="hud-frame rounded-2xl p-4 transition duration-300 hover:-translate-y-1 hover:border-[rgba(96,234,255,0.32)]"
                  >
                    <div className="text-[0.68rem] uppercase tracking-[0.28em] text-[var(--primary)]" style={{ fontFamily: "var(--font-ibm-mono)" }}>
                      Metric
                    </div>
                    <div className="headline-serif mt-2 text-3xl leading-none text-[var(--foreground)]">{point.value}</div>
                    <div className="mt-2 text-sm leading-6 text-muted">{point.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
