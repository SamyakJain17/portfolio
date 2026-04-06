"use client";

import { useState } from "react";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { personalInfo } from "@/data/resume";
import { Mail, Send, Phone } from "lucide-react";
import { FaGithub, FaLinkedin, FaXTwitter } from "react-icons/fa6";

export function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");

    const subject = encodeURIComponent(`Portfolio Contact from ${formData.name}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
    );
    window.location.href = `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;
    setStatus("sent");
    setFormData({ name: "", email: "", message: "" });
    setTimeout(() => setStatus("idle"), 3000);
  };

  return (
    <section id="contact" className="section-padding section-alt">
      <div className="max-w-3xl mx-auto text-center">
        <AnimatedSection>
          <SectionHeading number="05" title="Get In Touch" className="justify-center" />
        </AnimatedSection>

        <AnimatedSection delay={0.1}>
          <p className="text-[var(--muted)] text-base md:text-lg mb-10 max-w-lg mx-auto leading-relaxed">
            I&apos;m currently open to new opportunities and interesting projects. Whether you have a
            question or just want to say hi, my inbox is always open!
          </p>
        </AnimatedSection>

        {/* Contact cards */}
        <AnimatedSection delay={0.2}>
          <div className="grid sm:grid-cols-2 gap-4 mb-10 max-w-md mx-auto">
            <a
              href={`mailto:${personalInfo.email}`}
              className="glass-card p-4 flex items-center gap-3 hover:border-accent transition-all group"
            >
              <Mail size={20} className="text-accent" />
              <div className="text-left">
                <p className="text-xs text-[var(--muted)]">Email</p>
                <p className="text-sm text-[var(--foreground)] group-hover:text-accent transition-colors truncate">
                  {personalInfo.email}
                </p>
              </div>
            </a>
            <a
              href={`tel:${personalInfo.phone}`}
              className="glass-card p-4 flex items-center gap-3 hover:border-accent transition-all group"
            >
              <Phone size={20} className="text-accent" />
              <div className="text-left">
                <p className="text-xs text-[var(--muted)]">Phone</p>
                <p className="text-sm text-[var(--foreground)] group-hover:text-accent transition-colors">
                  {personalInfo.phone}
                </p>
              </div>
            </a>
          </div>
        </AnimatedSection>

        {/* Contact form */}
        <AnimatedSection delay={0.3}>
          <form onSubmit={handleSubmit} className="glass-card p-6 md:p-8 text-left max-w-lg mx-auto">
            <div className="space-y-5">
              <div>
                <label htmlFor="name" className="block text-xs font-mono text-[var(--muted)] mb-2">
                  Name
                </label>
                <input
                  id="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 bg-[var(--section-bg)] border border-[var(--card-border)] 
                             rounded-lg text-[var(--foreground)] text-sm
                             focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent/30
                             transition-all placeholder:text-[var(--muted-foreground)]"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-xs font-mono text-[var(--muted)] mb-2">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 bg-[var(--section-bg)] border border-[var(--card-border)] 
                             rounded-lg text-[var(--foreground)] text-sm
                             focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent/30
                             transition-all placeholder:text-[var(--muted-foreground)]"
                  placeholder="your@email.com"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-xs font-mono text-[var(--muted)] mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-3 bg-[var(--section-bg)] border border-[var(--card-border)] 
                             rounded-lg text-[var(--foreground)] text-sm resize-none
                             focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent/30
                             transition-all placeholder:text-[var(--muted-foreground)]"
                  placeholder="Your message..."
                />
              </div>
              <button
                type="submit"
                disabled={status === "sending"}
                className="w-full flex items-center justify-center gap-2 px-6 py-3 font-mono text-sm
                           bg-accent text-[var(--accent-foreground)] rounded-lg
                           hover:bg-accent/90 transition-all font-semibold disabled:opacity-50"
              >
                {status === "sending" ? (
                  "Opening email client..."
                ) : status === "sent" ? (
                  "Email client opened! ✓"
                ) : (
                  <>
                    <Send size={16} />
                    Send Message
                  </>
                )}
              </button>
            </div>
          </form>
        </AnimatedSection>

        {/* Social links */}
        <AnimatedSection delay={0.4}>
          <div className="flex justify-center gap-6 mt-10">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--muted)] hover:text-accent transition-all hover:-translate-y-1 transform duration-200"
              aria-label="GitHub"
            >
              <FaGithub size={24} />
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--muted)] hover:text-accent transition-all hover:-translate-y-1 transform duration-200"
              aria-label="LinkedIn"
            >
              <FaLinkedin size={24} />
            </a>
            <a
              href={personalInfo.twitter}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--muted)] hover:text-accent transition-all hover:-translate-y-1 transform duration-200"
              aria-label="Twitter/X"
            >
              <FaXTwitter size={24} />
            </a>
            <a
              href={`mailto:${personalInfo.email}`}
              className="text-[var(--muted)] hover:text-accent transition-all hover:-translate-y-1 transform duration-200"
              aria-label="Email"
            >
              <Mail size={24} />
            </a>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
