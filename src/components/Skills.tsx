"use client";

import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { proofPoints, skillClusters } from "@/data/resume";

export function Skills() {
  return (
    <section id="skills" className="section-padding">
      <div className="shell">
        <AnimatedSection>
          <SectionHeading
            number="02"
            title="Core expertise shaped around architecture, scale, and delivery."
            description="Instead of listing every tool, the focus here is on the systems capability I bring to a team and the technologies I use to deliver it."
          />
        </AnimatedSection>

        <div className="grid gap-6 lg:grid-cols-[0.72fr_1.28fr]">
          <AnimatedSection delay={0.08}>
            <div className="section-card hud-frame data-grid sticky top-24 rounded-[2rem] p-8">
              <div className="panel-header">
                <span>System Snapshot</span>
                <span>Telemetry</span>
              </div>
              <div className="mt-6 space-y-5">
                {proofPoints.map((point) => (
                  <div key={point.label} className="border-b border-white/8 pb-5 last:border-none last:pb-0">
                    <div className="text-[0.68rem] uppercase tracking-[0.28em] text-[var(--primary)]" style={{ fontFamily: "var(--font-ibm-mono)" }}>
                      Readout
                    </div>
                    <div className="headline-serif mt-2 text-4xl text-[var(--foreground)]">{point.value}</div>
                    <div className="mt-2 text-sm leading-6 text-muted">{point.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </AnimatedSection>

          <div className="grid gap-6 md:grid-cols-2">
            {skillClusters.map((cluster, index) => (
              <AnimatedSection key={cluster.title} delay={0.1 + index * 0.08}>
                <div className="section-card hud-frame group h-full rounded-[2rem] p-7 transition duration-300 hover:-translate-y-1 hover:border-[rgba(96,234,255,0.26)]">
                  <div className="panel-header">
                    <span>Capability {String(index + 1).padStart(2, "0")}</span>
                    <span className="text-[var(--accent)]">Active</span>
                  </div>
                  <h3 className="mt-4 text-2xl font-semibold leading-tight text-[var(--foreground)]">
                    {cluster.title}
                  </h3>
                  <p className="mt-4 text-sm leading-7 text-muted">{cluster.summary}</p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {cluster.tools.map((tool) => (
                      <span key={tool} className="tech-pill rounded-full px-3 py-2 text-xs transition duration-300 group-hover:border-[rgba(139,255,176,0.25)]">
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
