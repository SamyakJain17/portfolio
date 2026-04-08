"use client";

import { Award, GraduationCap, MapPin, Sparkles } from "lucide-react";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  achievements,
  education,
  personalInfo,
  profileHighlights,
} from "@/data/resume";

export function About() {
  return (
    <section id="about" className="section-padding">
      <div className="shell">
        <AnimatedSection>
          <SectionHeading
            number="01"
            title="I design the systems behind products people trust."
            description="The strongest backend work is rarely loud. It shows up in response times, stable releases, cleaner architecture, and teams that can ship without friction."
          />
        </AnimatedSection>

        <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
          <AnimatedSection delay={0.08}>
            <div className="section-card hud-frame angled-panel scanlines rounded-[2rem] p-8 md:p-10">
              <div className="panel-header mb-6">
                <span>Architecture Philosophy</span>
                <span>Core Layer</span>
              </div>
              <p className="headline-serif text-2xl leading-[1.35] text-muted-strong md:text-[2rem]">
                {personalInfo.shortBio}
              </p>

              <div className="divider my-8" />

              <div className="space-y-5">
                {profileHighlights.map((item) => (
                  <div key={item} className="hud-frame flex gap-4 rounded-2xl p-4">
                    <div className="status-dot mt-1" />
                    <p className="text-base leading-7 text-muted">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.16}>
            <div className="grid gap-6">
              <div className="section-card rounded-[2rem] p-7">
                <div className="mb-4 flex items-center gap-3 text-[var(--primary)]">
                  <GraduationCap size={18} />
                  <span
                    className="text-xs uppercase tracking-[0.3em]"
                    style={{ fontFamily: "var(--font-ibm-mono)" }}
                  >
                    Education
                  </span>
                </div>
                <h3 className="text-xl font-semibold text-[var(--foreground)]">
                  {education.degree}
                </h3>
                <p className="mt-2 text-base text-muted">{education.university}</p>
                <div className="mt-4 flex flex-wrap gap-3 text-sm text-muted-strong">
                  <span className="primary-chip rounded-full px-3 py-1">{education.period}</span>
                  <span className="accent-chip rounded-full px-3 py-1">CGPA {education.cgpa}</span>
                </div>
              </div>

              <div className="section-card rounded-[2rem] p-7">
                <div className="mb-4 flex items-center gap-3 text-[var(--accent)]">
                  <Award size={18} />
                  <span
                    className="text-xs uppercase tracking-[0.3em]"
                    style={{ fontFamily: "var(--font-ibm-mono)" }}
                  >
                    Recognition
                  </span>
                </div>
                <div className="space-y-4">
                  {achievements.map((item) => (
                    <div key={item} className="rounded-2xl border border-white/8 bg-white/[0.03] p-4">
                      <p className="text-sm leading-6 text-muted-strong">{item}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="section-card rounded-[2rem] p-7">
                <div className="flex flex-wrap items-center gap-3 text-sm text-muted-strong">
                  <span className="accent-chip rounded-full px-3 py-1">Based in India</span>
                  <span className="primary-chip rounded-full px-3 py-1">Backend + Platform</span>
                </div>
                <div className="mt-5 flex items-center gap-3 text-muted">
                  <MapPin size={16} className="text-[var(--primary)]" />
                  {personalInfo.location}
                </div>
                <div className="mt-3 flex items-center gap-3 text-muted">
                  <Sparkles size={16} className="text-[var(--accent)]" />
                  Focused on resilient cloud-native architecture and engineering quality.
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
