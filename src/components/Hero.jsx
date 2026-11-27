import React from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import profileImg from "../assets/profile/profile.webp";

const socials = [
  { label: "GitHub", href: "https://github.com/Dev1822" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/dev-daxin-patel/" },
  { label: "LeetCode", href: "https://leetcode.com/Dev_D_Patel" },
  { label: "YouTube", href: "https://www.youtube.com/@DevDaxinPatel" },
  { label: "X / Twitter", href: "https://x.com/DevPatel1822" },
];

export default function Hero() {
  return (
    <section className="w-full border-b border-theme-border">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-12 pb-16 sm:pt-20 sm:pb-24">
        {/* Top Metadata Strip */}
        <div className="flex flex-wrap items-center justify-between gap-2 pb-8 mb-10 border-b border-theme-border-light font-mono text-[11px] uppercase tracking-[0.14em] text-secondary">
          <span>Dev Patel — Computer Engineering</span>
          <span className="inline-flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-accent" aria-hidden="true" />
            Open to internships &amp; engineering roles
          </span>
        </div>

        {/* Asymmetric 12-Column Editorial Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Headline + Intro + Actions */}
          <div className="lg:col-span-8">
            <h1 className="font-editorial text-[clamp(2.4rem,5.5vw,4.5rem)] font-normal tracking-[-0.025em] leading-[1.04] text-primary mb-7">
              I build full-stack web apps and machine learning tools.
            </h1>

            <p className="text-base sm:text-lg text-secondary max-w-2xl leading-[1.65] mb-10">
              I&apos;m a Computer Engineering undergraduate in Gujarat, India. I ship
              React and Node.js applications, train scikit-learn prediction
              models, and publish exploratory data analyses—focusing on clear
              interfaces and reliable code.
            </p>

            {/* Primary Actions */}
            <div className="flex flex-wrap items-center gap-3 sm:gap-4 mb-12">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-5 py-3 bg-primary text-background text-sm font-medium rounded-sm hover:bg-accent hover:text-accent-fg transition-colors duration-200"
              >
                <span>Selected work</span>
                <ArrowDown size={15} aria-hidden="true" />
              </a>

              <a
                href="/Dev_Patel_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 border border-theme-border text-primary text-sm font-medium rounded-sm hover:border-primary/50 hover:bg-theme-hover-bg transition-colors duration-200"
              >
                <span>Resume (PDF)</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>

              <a
                href="mailto:devpatel2007jan@gmail.com"
                className="text-sm font-mono text-secondary hover:text-accent transition-colors editorial-link ml-0 sm:ml-2"
              >
                devpatel2007jan@gmail.com
              </a>
            </div>

            {/* Social Links Row */}
            <div className="pt-6 border-t border-theme-border-light flex flex-wrap items-center gap-x-6 gap-y-2">
              <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
                Profiles
              </span>
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-secondary hover:text-primary transition-colors editorial-link inline-flex items-center gap-1"
                >
                  <span>{s.label}</span>
                  <ArrowUpRight size={12} className="opacity-60" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {/* Right: Portrait + Ledger Caption */}
          <div className="lg:col-span-4">
            <figure className="border border-theme-border bg-surface p-2 rounded-sm max-w-sm lg:max-w-none">
              <div className="aspect-[4/5] w-full overflow-hidden bg-surface-light">
                <img
                  src={profileImg}
                  alt="Portrait of Dev Patel"
                  className="w-full h-full object-cover"
                  style={{ objectPosition: "50% 20%" }}
                  loading="eager"
                />
              </div>
              <figcaption className="pt-3 pb-1 px-1 flex items-center justify-between font-mono text-[11px] text-secondary">
                <span>Kalol, Gujarat</span>
                <span>B.E. Computer Eng.</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
