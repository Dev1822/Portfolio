import React, { useState, useEffect } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from "lucide-react";

import electrosphereCert from "../assets/hackathon/Electrosphere/Certificate/Electrosphere 2026 Certificate.webp";
import dopplegangerCert from "../assets/hackathon/Doppleganger/Certificate/Doppleganger.webp";

import dImage1 from "../assets/hackathon/Doppleganger/image1.webp";
import dImage2 from "../assets/hackathon/Doppleganger/image2.webp";
import dImage3 from "../assets/hackathon/Doppleganger/image3.webp";
import dImage4 from "../assets/hackathon/Doppleganger/image4.webp";

import eImage1 from "../assets/hackathon/Electrosphere/image1.webp";
import eImage2 from "../assets/hackathon/Electrosphere/image2.webp";
import eImage3 from "../assets/hackathon/Electrosphere/image3.webp";
import eImage4 from "../assets/hackathon/Electrosphere/image4.webp";

import charusatCert from "../assets/hackathon/CharusatXOceanlabs/Certificate/CharusatXOceanlabs.webp";
import cImage1 from "../assets/hackathon/CharusatXOceanlabs/image1.webp";
import cImage2 from "../assets/hackathon/CharusatXOceanlabs/image2.webp";
import cImage3 from "../assets/hackathon/CharusatXOceanlabs/image3.webp";

import hacksprintCert from "../assets/hackathon/Hacksprint/Certificate/Hacksprint.webp";
import hImage1 from "../assets/hackathon/Hacksprint/image1.webp";
import hImage2 from "../assets/hackathon/Hacksprint/image2.webp";
import hImage3 from "../assets/hackathon/Hacksprint/image3.webp";
import hImage4 from "../assets/hackathon/Hacksprint/image4.webp";
import hImage5 from "../assets/hackathon/Hacksprint/image5.webp";

const hackathons = [
  {
    title: "HackSprint",
    organization: "CodingGita",
    date: "2026",
    result: "3rd Place",
    images: [hacksprintCert, hImage1, hImage2, hImage3, hImage4, hImage5],
    project: {
      name: "Tales Beyond the Tomb",
      description:
        "Real-time multiplayer mystery game with voice-chat lobbies, AI-generated clues, and suspect voting.",
      tech: ["React", "Node.js", "MongoDB"],
      github: "https://github.com/Dev1822/syntaxsquad",
      demo: "https://tales-beyond-the-tomb-syntax-squad.vercel.app/",
    },
  },
  {
    title: "Doppleganger",
    organization: "OpenPools",
    date: "2026",
    images: [dopplegangerCert, dImage1, dImage2, dImage3, dImage4],
    project: {
      name: "PlantPal",
      description:
        "Plant care platform featuring watering schedules, pest detection, and a community hub.",
      tech: ["React", "Node.js", "MySQL"],
      github: "https://github.com/Dev1822/PlantPal",
      demo: "https://plant-pal-ten.vercel.app/",
    },
  },
  {
    title: "Electrosphere 2026",
    organization: "Tech Fest",
    date: "2026",
    images: [electrosphereCert, eImage1, eImage2, eImage3, eImage4],
    project: {
      name: "Kalix AI",
      description:
        "Chat and audio-reply assistant built for answering user queries quickly.",
      tech: ["HTML", "CSS", "JavaScript"],
      github: "https://github.com/Dev1822/Kalix",
      demo: "https://kalix-syntax-squad.vercel.app/",
    },
  },
  {
    title: "OceanLab X CHARUSAT Hacks",
    organization: "DEPSTAR & OceanLab · 48-hour Offline",
    date: "2026",
    images: [charusatCert, cImage1, cImage2, cImage3],
    project: {
      name: "Venture AI",
      description:
        "Startup idea validator that evaluates concepts against market data and competitor analysis.",
      tech: ["React", "Tailwind CSS", "Node.js", "Express", "MongoDB"],
      github: "https://github.com/Dev1822/VentureAI",
      demo: "https://venture-ai-devduo.vercel.app/",
    },
  },
];

