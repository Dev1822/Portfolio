import React, { useState } from "react";
import { ArrowUpRight } from "lucide-react";

import celestialImg from "../assets/project/celestial.webp";
import iccImg from "../assets/project/icc.webp";
import lovableImg from "../assets/project/lovablelabs.webp";
import jonesImg from "../assets/project/greatjones.webp";
import materialImg from "../assets/project/material.webp";
import marvelImg from "../assets/project/marvel.webp";
import youtubeImg from "../assets/project/youtube.webp";
import AiJobsImg from "../assets/project/AIJobsEDA.webp";
import RoadAccidentImg from "../assets/project/RoadEDA.webp";
import HeartDiseaseEDAImg from "../assets/project/HeartEDA.webp";
import APIHub from "../assets/project/apihub.webp";
import House from "../assets/project/HousePrediction.webp";
import CodingGita from "../assets/project/CodingGita.webp";
import BookmyShow from "../assets/project/BookMyShow.webp";
import FoodDeliveryAnalysis from "../assets/project/FoodDeliveryAnalysis.webp";
import PaySphere from "../assets/project/PaySphere.webp";
import Loan from "../assets/project/LoanApproval.webp";

const projects = [
  {
    title: "Loan Approval Predictor",
    role: "Full-Stack & ML",
    problem:
      "Predicts loan approval likelihood from applicant details by serving a scikit-learn model over Flask to a React UI.",
    tech: ["React", "Flask", "Scikit-learn"],
    category: "ML",
    image: Loan,
    github: "https://github.com/Dev1822/Loan-Approval-Predictor",
    demo: "https://loan-approval-predictor-dev-patel.vercel.app/",
    youtube: "https://www.youtube.com/watch?v=DqfZXuGVrFU",
  },
  {
    title: "PaySphere",
    role: "Full-Stack",
    problem:
      "Automates salary calculations, employee tracking, and payslip generation for small businesses in India.",
    tech: ["React", "Node.js", "Express", "MongoDB"],
    category: "Full-Stack",
    image: PaySphere,
    github: "https://github.com/Dev1822/paySphere",
    demo: "https://paysphere-dev-patel.vercel.app/",
    youtube: "https://www.youtube.com/watch?v=N3SizOsiNGw",
    documentation: "https://documenter.getpostman.com/view/50839751/2sBXqKofJr",
  },
  {
    title: "Food Delivery Analysis",
    role: "Data Analysis",
    problem:
      "Analyzes order, delivery, and city-level trends across Bangalore, Mumbai, Hyderabad, and Delhi.",
    tech: ["Python", "Pandas", "Matplotlib", "Seaborn", "Power BI", "MySQL"],
    category: "Data Analysis",
    image: FoodDeliveryAnalysis,
    github: "https://github.com/Dev1822/Food-Delivery-Platform-Analysis",
    demo: "https://github.com/Dev1822/Food-Delivery-Platform-Analysis/blob/master/dashboard.pbix",
    youtube: "https://youtu.be/zk62gzj_63g?si=4CmKlGCl_8VwPvfp",
  },
  {
    title: "House Price Prediction",
    role: "Full-Stack & ML",
    problem:
      "Estimates property prices in real time from user-entered housing features via a Flask and scikit-learn backend.",
    tech: ["React", "Tailwind CSS", "Flask", "Scikit-learn"],
    category: "ML",
    image: House,
    github: "https://github.com/Dev1822/House-Price-Prediction",
    demo: "https://dev-patel-house-price-prediction.vercel.app/",
    youtube: "https://youtu.be/WZbXbY-t468?si=ByhUX8cU2xtfQdmy",
  },
  {
    title: "API Studio",
    role: "Full-Stack",
    problem:
      "Lets developers send, inspect, and save HTTP API requests in a Postman-style workspace.",
    tech: ["React", "Node.js", "Express", "MongoDB"],
    category: "Full-Stack",
    image: APIHub,
    github: "https://github.com/Dev1822/APIStudio",
    demo: "https://api-studio-gilt.vercel.app/",
    youtube: "https://youtu.be/A7olsHoMyVo?si=F8RdHvWFcCxUdDIn",
    documentation: "https://api-studio.docs.buildwithfern.com",
  },
  {
    title: "Heart Disease EDA",
    role: "Data Analysis",
    problem:
      "Explores patient clinical records to surface correlations and risk factors associated with heart disease.",
    tech: ["Python", "Pandas", "Matplotlib", "Seaborn"],
    category: "Data Analysis",
    image: HeartDiseaseEDAImg,
    github: "https://github.com/Dev1822/Heart-Disease-EDA",
    demo: "https://www.kaggle.com/code/devdaxinpatel/heart-disease-eda",
    youtube: "https://youtu.be/51tybZ329-U?si=-jHoLbyBZVO7sJ9_",
  },
  {
    title: "Road Accident EDA",
    role: "Data Analysis",
    problem:
      "Identifies recurring accident conditions, severity patterns, and contributing factors from historical records.",
    tech: ["Python", "Pandas", "Matplotlib", "Seaborn"],
    category: "Data Analysis",
    image: RoadAccidentImg,
    github: "https://github.com/Dev1822/Road-Accident-EDA",
    demo: "https://www.kaggle.com/code/devdaxinpatel/road-accident-eda",
    youtube: "https://youtu.be/Xdwc3iRw7nQ?si=q0lw472rbFNRTMLI",
  },
  {
    title: "AI Jobs EDA",
    role: "Data Analysis",
    problem:
      "Examines salary distributions, role demand, and remote-work trends across AI and data job postings.",
    tech: ["Python", "Pandas", "Matplotlib", "Seaborn"],
    category: "Data Analysis",
    image: AiJobsImg,
    github: "https://github.com/Dev1822/AI-Jobs-EDA",
    demo: "https://www.kaggle.com/code/devdaxinpatel/ai-jobs-eda",
    youtube: "https://youtu.be/tEBGd_WqtFQ?si=d0zG_bYLqn7XxB2D",
  },
  {
    title: "YouTube Clone",
    role: "Frontend",
    problem:
      "Replicates video feed browsing, live search, and playback using third-party video APIs.",
    tech: ["HTML", "CSS", "JavaScript"],
    category: "Website Clone",
    image: youtubeImg,
    github: "https://github.com/Dev1822/Youtube",
    demo: "https://devpatel-youtube.vercel.app/",
    youtube: "https://youtu.be/pSq221gyFOw?si=nL3i_qpWxBQYWSty",
  },
  {
    title: "Material Kitchen",
    role: "Frontend",
    problem:
      "Front-end study focused on editorial typography, product grid spacing, and responsive navigation.",
    tech: ["HTML", "CSS"],
    category: "Website Clone",
    image: materialImg,
    github: "https://github.com/Dev1822/MaterialKitchen",
    demo: "https://devpatel-materialkitchen.netlify.app/",
    youtube: "https://youtu.be/0bx3x5z91Uw?si=1ldwYtSuWgeDxBVj",
  },
  {
    title: "GreatJones",
    role: "Frontend",
    problem:
      "Front-end layout study exploring split-screen sections and custom CSS shapes.",
    tech: ["HTML", "CSS"],
    category: "Website Clone",
    image: jonesImg,
    github: "https://github.com/Dev1822/GreatJones",
    demo: "https://devpatel-greatjones.netlify.app/",
    youtube: "https://youtu.be/Sl42Qp50gDg?si=6Qr-5N4UTNJmmBwU",
  },
  {
    title: "Celestial AI",
    role: "Frontend",
    problem:
      "Responsive layout study implementing custom mobile navigation and structured landing sections.",
    tech: ["HTML", "CSS"],
    category: "Website Clone",
    image: celestialImg,
    github: "https://github.com/Dev1822/Celestial.ai",
    demo: "https://devpatel-celestial.netlify.app/",
    youtube: "https://youtu.be/0cJ2_vgHXvU?si=v6dVuBhRLkOf0HuR",
  },
  {
    title: "Lovable Labs",
    role: "Frontend",
    problem:
      "Pixel-level layout reproduction practicing spacing consistency and visual hierarchy.",
    tech: ["HTML", "CSS"],
    category: "Website Clone",
    image: lovableImg,
    github: "https://github.com/Dev1822/LovableLabs",
    demo: "https://devpatel-lovelablelabs.netlify.app/",
    youtube: "https://youtu.be/hcp5zGBug4g?si=4TmAO2fATqnGvnY3",
  },
  {
    title: "ICC Website Clone",
    role: "Frontend",
    problem:
      "Organizes dense cricket match and ranking tables with sticky navigation and structured grids.",
    tech: ["HTML", "CSS"],
    category: "Website Clone",
    image: iccImg,
    github: "https://github.com/Dev1822/ICC",
    demo: "https://devpatel-iccclone.netlify.app/",
    youtube: "https://youtu.be/jV49mB7--u0?si=fKJwh6_tB0T8nan9",
  },
  {
    title: "Marvel",
    role: "Frontend",
    problem:
      "Foundational HTML & CSS exercise in Flexbox alignment, media cards, and responsive flow.",
    tech: ["HTML", "CSS"],
    category: "Website Clone",
    image: marvelImg,
    github: "https://github.com/Dev1822/Marvel",
    demo: "https://devpatel-marvelclone.netlify.app/",
    youtube: "https://youtu.be/PZ7ooy59W0s?si=Y1T6J_juBC1BZsDU",
  },
  {
    title: "CodingGita Website UI",
    role: "UI Design",
    problem:
      "Componentized Figma redesign for the CodingGita platform focusing on clarity and modular layout.",
    tech: ["Figma", "UI/UX"],
    category: "Figma",
    image: CodingGita,
    demo: "https://www.figma.com/design/v7oAom74sFxLaaf0JO8UvI/Untitled?node-id=64-11&t=eRqg7RX5Tedkqwgt-1",
  },
  {
    title: "BookMyShow Website UI",
    role: "UI Design",
    problem:
      "Figma UI concept for BookMyShow streamlining event discovery and ticket-booking screens.",
    tech: ["Figma", "UI/UX"],
    category: "Figma",
    image: BookmyShow,
    demo: "https://www.figma.com/design/v7oAom74sFxLaaf0JO8UvI/Untitled?node-id=82-419&t=eRqg7RX5Tedkqwgt-1",
  },
];

