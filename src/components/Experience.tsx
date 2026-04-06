"use client";

import { useState } from "react";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { experiences } from "@/data/resume";
import { Building2, ChevronDown, ChevronUp } from "lucide-react";

export function Experience() {
  const [expanded, setExpanded] = useState<Record<string, boolean>>({
    infoobjects: true,
    thoughtpearls: false,
  });

  const toggle = (id: string) =>
    setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));

  return (
    <section id="experience" className="section-padding section-alt">
      <div className="max-w-4xl mx-auto">
        <AnimatedSection>
          <SectionHeading number="03" title="Experience" />
        </AnimatedSection>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-4 md:left-6 top-0 bottom-0 w-px bg-[var(--card-border)]" />

          <div className="space-y-10">
            {experiences.map((exp, i) => {
              const isOpen = expanded[exp.id];
              return (
                <AnimatedSection key={exp.id} delay={i * 0.15}>
                  <div className="relative pl-12 md:pl-16">
                    {/* Timeline dot */}
                    <div
                      className="absolute left-2 md:left-4 top-1 w-4 h-4 rounded-full bg-accent 
                                  border-4 border-[var(--background)] z-10 shadow-lg shadow-accent/20"
                    />

                    <div className="glass-card p-6">
                      <div className="flex flex-col md:flex-row md:items-start justify-between gap-2 mb-4">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <Building2 size={16} className="text-accent" />
                            <h3 className="font-bold text-[var(--foreground)] text-lg">
                              {exp.company}
                            </h3>
                          </div>
                          <p className="text-xs text-[var(--muted)] font-mono">{exp.location}</p>
                        </div>
                      </div>

                      {/* Roles */}
                      <div className="space-y-1 mb-4">
                        {exp.roles.map((role) => (
                          <div key={role.title} className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                            <span className="text-sm font-semibold text-[var(--foreground)]">
                              {role.title}
                            </span>
                            <span className="text-xs font-mono text-accent">{role.period}</span>
                          </div>
                        ))}
                      </div>

                      {/* Toggle */}
                      <button
                        onClick={() => toggle(exp.id)}
                        className="flex items-center gap-1 text-xs font-mono text-accent hover:text-accent/80 transition-colors mb-3"
                      >
                        {isOpen ? "Show less" : "Show highlights"}
                        {isOpen ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                      </button>

                      {/* Highlights */}
                      {isOpen && (
                        <ul className="space-y-3">
                          {exp.highlights.map((h, j) => (
                            <li key={j} className="flex items-start gap-3">
                              <span className="text-accent mt-1.5 text-xs shrink-0">▹</span>
                              <span className="text-sm text-[var(--muted)] leading-relaxed">
                                {h}
                              </span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                </AnimatedSection>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
