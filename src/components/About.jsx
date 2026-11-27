import React from "react";
import profileImg from "../assets/profile/profile.webp";

const timeline = [
  {
    year: "2024 — Present",
    title: "AI & ML Specialization",
    desc: "Training regression and classification models with scikit-learn, running exploratory data analyses in Python, and wiring ML backends to React.",
  },
  {
    year: "2023 — 2024",
    title: "Full-Stack Development",
    desc: "Built MERN-stack applications, REST APIs, and responsive interfaces with React, Node.js, Express, MongoDB, and Tailwind CSS.",
  },
  {
    year: "2022 — 2023",
    title: "Computer Engineering",
    desc: "Started my undergraduate degree, focusing on C, C++, data structures, and core computing fundamentals.",
  },
];

export default function About({ isPage = false }) {
  const TitleTag = isPage ? "h1" : "h2";

  return (
    <section id="about" className="w-full border-b border-theme-border">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Left Column: Label + Heading */}
          <div className="lg:col-span-4">
            <span className="block font-mono text-[11px] uppercase tracking-[0.14em] text-secondary mb-3">
              02 / Background
            </span>
            <TitleTag className="font-editorial text-3xl sm:text-4xl font-normal tracking-tight text-primary">
              About
            </TitleTag>

            {isPage && (
              <figure className="mt-8 border border-theme-border bg-surface p-2 rounded-sm max-w-xs">
                <div className="aspect-[4/5] w-full overflow-hidden bg-surface-light">
                  <img
                    src={profileImg}
                    alt="Portrait of Dev Patel"
                    className="w-full h-full object-cover"
                    style={{ objectPosition: "50% 20%" }}
                  />
                </div>
              </figure>
            )}
          </div>

          {/* Right Column: Concise First-Person Copy + Progression */}
          <div className="lg:col-span-8 space-y-10">
            <div className="space-y-5 text-base sm:text-lg text-secondary leading-[1.7] max-w-2xl">
              <p className="text-primary">
                I&apos;m a Computer Engineering student working across full-stack
                web development and applied data analysis.
              </p>
              <p>
                I like taking a problem from raw data or a blank schema to a
                working product—whether that&apos;s a payroll tool for small Indian
                businesses, a Flask API serving a loan-approval model, or a
                cleanly documented open-source repository.
              </p>
              <p>
                Outside coursework, I build in 24- to 48-hour hackathons,
                maintain and review pull requests in open-source programs, and
                practice data structures and algorithms on LeetCode.
              </p>
            </div>

            {/* Progression Ledger */}
            <div className="border-t border-theme-border">
              {timeline.map((item) => (
                <div
                  key={item.year}
                  className="py-5 border-b border-theme-border-light grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline"
                >
                  <span className="sm:col-span-4 font-mono text-xs text-secondary">
                    {item.year}
                  </span>
                  <div className="sm:col-span-8">
                    <h3 className="text-base font-medium text-primary mb-1">
                      {item.title}
                    </h3>
                    <p className="text-sm text-secondary leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
