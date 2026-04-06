"use client";

import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { projects } from "@/data/resume";
import { ExternalLink, Folder, Star } from "lucide-react";
import { FaGithub } from "react-icons/fa6";

export function Projects() {
  const allTags = Array.from(new Set(projects.flatMap((p) => p.techStack)));

  const featured = projects.filter((p) => p.featured);
  const other = projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="section-padding">
      <div className="max-w-6xl mx-auto">
        <AnimatedSection>
          <SectionHeading number="04" title="Things I&apos;ve Built" />
        </AnimatedSection>

        {/* Featured projects */}
        {featured.length > 0 && (
          <div className="space-y-8 mb-12">
            {featured.map((project, i) => (
              <AnimatedSection key={project.id} delay={i * 0.1}>
                <div className="glass-card p-6 md:p-8">
                  <div className="flex items-center gap-3 mb-3">
                    <Star size={16} className="text-accent fill-accent" />
                    <span className="text-xs font-mono text-accent">Featured Project</span>
                  </div>

                  <h3 className="text-xl md:text-2xl font-bold text-[var(--foreground)] mb-3">
                    {project.title}
                  </h3>

                  <p className="text-[var(--muted)] text-sm md:text-base leading-relaxed mb-4">
                    {project.longDescription}
                  </p>

                  {/* Highlights */}
                  <div className="grid sm:grid-cols-2 gap-2 mb-5">
                    {project.highlights.map((h, j) => (
                      <div key={j} className="flex items-center gap-2">
                        <span className="text-accent text-xs">▹</span>
                        <span className="text-xs text-[var(--muted)]">{h}</span>
                      </div>
                    ))}
                  </div>

                  {/* Tech stack */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 text-xs font-mono text-accent bg-accent/10 rounded-md"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="flex gap-4">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[var(--muted)] hover:text-accent transition-colors"
                        aria-label="GitHub"
                      >
                        <FaGithub size={20} />
                      </a>
                    )}
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[var(--muted)] hover:text-accent transition-colors"
                        aria-label="Live Demo"
                      >
                        <ExternalLink size={20} />
                      </a>
                    )}
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        )}

        {/* Other projects */}
        {other.length > 0 && (
          <>
            <AnimatedSection>
              <h3 className="text-lg font-semibold text-[var(--foreground)] mb-6">
                Other Noteworthy Projects
              </h3>
            </AnimatedSection>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {other.map((project, i) => (
                <AnimatedSection key={project.id} delay={i * 0.1}>
                  <div className="glass-card p-5 h-full flex flex-col">
                    <div className="flex items-center justify-between mb-4">
                      <Folder size={28} className="text-accent" />
                      <div className="flex gap-3">
                        {project.github && (
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[var(--muted)] hover:text-accent transition-colors"
                            aria-label="GitHub"
                          >
                            <FaGithub size={18} />
                          </a>
                        )}
                        {project.live && (
                          <a
                            href={project.live}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[var(--muted)] hover:text-accent transition-colors"
                            aria-label="Live Demo"
                          >
                            <ExternalLink size={18} />
                          </a>
                        )}
                      </div>
                    </div>

                    <h4 className="font-bold text-[var(--foreground)] mb-2 text-base">
                      {project.title}
                    </h4>
                    <p className="text-sm text-[var(--muted)] leading-relaxed mb-4 flex-1">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2 mt-auto">
                      {project.techStack.map((tech) => (
                        <span key={tech} className="text-xs font-mono text-[var(--muted)]">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
