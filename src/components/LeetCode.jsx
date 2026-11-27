import React, { useState, useEffect } from "react";
import { ArrowUpRight } from "lucide-react";

export default function LeetCodeSection({ isPage = false }) {
  const TitleTag = isPage ? "h1" : "h2";
  const username = "Dev_D_Patel";
  const [isLight, setIsLight] = useState(false);

  useEffect(() => {
    const checkTheme = () => {
      setIsLight(document.documentElement.classList.contains("light"));
    };
    checkTheme();
    const observer = new MutationObserver(checkTheme);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
    return () => observer.disconnect();
  }, []);

  return (
    <section id="leetcode" className="w-full border-b border-theme-border">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column */}
          <div className="lg:col-span-4">
            <span className="block font-mono text-[11px] uppercase tracking-[0.14em] text-secondary mb-3">
              08 / Problem Solving
            </span>
            <TitleTag className="font-editorial text-3xl sm:text-4xl font-normal tracking-tight text-primary mb-3">
              LeetCode
            </TitleTag>
            <p className="text-sm text-secondary leading-relaxed mb-5 max-w-xs">
              Ongoing practice in data structures and algorithms.
            </p>
            <a
              href={`https://leetcode.com/${username}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-mono text-xs text-primary hover:text-accent transition-colors editorial-link"
            >
              <span>leetcode.com/{username}</span>
              <ArrowUpRight size={13} aria-hidden="true" />
            </a>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-8 border border-theme-border bg-surface p-4 sm:p-6 rounded-sm">
            <img
              src={`https://leetcard.jacoblin.cool/${username}?theme=${
                isLight ? "light" : "dark"
              }&font=IBM%20Plex%20Sans&ext=heatmap`}
              alt="LeetCode submission heatmap for Dev_D_Patel"
              loading="lazy"
              className="w-full max-w-2xl mx-auto h-auto object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
