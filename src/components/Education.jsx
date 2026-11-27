import React from "react";

const educationData = [
  {
    degree: "Bachelor of Engineering in Computer Engineering",
    institution: "Undergraduate Program",
    date: "Present",
    isActive: true,
    score: "9.10 CGPA · Sem 1: 9.33 SGPA · Sem 2: 8.86 SGPA",
    description:
      "Pursuing a B.E. in Computer Engineering with coursework in algorithms, databases, operating systems, and software engineering.",
  },
  {
    degree: "Higher Secondary Education (Grades 11–12)",
    institution: "Saraswati International School, Valsad",
    date: "Completed",
    isActive: false,
    score: "12th Boards: 85.6%",
    description:
      "Science stream focusing on physics, chemistry, and mathematics.",
  },
  {
    degree: "Primary & Secondary Education (Grades 1–10)",
    institution: "Saraswati International School, Valsad",
    date: "Completed",
    isActive: false,
    score: "10th Boards: 91.2%",
    description:
      "Completed secondary schooling with a focus on mathematics and science.",
  },
];

export default function Education({ isPage = false }) {
  const TitleTag = isPage ? "h1" : "h2";

  return (
    <section id="education" className="w-full border-b border-theme-border">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Left Column */}
          <div className="lg:col-span-4">
            <span className="block font-mono text-[11px] uppercase tracking-[0.14em] text-secondary mb-3">
              06 / Academics
            </span>
            <TitleTag className="font-editorial text-3xl sm:text-4xl font-normal tracking-tight text-primary mb-3">
              Education
            </TitleTag>
            <p className="text-sm text-secondary leading-relaxed max-w-xs">
              Formal academic record from secondary school through my current
              Computer Engineering degree.
            </p>
          </div>

          {/* Right Column: Ruled Academic Ledger */}
          <div className="lg:col-span-8 border-t border-theme-border">
            {educationData.map((edu) => (
              <div
                key={edu.degree}
                className="py-7 border-b border-theme-border-light grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6"
              >
                <div className="sm:col-span-3 flex flex-col gap-1">
                  <span
                    className={`font-mono text-xs uppercase tracking-wider ${
                      edu.isActive ? "text-accent font-medium" : "text-secondary"
                    }`}
                  >
                    {edu.date}
                  </span>
                </div>

                <div className="sm:col-span-9">
                  <h3 className="text-lg sm:text-xl font-medium text-primary mb-1">
                    {edu.degree}
                  </h3>
                  <p className="text-sm text-secondary mb-3">
                    {edu.institution}
                  </p>
                  <p className="text-sm text-secondary leading-relaxed mb-3">
                    {edu.description}
                  </p>
                  <p className="font-mono text-xs text-primary/90">
                    {edu.score}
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
