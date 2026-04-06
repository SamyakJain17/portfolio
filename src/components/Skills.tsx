"use client";

import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { skillCategories } from "@/data/resume";
import {
  Server, Radio, Search, Cloud, Database, Puzzle,
  Layout, Terminal, Brain,
} from "lucide-react";

const iconMap: Record<string, React.ElementType> = {
  server: Server,
  radio: Radio,
  search: Search,
  cloud: Cloud,
  database: Database,
  puzzle: Puzzle,
  layout: Layout,
  terminal: Terminal,
  brain: Brain,
};

export function Skills() {
  return (
    <section id="skills" className="section-padding">
      <div className="max-w-6xl mx-auto">
        <AnimatedSection>
          <SectionHeading number="02" title="Skills & Technologies" />
        </AnimatedSection>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, i) => {
            const Icon = iconMap[category.icon] || Server;
            return (
              <AnimatedSection key={category.name} delay={i * 0.08}>
                <div className="glass-card p-6 h-full group">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 rounded-lg bg-accent/10 text-accent group-hover:bg-accent/20 transition-colors">
                      <Icon size={20} />
                    </div>
                    <h3 className="font-semibold text-[var(--foreground)] text-sm">
                      {category.name}
                    </h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1 text-xs font-mono text-[var(--muted)] bg-[var(--section-bg)] 
                                   rounded-full border border-[var(--card-border)] 
                                   hover:border-accent hover:text-accent transition-all cursor-default"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </AnimatedSection>
            );
          })}
        </div>
      </div>
    </section>
  );
}
