import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import { personalInfo } from "@/data/resume";

export function Footer() {
  return (
    <footer className="pb-10">
      <div className="shell">
        <div className="divider mb-8" />
        <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.32em] text-[var(--primary)]" style={{ fontFamily: "var(--font-ibm-mono)" }}>
              Samyak Jain
            </p>
            <p className="mt-2 text-sm text-muted">
              Built with Next.js, TypeScript, Tailwind CSS, and Framer Motion.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="secondary-button !h-11 !w-11 !rounded-full !px-0"
            >
              <FaLinkedinIn size={16} />
            </a>
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="secondary-button !h-11 !w-11 !rounded-full !px-0"
            >
              <FaGithub size={16} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
