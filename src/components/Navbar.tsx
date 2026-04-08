"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Download, Menu, X } from "lucide-react";
import { navLinks, personalInfo } from "@/data/resume";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7 }}
      className="fixed inset-x-0 top-0 z-50 px-4 pt-4"
    >
      <div
        className={`shell transition duration-300 ${
          isScrolled
            ? "hud-frame rounded-[1.4rem] bg-[rgba(7,12,18,0.72)] backdrop-blur-xl"
            : "rounded-[1.4rem] border border-transparent bg-transparent"
        }`}
      >
        <nav className="flex h-16 items-center justify-between px-4">
          <a href="#hero" className="flex items-center gap-3 text-sm uppercase tracking-[0.32em] text-[var(--foreground)]" style={{ fontFamily: "var(--font-ibm-mono)" }}>
            <span className="status-dot" />
            <span>SJ.SYSTEM</span>
          </a>

          <div className="hidden items-center gap-8 lg:flex">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="text-sm text-muted transition hover:text-[var(--primary)]">
                {link.name}
              </a>
            ))}
            <a
              href={personalInfo.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="secondary-button !px-5 !py-2.5"
            >
              Resume
              <Download size={15} />
            </a>
          </div>

          <button
            type="button"
            aria-label="Toggle navigation"
            className="secondary-button !h-11 !w-11 !rounded-full !px-0 lg:hidden"
            onClick={() => setIsMenuOpen((open) => !open)}
          >
            {isMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </nav>
      </div>

      <AnimatePresence>
        {isMenuOpen ? (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="shell lg:hidden"
          >
            <div className="section-card mt-3 rounded-[1.6rem] p-5">
              <div className="flex flex-col gap-4">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsMenuOpen(false)}
                    className="text-sm text-muted transition hover:text-[var(--foreground)]"
                  >
                    {link.name}
                  </a>
                ))}
                <a
                  href={personalInfo.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="secondary-button mt-2 w-fit !px-5 !py-2.5"
                >
                  Resume
                  <Download size={15} />
                </a>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.header>
  );
}
