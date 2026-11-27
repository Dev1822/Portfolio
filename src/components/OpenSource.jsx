import React, { useState, useEffect } from "react";
import { ArrowUpRight, X } from "lucide-react";
import { GitHubCalendar } from "react-github-calendar";

import elusocCert from "../assets/open_source/ELUSOC26/Certificate.jpg";
import elusocDashboard from "../assets/open_source/ELUSOC26/Dashboard.png";
import elusocTicket from "../assets/open_source/ELUSOC26/elusoc-ticket-Dev1822.png";
import elusocLogo from "../assets/open_source/ELUSOC26/Logo.png";

import badgeSpawnling from "../assets/open_source/ELUSOC26/Badges/Spawnling(Score 1 point).png";
import badgeStoneCoder from "../assets/open_source/ELUSOC26/Badges/Stone_Coder(50 points).png";
import badgeIronDev from "../assets/open_source/ELUSOC26/Badges/Iron_Developer(150 points).png";
import badgeGoldEng from "../assets/open_source/ELUSOC26/Badges/Gold_Engineer(Score 350 points).png";
import badgeDiamondArch from "../assets/open_source/ELUSOC26/Badges/Diamond_Architech(750 points).png";
import badgeEndConqueror from "../assets/open_source/ELUSOC26/Badges/End Conqueror(1500 points).png";

import ecsocCert from "../assets/open_source/ECSOC26/Participation_Certificate.png";
import ecsocAppreciationCert from "../assets/open_source/ECSOC26/Appreciation_Certificate (Top 500).png";
import ecsocDashboard from "../assets/open_source/ECSOC26/Dashboard.png";
import ecsocLogo from "../assets/open_source/ECSOC26/logo.jpg";

import ecsocAdminBadge from "../assets/open_source/ECSOC26/Badges/Project_Admin(Get Selected As A Project Admin).png";
import ecsocEliteBadge from "../assets/open_source/ECSOC26/Badges/Elite(Reach 5000XP).png";
import ecsocRookieBadge from "../assets/open_source/ECSOC26/Badges/Rookie(Reach 1000XP).png";
import ecsocHustlerBadge from "../assets/open_source/ECSOC26/Badges/Hustler(Reach 500XP).png";
import ecsocBeginnerBadge from "../assets/open_source/ECSOC26/Badges/Beginner(Reach 150XP).png";

import gssocCert from "../assets/open_source/GSSOC26/Certificate.png";
import gssocLogo from "../assets/open_source/GSSOC26/Logo.png";
import gssocDashboard from "../assets/open_source/GSSOC26/Dashboard.png";
import gssocContributions from "../assets/open_source/GSSOC26/Contribution_Section.png";
import gssocProjects from "../assets/open_source/GSSOC26/Difficulties_And_Projects.png";

import gssocChampionBadge from "../assets/open_source/GSSOC26/Badges/Champion(Reach 10,000 points).png";
import gssocEliteBadge from "../assets/open_source/GSSOC26/Badges/elite(Reach 5000 Points).png";
import gssocLegendBadge from "../assets/open_source/GSSOC26/Badges/Legend(100 PRs Merged).png";
import gssocProlificBadge from "../assets/open_source/GSSOC26/Badges/Prolific(50 PRs Merged)..png";
import gssocTop100Badge from "../assets/open_source/GSSOC26/Badges/Top_100.png";

