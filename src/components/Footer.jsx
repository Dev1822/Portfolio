import React from "react";
import { ArrowUp } from "lucide-react";

const footerLinks = [
  { label: "GitHub", href: "https://github.com/Dev1822" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/dev-daxin-patel/" },
  { label: "LeetCode", href: "https://leetcode.com/Dev_D_Patel" },
  { label: "YouTube", href: "https://www.youtube.com/@DevDaxinPatel" },
  { label: "X", href: "https://x.com/DevPatel1822" },
];

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="w-full border-t border-theme-border bg-background">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-mono text-secondary">
          <span>© {new Date().getFullYear()} Dev Patel</span>
          <span aria-hidden="true">·</span>
          <a
            href="mailto:devpatel2007jan@gmail.com"
            className="hover:text-primary transition-colors editorial-link"
          >
            devpatel2007jan@gmail.com
          </a>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-xs font-mono text-secondary">
          {footerLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary transition-colors editorial-link"
            >
              {link.label}
            </a>
          ))}

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="inline-flex items-center gap-1 text-secondary hover:text-accent transition-colors ml-2"
          >
            <span>Top</span>
            <ArrowUp size={13} aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
