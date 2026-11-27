import React, { useState, useEffect } from "react";
import { ArrowUpRight, X } from "lucide-react";

import cert1 from "../assets/certificate/HTML.webp";
import cert2 from "../assets/certificate/Guvi Certification - Python.webp";
import cert3 from "../assets/certificate/IITM Pravartak Certificate - Python.webp";
import cert4 from "../assets/certificate/NumpyPandasMatplotlib.webp";
import cert5 from "../assets/certificate/JSBeginner.webp";
import cert6 from "../assets/certificate/EDAforML.webp";
import cert7 from "../assets/certificate/CBeginner.webp";
import cert8 from "../assets/certificate/CppBeginner.webp";
import cert9 from "../assets/certificate/DelloiteJobSimulation.webp";
import cert10 from "../assets/certificate/MLRegression.webp";
import cert11 from "../assets/certificate/MySQLBeginner.webp";
import cert12 from "../assets/certificate/PythonBeginner.webp";
import cert13 from "../assets/certificate/PythonIntermediate.webp";

const certifications = [
  {
    title: "Data Analyst Job Simulation",
    issuer: "Deloitte",
    image: cert9,
    skills: ["Consulting", "Data Analysis"],
    date: "2024",
  },
  {
    title: "Machine Learning: Regression",
    issuer: "IBM",
    image: cert10,
    skills: ["Machine Learning", "Regression", "Python"],
    date: "2024",
  },
  {
    title: "EDA for Machine Learning",
    issuer: "IBM",
    image: cert6,
    skills: ["Python", "Pandas", "Matplotlib", "Seaborn"],
    date: "2024",
  },
  {
    title: "Data Science Stack",
    issuer: "Unstop",
    image: cert4,
    skills: ["NumPy", "Pandas", "Matplotlib"],
    date: "2024",
  },
  {
    title: "Python Programming",
    issuer: "IITM Pravartak",
    image: cert3,
    skills: ["Python"],
    date: "2023",
  },
  {
    title: "Python Certification",
    issuer: "Guvi",
    image: cert2,
    skills: ["Python"],
    date: "2023",
  },
  {
    title: "MySQL for Beginners",
    issuer: "Sololearn",
    image: cert11,
    skills: ["MySQL", "SQL"],
    date: "2023",
  },
  {
    title: "Introduction to JavaScript",
    issuer: "Sololearn",
    image: cert5,
    skills: ["JavaScript"],
    date: "2023",
  },
  {
    title: "Introduction to HTML",
    issuer: "Sololearn",
    image: cert1,
    skills: ["HTML"],
    date: "2023",
  },
  {
    title: "Python Intermediate",
    issuer: "Sololearn",
    image: cert13,
    skills: ["Python"],
    date: "2023",
  },
  {
    title: "Python for Beginners",
    issuer: "Sololearn",
    image: cert12,
    skills: ["Python"],
    date: "2023",
  },
  {
    title: "C++ for Beginners",
    issuer: "Sololearn",
    image: cert8,
    skills: ["C++", "OOP"],
    date: "2023",
  },
  {
    title: "C for Beginners",
    issuer: "Sololearn",
    image: cert7,
    skills: ["C"],
    date: "2023",
  },
];

export default function Certifications({ isPage = false }) {
  const TitleTag = isPage ? "h1" : "h2";
  const [selectedCert, setSelectedCert] = useState(null);

  useEffect(() => {
    if (!selectedCert) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setSelectedCert(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedCert]);

  return (
    <section id="certifications" className="w-full border-b border-theme-border">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Left Column */}
          <div className="lg:col-span-4">
            <span className="block font-mono text-[11px] uppercase tracking-[0.14em] text-secondary mb-3">
              07 / Credentials
            </span>
            <TitleTag className="font-editorial text-3xl sm:text-4xl font-normal tracking-tight text-primary mb-3">
              Certifications
            </TitleTag>
            <p className="text-sm text-secondary leading-relaxed max-w-xs">
              Completed coursework and virtual job simulations. Select any row
              to inspect the certificate.
            </p>
          </div>

          {/* Right Column: Ruled Ledger */}
          <div className="lg:col-span-8 border-t border-theme-border">
            {certifications.map((cert) => (
              <div
                key={`${cert.title}-${cert.issuer}`}
                className="py-4 border-b border-theme-border-light grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 items-baseline hover:bg-theme-hover-bg transition-colors px-2 -mx-2 rounded-sm"
              >
                <span className="sm:col-span-2 font-mono text-xs text-muted">
                  {cert.date}
                </span>

                <div className="sm:col-span-6">
                  <h3 className="text-sm sm:text-base font-medium text-primary">
                    {cert.title}
                  </h3>
                  <p className="font-mono text-[11px] text-secondary mt-0.5">
                    {cert.issuer} · {cert.skills.join(", ")}
                  </p>
                </div>

                <div className="sm:col-span-4 sm:text-right">
                  <button
                    type="button"
                    onClick={() => setSelectedCert(cert)}
                    className="inline-flex items-center gap-1 font-mono text-xs text-secondary hover:text-accent transition-colors editorial-link"
                  >
                    <span>Certificate</span>
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Certificate Lightbox */}
      {selectedCert && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedCert.title} certificate`}
          onClick={() => setSelectedCert(null)}
          className="fixed inset-0 z-50 bg-black/90 flex flex-col items-center justify-center p-4 sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl flex items-center justify-between text-white/90 font-mono text-xs mb-3"
          >
            <span>
              {selectedCert.title} — {selectedCert.issuer} ({selectedCert.date})
            </span>
            <button
              type="button"
              onClick={() => setSelectedCert(null)}
              aria-label="Close certificate"
              className="p-2 text-white hover:text-accent transition-colors"
            >
              <X size={20} />
            </button>
          </div>
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-3xl w-full flex justify-center"
          >
            <img
              src={selectedCert.image}
              alt={`${selectedCert.title} certificate`}
              className="max-h-[80vh] w-auto object-contain rounded-sm"
            />
          </div>
        </div>
      )}
    </section>
  );
}
