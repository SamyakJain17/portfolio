"use client";

import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { experiences } from "@/data/resume";

export function Experience() {
  return (
    <section id="experience" className="section-padding">
      <div className="shell">
        <AnimatedSection>
          <SectionHeading
            number="04"
            title="Experience built through ownership, not just participation."
            description="Across both roles, the pattern has been consistent: step into harder backend problems, improve the architecture, and leave the team with a stronger delivery foundation."
          />
        </AnimatedSection>

        <div className="relative ml-4 border-l border-[rgba(96,234,255,0.24)] pl-8 md:ml-8 md:pl-12">
          {experiences.map((experience, index) => (
            <AnimatedSection key={experience.id} delay={index * 0.1}>
              <article className="section-card hud-frame relative mb-8 rounded-[2rem] p-8 last:mb-0">
                <div className="absolute -left-[3.1rem] top-10 hidden h-4 w-4 rounded-full border-4 border-[var(--background)] bg-[var(--primary)] shadow-[0_0_24px_rgba(96,234,255,0.4)] md:block" />

                <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                  <div>
                    <div className="panel-header">
                      <span>{experience.timeframe}</span>
                      <span>Execution Log</span>
                    </div>
                    <h3 className="mt-4 text-2xl font-semibold text-[var(--foreground)]">
                      {experience.company}
                    </h3>
                    <p className="mt-2 text-sm text-muted">{experience.location}</p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {experience.roles.map((role) => (
                      <span key={role} className="primary-chip rounded-full px-3 py-2 text-xs">
                        {role}
                      </span>
                    ))}
                  </div>
                </div>

                <p className="mt-6 max-w-3xl text-base leading-8 text-muted-strong">
                  {experience.summary}
                </p>

                <div className="mt-8 grid gap-4 md:grid-cols-2">
                  {experience.highlights.map((highlight) => (
                    <div key={highlight} className="hud-frame rounded-2xl p-5">
                      <p className="text-sm leading-7 text-muted">{highlight}</p>
                    </div>
                  ))}
                </div>
              </article>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
