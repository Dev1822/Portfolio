import React from "react";

const skillGroups = [
  {
    index: "01",
    group: "Web & Backend",
    usage: "Client interfaces, REST APIs, authentication, and responsive layouts.",
    items: ["React", "Node.js", "Express", "Tailwind CSS", "HTML", "CSS"],
  },
  {
    index: "02",
    group: "Data & Machine Learning",
    usage: "Exploratory data analysis, feature prep, regression/classification, and charts.",
    items: ["Python", "Pandas", "NumPy", "Matplotlib", "Seaborn", "Scikit-learn"],
  },
  {
    index: "03",
    group: "Core Languages",
    usage: "Application logic, data processing scripts, and algorithmic problem solving.",
    items: ["Python", "JavaScript", "C", "C++"],
  },
  {
    index: "04",
    group: "Databases & Tooling",
    usage: "Schema design, queries, version control, UI prototyping, and BI dashboards.",
    items: ["MongoDB", "MySQL", "Git", "GitHub", "Vite", "Figma", "Power BI", "VS Code"],
  },
];

export default function Skills({ isPage = false }) {
  const TitleTag = isPage ? "h1" : "h2";

  return (
    <section id="skills" className="w-full border-b border-theme-border">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Left Column */}
          <div className="lg:col-span-4">
            <span className="block font-mono text-[11px] uppercase tracking-[0.14em] text-secondary mb-3">
              03 / Toolkit
            </span>
            <TitleTag className="font-editorial text-3xl sm:text-4xl font-normal tracking-tight text-primary mb-3">
              Skills &amp; Stack
            </TitleTag>
            <p className="text-sm text-secondary leading-relaxed max-w-xs">
              Grouped by how I actually use them across web apps, data
              notebooks, and coursework.
            </p>
          </div>

          {/* Right Column: Plain-Text Ruled Index */}
          <div className="lg:col-span-8 border-t border-theme-border">
            {skillGroups.map((cat) => (
              <div
                key={cat.index}
                className="py-6 border-b border-theme-border-light grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-baseline"
              >
                <div className="sm:col-span-4">
                  <span className="font-mono text-[11px] text-muted mr-2">
                    {cat.index}
                  </span>
                  <h3 className="inline text-base font-medium text-primary">
                    {cat.group}
                  </h3>
                </div>

                <div className="sm:col-span-8">
                  <p className="font-mono text-xs sm:text-sm text-primary leading-relaxed mb-1.5">
                    {cat.items.join(" · ")}
                  </p>
                  <p className="text-sm text-secondary leading-relaxed">
                    {cat.usage}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
