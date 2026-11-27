import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Sun, Moon } from "lucide-react";

const navItems = [
  { name: "Projects", href: "/software-projects" },
  { name: "About", href: "/about-dev-patel" },
  { name: "Skills", href: "/developer-skills" },
  { name: "Hackathons", href: "/hackathon-experience" },
  { name: "Open Source", href: "/open-source-contributions" },
  { name: "Education", href: "/academic-education" },
  { name: "Certifications", href: "/tech-certifications" },
  { name: "LeetCode", href: "/leetcode-profile" },
  { name: "Contact", href: "/contact-dev-patel" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpenPath, setMenuOpenPath] = useState(null);
  const location = useLocation();
  const mobileMenuOpen = menuOpenPath === location.pathname;

  const [isDark, setIsDark] = useState(() => {
    try {
      const saved = localStorage.getItem("theme");
      return saved ? saved === "dark" : true;
    } catch {
      return true;
    }
  });

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.remove("light");
      root.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      root.classList.remove("dark");
      root.classList.add("light");
      localStorage.setItem("theme", "light");
    }
  }, [isDark]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setMenuOpenPath(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileMenuOpen]);

  const toggleTheme = () => setIsDark((prev) => !prev);

  return (
    <header
      className={`sticky top-0 left-0 right-0 z-50 transition-colors duration-200 ${
        scrolled
          ? "bg-background/95 backdrop-blur-sm border-b border-theme-border"
          : "bg-background border-b border-theme-border-light"
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
        <Link
          to="/"
          className="font-editorial text-xl font-medium tracking-tight text-primary hover:text-accent transition-colors shrink-0"
        >
          Dev Patel<span className="text-accent">.</span>
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-5 xl:gap-6">
          {navItems.map((item) => {
            const isActive = location.pathname === item.href;
            return (
              <Link
                key={item.href}
                to={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`text-[13px] tracking-tight transition-colors editorial-link ${
                  isActive
                    ? "text-accent font-medium"
                    : "text-secondary hover:text-primary"
                }`}
              >
                {item.name}
              </Link>
            );
          })}

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            className="ml-2 p-2 border border-theme-border text-secondary hover:text-primary hover:border-primary/40 transition-colors rounded-sm"
          >
            {isDark ? <Sun size={15} /> : <Moon size={15} />}
          </button>
        </nav>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            className="p-2 border border-theme-border text-secondary hover:text-primary transition-colors rounded-sm"
          >
            {isDark ? <Sun size={16} /> : <Moon size={16} />}
          </button>

          <button
            type="button"
            onClick={() =>
              setMenuOpenPath((prev) =>
                prev === location.pathname ? null : location.pathname
              )
            }
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            className="p-2 border border-theme-border text-secondary hover:text-primary transition-colors rounded-sm"
          >
            {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="lg:hidden border-b border-theme-border bg-background px-5 sm:px-8 py-4 flex flex-col divide-y divide-theme-border-light max-h-[80vh] overflow-y-auto"
        >
          {navItems.map((item) => {
            const isActive = location.pathname === item.href;
            return (
              <Link
                key={item.href}
                to={item.href}
                onClick={() => setMenuOpenPath(null)}
                aria-current={isActive ? "page" : undefined}
                className={`py-3 text-sm transition-colors ${
                  isActive ? "text-accent font-medium" : "text-secondary hover:text-primary"
                }`}
              >
                {item.name}
              </Link>
            );
          })}
        </nav>
      )}
    </header>
  );
}