const categories = ["All", "Full-Stack", "ML", "Data Analysis", "Website Clone", "Figma"];

export default function Projects({ isPage = false }) {
  const TitleTag = isPage ? "h1" : "h2";
  const [filter, setFilter] = useState("All");

  const filteredProjects = projects.filter((project) =>
    filter === "All" ? true : project.category === filter
  );

  return (
    <section id="projects" className="w-full border-b border-theme-border">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-24">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <span className="block font-mono text-[11px] uppercase tracking-[0.14em] text-secondary mb-3">
              01 / Selected Work
            </span>
            <TitleTag className="font-editorial text-3xl sm:text-4xl md:text-5xl font-normal tracking-tight text-primary">
              Projects
            </TitleTag>
          </div>
          <p className="text-sm text-secondary max-w-md leading-relaxed">
            Full-stack applications, machine learning tools, data analyses, and
            front-end studies. Every entry links to source code or a live build.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="flex items-center gap-5 sm:gap-7 overflow-x-auto no-scrollbar border-b border-theme-border mb-2"
        >
          {categories.map((cat) => {
            const count =
              cat === "All"
                ? projects.length
                : projects.filter((p) => p.category === cat).length;
            const active = filter === cat;

            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(cat)}
                className={`shrink-0 pb-3 text-xs sm:text-sm font-mono transition-colors border-b-2 -mb-px ${
                  active
                    ? "border-accent text-primary font-medium"
                    : "border-transparent text-secondary hover:text-primary"
                }`}
              >
                {cat} <span className="text-muted">({count})</span>
              </button>
            );
          })}
        </div>

        {/* Editorial Case-Study Rows */}
        <div className="divide-y divide-theme-border-light">
          {filteredProjects.map((project, index) => {
            const rowNum = String(index + 1).padStart(2, "0");

            return (
              <article
                key={project.title}
                className="group py-7 sm:py-8 px-2 -mx-2 rounded-sm hover:bg-theme-hover-bg transition-colors duration-200 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-start"
              >
                {/* Index */}
                <div className="hidden lg:block lg:col-span-1 pt-1 font-mono text-xs text-muted">
                  {rowNum}
                </div>

                {/* Screenshot */}
                <div className="lg:col-span-3">
                  <a
                    href={project.demo || project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block aspect-video w-full overflow-hidden border border-theme-border bg-surface rounded-sm"
                    aria-label={`Open ${project.title}`}
                  >
                    <img
                      src={project.image}
                      alt={`${project.title} screenshot`}
                      loading="lazy"
                      className={`w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03] ${
                        project.category === "Figma" ? "object-top" : ""
                      }`}
                    />
                  </a>
                </div>

                {/* Details */}
                <div className="lg:col-span-5">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mb-1.5">
                    <span className="lg:hidden font-mono text-xs text-muted">
                      {rowNum}
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-wider text-accent">
                      {project.category}
                    </span>
                    <span className="text-muted text-xs" aria-hidden="true">
                      ·
                    </span>
                    <span className="font-mono text-[11px] text-secondary">
                      {project.role}
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-medium text-primary tracking-tight mb-2">
                    {project.title}
                  </h3>

                  <p className="text-sm text-secondary leading-relaxed mb-3">
                    {project.problem}
                  </p>

                  <p className="font-mono text-xs text-muted">
                    {project.tech.join(" · ")}
                  </p>
                </div>

                {/* Links */}
                <div className="lg:col-span-3 flex flex-wrap lg:flex-col lg:items-end gap-x-5 gap-y-2 pt-1">
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:text-accent transition-colors editorial-link"
                    >
                      <span>{project.category === "Figma" ? "Figma" : "Live"}</span>
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                  )}
                  {project.github && project.category !== "Figma" && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-sm text-secondary hover:text-primary transition-colors editorial-link"
                    >
                      <span>Repo</span>
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                  )}
                  {project.youtube && project.category !== "Figma" && (
                    <a
                      href={project.youtube}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-sm text-secondary hover:text-primary transition-colors editorial-link"
                    >
                      <span>Walkthrough</span>
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                  )}
                  {project.documentation && (
                    <a
                      href={project.documentation}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-sm text-secondary hover:text-primary transition-colors editorial-link"
                    >
                      <span>API Docs</span>
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