const openSourceData = [
  {
    id: "ecsoc-26",
    program: "ECSoC ’26",
    fullName: "Elite Coders Summer of Code 2026",
    role: "Project Admin",
    roleType: "admin",
    rank: "Rank #6",
    rankLabel: "Top 10 Finish · 5,000+ XP",
    logo: ecsocLogo,
    summary:
      "Maintained open-source repositories, wrote structured issue specs, reviewed community pull requests, and mentored first-time contributors.",
    highlights: [
      "Ranked #6 overall among Project Admins and Mentors",
      "Awarded Certificate of Appreciation (Top 500 Finish)",
      "Reached Elite Tier (5,000+ XP) with 5 milestone badges",
      "Reviewed and merged community PRs with CI checks",
    ],
    badgesUnlocked: [
      { name: "Elite Tier", pts: "5000+ XP", img: ecsocEliteBadge },
      { name: "Project Admin", pts: "Admin", img: ecsocAdminBadge },
      { name: "Rookie", pts: "1000 XP", img: ecsocRookieBadge },
      { name: "Hustler", pts: "500 XP", img: ecsocHustlerBadge },
      { name: "Beginner", pts: "150 XP", img: ecsocBeginnerBadge },
    ],
    gallery: [
      { title: "ECSoC '26 Appreciation Certificate (Top 500)", src: ecsocAppreciationCert, type: "Certificate" },
      { title: "ECSoC '26 Participation Certificate", src: ecsocCert, type: "Certificate" },
      { title: "Leaderboard Snapshot (Rank #6)", src: ecsocDashboard, type: "Dashboard" },
    ],
    links: {
      github: "https://github.com/Dev1822/paySphere",
      live: "https://paysphere-dev-patel.vercel.app/",
    },
  },
  {
    id: "elusoc-26",
    program: "ElUSoC ’26",
    fullName: "EduLinkUp Summer of Code 2026",
    role: "Contributor",
    roleType: "contributor",
    rank: "Rank #11",
    rankLabel: "Top 15 Global · 1,500+ XP",
    logo: elusocLogo,
    summary:
      "Ranked #11 globally and unlocked all 6 tier badges up to End Conqueror by shipping feature and optimization pull requests across participating repositories.",
    highlights: [
      "Secured Rank #11 on the official leaderboard",
      "Unlocked all 6 progression badges through End Conqueror (1,500 pts)",
      "Merged feature and bug-fix PRs across multiple repositories",
    ],
    badgesUnlocked: [
      { name: "End Conqueror", pts: "1500+ pts", img: badgeEndConqueror },
      { name: "Diamond Architect", pts: "750 pts", img: badgeDiamondArch },
      { name: "Gold Engineer", pts: "350 pts", img: badgeGoldEng },
      { name: "Iron Developer", pts: "150 pts", img: badgeIronDev },
      { name: "Stone Coder", pts: "50 pts", img: badgeStoneCoder },
      { name: "Spawnling", pts: "1 pt", img: badgeSpawnling },
    ],
    gallery: [
      { title: "ElUSoC '26 Official Certificate", src: elusocCert, type: "Certificate" },
      { title: "Leaderboard Snapshot (Rank #11)", src: elusocDashboard, type: "Dashboard" },
      { title: "Developer Ticket & Badge", src: elusocTicket, type: "Ticket" },
    ],
  },
  {
    id: "gssoc-26",
    program: "GSSoC ’26",
    fullName: "GirlScript Summer of Code 2026",
    role: "Contributor",
    roleType: "contributor",
    rank: "Rank #90",
    rankLabel: "Top 100 Finish · 10,000+ Pts",
    logo: gssocLogo,
    summary:
      "Finished in the Top 100 (Rank #90), contributing UI improvements, code refactors, and documentation updates across open-source projects.",
    highlights: [
      "Finished in the Top 100 (Rank #90) on the contributor leaderboard",
      "Unlocked Champion (10,000+ pts) and Legend (100+ merged PRs) badges",
      "Collaborated with maintainers across multiple repositories",
    ],
    badgesUnlocked: [
      { name: "Champion", pts: "10,000+ pts", img: gssocChampionBadge },
      { name: "Legend", pts: "100+ PRs", img: gssocLegendBadge },
      { name: "Elite", pts: "5000+ pts", img: gssocEliteBadge },
      { name: "Prolific", pts: "50+ PRs", img: gssocProlificBadge },
      { name: "Top 100", pts: "Rank #90", img: gssocTop100Badge },
    ],
    gallery: [
      { title: "GSSoC '26 Official Certificate", src: gssocCert, type: "Certificate" },
      { title: "GSSoC '26 Leaderboard Snapshot (Rank #90)", src: gssocDashboard, type: "Dashboard" },
      { title: "Merged PRs & Contributions", src: gssocContributions, type: "Contributions" },
      { title: "Project Breakdown", src: gssocProjects, type: "Projects" },
    ],
  },
];

