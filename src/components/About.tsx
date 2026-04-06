"use client";

import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { personalInfo, education, achievements } from "@/data/resume";
import { Award, GraduationCap, MapPin, Briefcase } from "lucide-react";

export function About() {
  const stats = [
    { label: "Years Experience", value: "5+", icon: Briefcase },
    { label: "Architecture & Design", value: "SOLID", icon: Award },
    { label: "CGPA", value: education.cgpa, icon: GraduationCap },
    { label: "Location", value: "India", icon: MapPin },
  ];

  return (
    <section id="about" className="section-padding section-alt">
      <div className="max-w-5xl mx-auto">
        <AnimatedSection>
          <SectionHeading number="01" title="About Me" />
        </AnimatedSection>

        <div className="grid md:grid-cols-3 gap-12">
          <AnimatedSection className="md:col-span-2 space-y-5" delay={0.1}>
            <p className="text-[var(--muted)] leading-relaxed text-base md:text-lg">
              {personalInfo.bio}
            </p>
            <p className="text-[var(--muted)] leading-relaxed text-base md:text-lg">
              I have a proven track record of owning platform-level architecture, improving system 
              performance and reliability, and mentoring engineers. My approach combines deep technical 
              expertise with clean code principles to deliver solutions that are both powerful and 
              maintainable.
            </p>

            {/* Education */}
            <div className="glass-card p-5 mt-6">
              <div className="flex items-center gap-3 mb-2">
                <GraduationCap size={20} className="text-accent" />
                <h3 className="font-semibold text-[var(--foreground)]">Education</h3>
              </div>
              <p className="text-[var(--muted)] text-sm">
                {education.degree} — {education.university}
              </p>
              <p className="text-[var(--muted)] text-xs mt-1">
                {education.period} · CGPA: {education.cgpa}
              </p>
            </div>

            {/* Achievements */}
            <div className="space-y-3 mt-4">
              <h3 className="font-semibold text-[var(--foreground)] flex items-center gap-2">
                <Award size={18} className="text-accent" />
                Achievements
              </h3>
              {achievements.map((a, i) => (
                <div key={i} className="flex items-start gap-3">
                  <span className="text-accent mt-1.5 text-xs">▹</span>
                  <p className="text-[var(--muted)] text-sm">{a}</p>
                </div>
              ))}
            </div>
          </AnimatedSection>

          {/* Stats cards */}
          <AnimatedSection delay={0.3}>
            <div className="grid grid-cols-2 gap-4 md:grid-cols-1">
              {stats.map((stat) => (
                <div key={stat.label} className="glass-card p-5 text-center">
                  <stat.icon size={24} className="text-accent mx-auto mb-2" />
                  <div className="text-2xl font-bold gradient-text">{stat.value}</div>
                  <div className="text-xs text-[var(--muted)] mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
