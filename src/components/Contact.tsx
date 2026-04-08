"use client";

import { ArrowUpRight, Mail, Phone } from "lucide-react";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { personalInfo } from "@/data/resume";

export function Contact() {
  return (
    <section id="contact" className="section-padding pb-24">
      <div className="shell">
        <AnimatedSection>
          <div className="section-card hud-frame data-grid rounded-[2.2rem] p-8 md:p-12">
            <SectionHeading
              number="05"
              title="Let’s build systems that feel calm even under scale."
              description="If you are hiring for backend, platform, or cloud-native engineering, I’d love to talk about the problem space, team context, and where I can add the most leverage."
            />

            <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
              <div className="space-y-4">
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="group hud-frame flex items-center justify-between rounded-[1.6rem] p-5 transition duration-300 hover:border-[rgba(96,234,255,0.28)]"
                >
                  <div className="flex items-center gap-4">
                    <div className="rounded-full border border-[rgba(231,182,122,0.2)] p-3 text-[var(--primary)]">
                      <Mail size={18} />
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-[0.28em] text-muted" style={{ fontFamily: "var(--font-ibm-mono)" }}>
                        Email
                      </p>
                      <p className="mt-2 text-base text-[var(--foreground)]">{personalInfo.email}</p>
                    </div>
                  </div>
                  <ArrowUpRight size={18} className="text-[var(--accent)] transition group-hover:translate-x-1 group-hover:-translate-y-1" />
                </a>

                <a
                  href={`tel:${personalInfo.phone}`}
                  className="group hud-frame flex items-center justify-between rounded-[1.6rem] p-5 transition duration-300 hover:border-[rgba(139,255,176,0.3)]"
                >
                  <div className="flex items-center gap-4">
                    <div className="rounded-full border border-[rgba(125,211,199,0.2)] p-3 text-[var(--accent)]">
                      <Phone size={18} />
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-[0.28em] text-muted" style={{ fontFamily: "var(--font-ibm-mono)" }}>
                        Phone
                      </p>
                      <p className="mt-2 text-base text-[var(--foreground)]">{personalInfo.phone}</p>
                    </div>
                  </div>
                  <ArrowUpRight size={18} className="text-[var(--primary)] transition group-hover:translate-x-1 group-hover:-translate-y-1" />
                </a>
              </div>

              <div className="hud-frame scanlines rounded-[1.8rem] p-7">
                <div className="panel-header">
                  <span>Preferred conversations</span>
                  <span>Priority Queue</span>
                </div>
                <div className="mt-6 grid gap-3">
                  {[
                    "Senior backend and platform engineering roles",
                    "Cloud-native architecture and distributed systems work",
                    "High-ownership teams solving complex product problems",
                  ].map((item) => (
                    <div key={item} className="hud-frame rounded-2xl p-4 text-sm leading-7 text-muted-strong">
                      {item}
                    </div>
                  ))}
                </div>

                <div className="mt-8 flex flex-wrap gap-4">
                  <a href={`mailto:${personalInfo.email}`} className="primary-button">
                    Start a conversation
                  </a>
                  <a
                    href={personalInfo.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="secondary-button"
                  >
                    LinkedIn
                    <ArrowUpRight size={16} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