export default function OpenSource({ isPage = false }) {
  const TitleTag = isPage ? "h1" : "h2";
  const [selectedProgram, setSelectedProgram] = useState("all");
  const [activeImageModal, setActiveImageModal] = useState(null);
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

  useEffect(() => {
    if (!activeImageModal) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setActiveImageModal(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeImageModal]);

  const filteredPrograms = openSourceData.filter((item) => {
    if (selectedProgram === "admin") return item.roleType === "admin";
    if (selectedProgram === "contributor") return item.roleType === "contributor";
    return true;
  });

  return (
    <section id="open-source" className="w-full border-b border-theme-border">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-24">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <span className="block font-mono text-[11px] uppercase tracking-[0.14em] text-secondary mb-3">
              05 / Open Source
            </span>
            <TitleTag className="font-editorial text-3xl sm:text-4xl md:text-5xl font-normal tracking-tight text-primary">
              Community &amp; Maintainer Work
            </TitleTag>
          </div>
          <a
            href="https://github.com/Dev1822"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-primary hover:text-accent transition-colors editorial-link self-start md:self-auto"
          >
            <span>github.com/Dev1822</span>
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </div>

        {/* GitHub Calendar */}
        <div className="mb-12 border border-theme-border bg-surface p-5 sm:p-6 rounded-sm overflow-x-auto">
          <div className="flex items-center justify-between gap-4 mb-4">
            <span className="font-mono text-xs uppercase tracking-wider text-secondary">
              GitHub Contribution Activity
            </span>
            <span className="font-mono text-xs text-muted">@Dev1822</span>
          </div>
          <div className="flex justify-center">
            <GitHubCalendar
              username="Dev1822"
              blockSize={12}
              blockMargin={4}
              fontSize={12}
              colorScheme={isLight ? "light" : "dark"}
              labels={{
                totalCount: "{{count}} contributions in the last year",
              }}
            />
          </div>
        </div>

        {/* Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter open source programs by role"
          className="flex items-center gap-6 border-b border-theme-border mb-2"
        >
          {[
            { id: "all", label: "All Programs (3)" },
            { id: "admin", label: "Project Admin (1)" },
            { id: "contributor", label: "Contributor (2)" },
          ].map((tab) => {
            const active = selectedProgram === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedProgram(tab.id)}
                className={`pb-3 text-xs sm:text-sm font-mono transition-colors border-b-2 -mb-px ${
                  active
                    ? "border-accent text-primary font-medium"
                    : "border-transparent text-secondary hover:text-primary"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Program Rows */}
        <div className="divide-y divide-theme-border-light">
          {filteredPrograms.map((prog) => (
            <article key={prog.id} className="py-10 space-y-6">
              {/* Top Row */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                <div className="lg:col-span-4 flex items-start gap-3.5">
                  <img
                    src={prog.logo}
                    alt={`${prog.program} logo`}
                    loading="lazy"
                    className="w-11 h-11 object-contain border border-theme-border bg-surface p-1 rounded-sm shrink-0"
                  />
                  <div>
                    <h3 className="text-xl font-medium text-primary">
                      {prog.program}
                    </h3>
                    <p className="text-xs text-secondary mb-1.5">
                      {prog.fullName}
                    </p>
                    <p className="font-mono text-[11px] text-accent uppercase tracking-wider">
                      {prog.role} · {prog.rank}
                    </p>
                  </div>
                </div>

                <div className="lg:col-span-8 space-y-4">
                  <p className="text-sm sm:text-base text-secondary leading-relaxed">
                    {prog.summary}
                  </p>

                  <ul className="space-y-1.5 text-sm text-primary/90 list-disc pl-5">
                    {prog.highlights.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>

                  {prog.links && (
                    <div className="flex flex-wrap items-center gap-5 pt-1">
                      {prog.links.live && (
                        <a
                          href={prog.links.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:text-accent transition-colors editorial-link"
                        >
                          <span>Maintained Project</span>
                          <ArrowUpRight size={14} aria-hidden="true" />
                        </a>
                      )}
                      {prog.links.github && (
                        <a
                          href={prog.links.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-sm text-secondary hover:text-primary transition-colors editorial-link"
                        >
                          <span>Repo</span>
                          <ArrowUpRight size={14} aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </div>

              {/* Badges & Proof Thumbnails */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-2">
                <div className="lg:col-span-4">
                  <span className="block font-mono text-[11px] uppercase tracking-wider text-muted mb-2.5">
                    Badges ({prog.badgesUnlocked.length})
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {prog.badgesUnlocked.map((b) => (
                      <button
                        key={b.name}
                        type="button"
                        onClick={() =>
                          setActiveImageModal({
                            title: `${b.name} (${b.pts})`,
                            src: b.img,
                          })
                        }
                        title={`${b.name} — ${b.pts}`}
                        className="p-1.5 border border-theme-border bg-surface hover:border-accent/60 rounded-sm transition-colors"
                      >
                        <img
                          src={b.img}
                          alt={`${b.name} badge`}
                          loading="lazy"
                          className="w-9 h-9 object-contain"
                        />
                      </button>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-8">
                  <span className="block font-mono text-[11px] uppercase tracking-wider text-muted mb-2.5">
                    Certificates &amp; Snapshots
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {prog.gallery.map((item) => (
                      <button
                        key={item.title}
                        type="button"
                        onClick={() => setActiveImageModal(item)}
                        className="text-left border border-theme-border bg-surface hover:border-primary/40 p-2 rounded-sm transition-colors group"
                      >
                        <div className="aspect-[16/10] w-full overflow-hidden bg-surface-light mb-2">
                          <img
                            src={item.src}
                            alt={item.title}
                            loading="lazy"
                            className="w-full h-full object-contain group-hover:scale-[1.03] transition-transform duration-200"
                          />
                        </div>
                        <span className="block font-mono text-[10px] uppercase tracking-wider text-accent">
                          {item.type}
                        </span>
                        <span className="block text-xs text-primary truncate">
                          {item.title}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeImageModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeImageModal.title}
          onClick={() => setActiveImageModal(null)}
          className="fixed inset-0 z-50 bg-black/90 flex flex-col items-center justify-center p-4 sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl flex items-center justify-between text-white/90 font-mono text-xs mb-3"
          >
            <span className="truncate pr-4">{activeImageModal.title}</span>
            <button
              type="button"
              onClick={() => setActiveImageModal(null)}
              aria-label="Close modal"
              className="p-2 text-white hover:text-accent transition-colors"
            >
              <X size={20} />
            </button>
          </div>
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-4xl w-full flex justify-center"
          >
            <img
              src={activeImageModal.src}
              alt={activeImageModal.title}
              className="max-h-[80vh] w-auto object-contain rounded-sm"
            />
          </div>
        </div>
      )}
    </section>
  );
}
