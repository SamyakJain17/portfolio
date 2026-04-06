import { Heart } from "lucide-react";
import { FaGithub, FaLinkedin, FaXTwitter } from "react-icons/fa6";
import { personalInfo } from "@/data/resume";

export function Footer() {
  return (
    <footer className="py-8 px-6 text-center border-t border-[var(--card-border)]">
      <div className="max-w-4xl mx-auto">
        {/* Social links */}
        <div className="flex justify-center gap-5 mb-6 md:hidden">
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--muted)] hover:text-accent transition-colors"
            aria-label="GitHub"
          >
            <FaGithub size={18} />
          </a>
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--muted)] hover:text-accent transition-colors"
            aria-label="LinkedIn"
          >
            <FaLinkedin size={18} />
          </a>
          <a
            href={personalInfo.twitter}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--muted)] hover:text-accent transition-colors"
            aria-label="Twitter/X"
          >
            <FaXTwitter size={18} />
          </a>
        </div>

        <p className="text-xs font-mono text-[var(--muted)] flex items-center justify-center gap-1">
          Built with <Heart size={12} className="text-accent fill-accent" /> by {personalInfo.name}
        </p>
        <p className="text-xs font-mono text-[var(--muted-foreground)] mt-1">
          Next.js · TypeScript · Tailwind CSS
        </p>
      </div>
    </footer>
  );
}
