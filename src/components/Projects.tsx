"use client";

import { ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { projects } from "@/data/resume";

export function Projects() {
  const featuredProjects = projects.filter((project) => project.featured);
  const supportingProjects = projects.filter((project) => !project.featured);

  return (
    <section id="projects" className="section-padding">
      <div className="shell">
        <AnimatedSection>
          <SectionHeading
            number="03"
            title="Selected work focused on performance, resilience, and product outcomes."
            description="Each project below represents systems thinking, not feature shipping in isolation. The emphasis is on what needed to be solved, how it was engineered, and the impact it created."
          />
        </AnimatedSection>

        <div className="space-y-8">
          {featuredProjects.map((project, index) => (
            <AnimatedSection key={project.id} delay={index * 0.08}>
              <article className="section-card hud-frame angled-panel overflow-hidden rounded-[2rem]">
                <div className="project-slat hidden lg:block">{project.category}</div>
                <div className="grid gap-px bg-[rgba(255,255,255,0.06)] lg:grid-cols-[0.82fr_1.18fr]">
                  <div className="data-grid bg-[linear-gradient(180deg,rgba(96,234,255,0.08),rgba(255,255,255,0.02))] p-8 md:p-10">
                    <div className="panel-header">
                      <span>{project.category}</span>
                      <span>Case Study</span>
                    </div>
                    <h3 className="headline-serif mt-6 text-3xl leading-tight text-[var(--foreground)] md:text-4xl">
                      {project.title}
                    </h3>
                    <p className="mt-5 text-base leading-8 text-muted-strong">{project.summary}</p>

                    <div className="mt-8 grid gap-4 sm:grid-cols-3">
                      {project.metrics.map((metric) => (
                        <div key={metric} className="hud-frame rounded-2xl p-4 transition duration-300 hover:-translate-y-1 hover:border-[rgba(96,234,255,0.32)]">
                          <p className="text-sm leading-6 text-muted-strong">{metric}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="scanlines bg-[rgba(8,12,18,0.58)] p-8 md:p-10">
                    <div className="grid gap-6">
                      <div>
                        <p
                          className="text-xs uppercase tracking-[0.28em] text-[var(--accent)]"
                          style={{ fontFamily: "var(--font-ibm-mono)" }}
                        >
                          Problem
                        </p>
                        <p className="mt-3 max-w-xl text-sm leading-7 text-muted">{project.problem}</p>
                      </div>

                      <div>
                        <p
                          className="text-xs uppercase tracking-[0.28em] text-[var(--accent)]"
                          style={{ fontFamily: "var(--font-ibm-mono)" }}
                        >
                          Solution
                        </p>
                        <p className="mt-3 max-w-xl text-sm leading-7 text-muted">{project.solution}</p>
                      </div>

                      <div>
                        <p
                          className="text-xs uppercase tracking-[0.28em] text-[var(--accent)]"
                          style={{ fontFamily: "var(--font-ibm-mono)" }}
                        >
                          Impact
                        </p>
                        <p className="mt-3 max-w-xl text-sm leading-7 text-muted-strong">{project.impact}</p>
                      </div>

                      <div className="pt-2">
                        <div className="flex flex-wrap gap-2">
                          {project.stack.map((tool) => (
                            <span key={tool} className="tech-pill rounded-full px-3 py-2 text-xs">
                              {tool}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            </AnimatedSection>
          ))}
        </div>

        {supportingProjects.length > 0 ? (
          <AnimatedSection delay={0.22}>
            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {supportingProjects.map((project) => (
                <article key={project.id} className="section-card hud-frame rounded-[2rem] p-7 transition duration-300 hover:-translate-y-1">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="panel-header">
                        <span>{project.category}</span>
                      </div>
                      <h3 className="mt-4 text-2xl font-semibold text-[var(--foreground)]">{project.title}</h3>
                    </div>
                    {project.github ? (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title} GitHub`}
                        className="secondary-button !h-11 !w-11 !rounded-full !px-0"
                      >
                        <FaGithub size={18} />
                      </a>
                    ) : null}
                  </div>
                  <p className="mt-5 text-sm leading-7 text-muted">{project.summary}</p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.stack.map((tool) => (
                      <span key={tool} className="tech-pill rounded-full px-3 py-2 text-xs">
                        {tool}
                      </span>
                    ))}
                  </div>
                  {project.github ? (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-6 inline-flex items-center gap-2 text-sm text-[var(--accent)] transition hover:text-[var(--primary)]"
                    >
                      View code
                      <ArrowUpRight size={16} />
                    </a>
                  ) : null}
                </article>
              ))}
            </div>
          </AnimatedSection>
        ) : null}
      </div>
    </section>
  );
}