function HackathonRow({ hackathon, onOpenGallery }) {
  const [index, setIndex] = useState(0);
  const total = hackathon.images.length;

  const prev = (e) => {
    e.stopPropagation();
    setIndex((i) => (i - 1 + total) % total);
  };
  const next = (e) => {
    e.stopPropagation();
    setIndex((i) => (i + 1) % total);
  };

  return (
    <article className="py-8 border-b border-theme-border-light grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
      {/* Gallery Thumbnail */}
      <div className="lg:col-span-5">
        <div className="border border-theme-border bg-surface rounded-sm overflow-hidden">
          <button
            type="button"
            onClick={() => onOpenGallery(hackathon, index)}
            className="block w-full aspect-video relative overflow-hidden bg-surface-light text-left cursor-zoom-in"
            aria-label={`Open ${hackathon.title} photo ${index + 1} of ${total}`}
          >
            <img
              src={hackathon.images[index]}
              alt={`${hackathon.title} photo ${index + 1}`}
              loading="lazy"
              className="w-full h-full object-cover"
            />
          </button>

          <div className="px-3 py-2 border-t border-theme-border-light flex items-center justify-between font-mono text-[11px] text-secondary">
            <span>
              {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={prev}
                aria-label={`Previous ${hackathon.title} photo`}
                className="p-1 hover:text-primary transition-colors"
              >
                <ChevronLeft size={15} />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label={`Next ${hackathon.title} photo`}
                className="p-1 hover:text-primary transition-colors"
              >
                <ChevronRight size={15} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Details */}
      <div className="lg:col-span-7 flex flex-col justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mb-2 font-mono text-xs">
            <span className="text-secondary">{hackathon.date}</span>
            <span className="text-muted" aria-hidden="true">·</span>
            <span className="text-secondary">{hackathon.organization}</span>
            {hackathon.result && (
              <>
                <span className="text-muted" aria-hidden="true">·</span>
                <span className="text-accent font-medium uppercase tracking-wider">
                  {hackathon.result}
                </span>
              </>
            )}
          </div>

          <h3 className="text-xl sm:text-2xl font-medium text-primary tracking-tight mb-1">
            {hackathon.title}
          </h3>

          <p className="text-sm font-medium text-primary/90 mb-2">
            Built: {hackathon.project.name}
          </p>

          <p className="text-sm text-secondary leading-relaxed mb-4 max-w-xl">
            {hackathon.project.description}
          </p>

          <p className="font-mono text-xs text-muted mb-5">
            {hackathon.project.tech.join(" · ")}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5">
          <a
            href={hackathon.project.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:text-accent transition-colors editorial-link"
          >
            <span>Live</span>
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
          <a
            href={hackathon.project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-sm text-secondary hover:text-primary transition-colors editorial-link"
          >
            <span>Repo</span>
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  );
}

function Lightbox({ hackathon, initialIndex, onClose }) {
  const [index, setIndex] = useState(initialIndex);
  const total = hackathon.images.length;

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") setIndex((i) => (i + 1) % total);
      if (e.key === "ArrowLeft") setIndex((i) => (i - 1 + total) % total);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [total, onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${hackathon.title} image viewer`}
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/90 flex flex-col items-center justify-center p-4 sm:p-8"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-4xl flex items-center justify-between text-white/80 font-mono text-xs mb-3"
      >
        <span>
          {hackathon.title} — {index + 1} / {total}
        </span>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close image viewer"
          className="p-2 text-white hover:text-accent transition-colors"
        >
          <X size={20} />
        </button>
      </div>

      <div
        onClick={(e) => e.stopPropagation()}
        className="relative max-w-4xl w-full flex items-center justify-center"
      >
        <img
          src={hackathon.images[index]}
          alt={`${hackathon.title} photo ${index + 1}`}
          className="max-h-[78vh] w-auto object-contain rounded-sm"
        />
      </div>

      <div
        onClick={(e) => e.stopPropagation()}
        className="mt-4 flex items-center gap-4 text-white"
      >
        <button
          type="button"
          onClick={() => setIndex((i) => (i - 1 + total) % total)}
          aria-label="Previous photo"
          className="p-2 border border-white/20 rounded-sm hover:border-white/50 transition-colors"
        >
          <ChevronLeft size={18} />
        </button>
        <button
          type="button"
          onClick={() => setIndex((i) => (i + 1) % total)}
          aria-label="Next photo"
          className="p-2 border border-white/20 rounded-sm hover:border-white/50 transition-colors"
        >
          <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
}

export default function Hackathons({ isPage = false }) {
  const TitleTag = isPage ? "h1" : "h2";
  const [selectedGallery, setSelectedGallery] = useState(null);

  useEffect(() => {
    document.body.style.overflow = selectedGallery ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [selectedGallery]);

  return (
    <section id="hackathons" className="w-full border-b border-theme-border">
      {selectedGallery && (
        <Lightbox
          hackathon={selectedGallery.hackathon}
          initialIndex={selectedGallery.index}
          onClose={() => setSelectedGallery(null)}
        />
      )}

      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <span className="block font-mono text-[11px] uppercase tracking-[0.14em] text-secondary mb-3">
              04 / Hackathons
            </span>
            <TitleTag className="font-editorial text-3xl sm:text-4xl md:text-5xl font-normal tracking-tight text-primary">
              Built Under Time Limits
            </TitleTag>
          </div>
          <p className="text-sm text-secondary max-w-md leading-relaxed">
            Working prototypes shipped in 24- to 48-hour team sprints, with
            event photos and certificates.
          </p>
        </div>

        <div className="border-t border-theme-border">
          {hackathons.map((h) => (
            <HackathonRow
              key={h.title}
              hackathon={h}
              onOpenGallery={(hackathon, index) =>
                setSelectedGallery({ hackathon, index })
              }
            />
          ))}
        </div>
      </div>
    </section>
  );
}
