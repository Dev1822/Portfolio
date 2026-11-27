import React, { Suspense, lazy } from 'react';
import { Routes, Route } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Footer from './components/Footer';

const About = lazy(() => import('./components/About'));
const Education = lazy(() => import('./components/Education'));
const Skills = lazy(() => import('./components/Skills'));
const Projects = lazy(() => import('./components/Projects'));
const Hackathons = lazy(() => import('./components/Hackathons'));
const Certifications = lazy(() => import('./components/Certifications'));
const OpenSource = lazy(() => import('./components/OpenSource'));
const LeetCodeSection = lazy(() => import('./components/LeetCode'));
const Contact = lazy(() => import('./components/Contact'));

const PageLoader = () => (
  <div className="flex justify-center items-center py-24 w-full min-h-[40vh]" role="status" aria-label="Loading section">
    <span className="font-mono text-xs uppercase tracking-widest text-secondary">Loading…</span>
  </div>
);

function App() {
  return (
    <div className="min-h-screen bg-background text-primary flex flex-col">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <Navbar />

      <main id="main-content" className="flex-1 w-full">
        <Routes>
          <Route path="/" element={
            <>
              <Helmet>
                <title>Dev Patel — Full-Stack Developer &amp; Data Analyst</title>
                <meta name="description" content="Portfolio of Dev Patel, a Computer Engineering student building full-stack web applications, machine learning tools, and data analyses." />
                <meta name="keywords" content="Dev Patel, Portfolio, Developer, Data Analyst, Machine Learning, React Developer, Full Stack Developer" />
                <meta name="author" content="Dev Patel" />
                <link rel="canonical" href="https://dev-d-patel-portfolio.vercel.app/" />
                <meta property="og:type" content="website" />
                <meta property="og:title" content="Dev Patel — Full-Stack Developer &amp; Data Analyst" />
                <meta property="og:description" content="Full-stack web applications, machine learning tools, data analyses, and open-source work by Dev Patel." />
                <meta property="og:url" content="https://dev-d-patel-portfolio.vercel.app/" />
                <meta property="og:image" content="https://dev-d-patel-portfolio.vercel.app/logo.webp" />
                <meta property="twitter:card" content="summary_large_image" />
                <meta property="twitter:title" content="Dev Patel — Full-Stack Developer &amp; Data Analyst" />
                <meta property="twitter:description" content="Full-stack web applications, machine learning tools, data analyses, and open-source work by Dev Patel." />
                <meta property="twitter:image" content="https://dev-d-patel-portfolio.vercel.app/logo.webp" />
              </Helmet>
              <Hero />
              <Suspense fallback={<PageLoader />}>
                <Projects />
                <About />
                <Skills />
                <Hackathons />
                <OpenSource />
                <Education />
                <Certifications />
                <LeetCodeSection />
                <Contact />
              </Suspense>
            </>
          } />
          <Route path="/open-source-contributions" element={
            <>
              <Helmet>
                <title>Open Source Contributions | Dev Patel</title>
                <meta name="description" content="Open-source work by Dev Patel in ECSoC '26, ElUSoC '26, and GSSoC '26." />
                <link rel="canonical" href="https://dev-d-patel-portfolio.vercel.app/open-source-contributions" />
                <meta property="og:title" content="Open Source Contributions | Dev Patel" />
                <meta property="og:description" content="Open-source work by Dev Patel in ECSoC '26, ElUSoC '26, and GSSoC '26." />
                <meta property="og:url" content="https://dev-d-patel-portfolio.vercel.app/open-source-contributions" />
              </Helmet>
              <Suspense fallback={<PageLoader />}><OpenSource isPage={true} /></Suspense>
            </>
          } />
          <Route path="/about-dev-patel" element={
            <>
              <Helmet>
                <title>About | Dev Patel</title>
                <meta name="description" content="About Dev Patel, Computer Engineering student building full-stack web applications and data/ML tools." />
                <link rel="canonical" href="https://dev-d-patel-portfolio.vercel.app/about-dev-patel" />
                <meta property="og:title" content="About | Dev Patel" />
                <meta property="og:description" content="About Dev Patel, Computer Engineering student building full-stack web applications and data/ML tools." />
                <meta property="og:url" content="https://dev-d-patel-portfolio.vercel.app/about-dev-patel" />
              </Helmet>
              <Suspense fallback={<PageLoader />}><About isPage={true} /></Suspense>
            </>
          } />
          <Route path="/academic-education" element={
            <>
              <Helmet>
                <title>Education | Dev Patel</title>
                <meta name="description" content="Academic background of Dev Patel." />
                <link rel="canonical" href="https://dev-d-patel-portfolio.vercel.app/academic-education" />
                <meta property="og:title" content="Education | Dev Patel" />
                <meta property="og:description" content="Academic background of Dev Patel." />
                <meta property="og:url" content="https://dev-d-patel-portfolio.vercel.app/academic-education" />
              </Helmet>
              <Suspense fallback={<PageLoader />}><Education isPage={true} /></Suspense>
            </>
          } />
          <Route path="/developer-skills" element={
            <>
              <Helmet>
                <title>Skills | Dev Patel</title>
                <meta name="description" content="Technical skills and tools used by Dev Patel across web development, data analysis, and machine learning." />
                <link rel="canonical" href="https://dev-d-patel-portfolio.vercel.app/developer-skills" />
                <meta property="og:title" content="Skills | Dev Patel" />
                <meta property="og:description" content="Technical skills and tools used by Dev Patel across web development, data analysis, and machine learning." />
                <meta property="og:url" content="https://dev-d-patel-portfolio.vercel.app/developer-skills" />
              </Helmet>
              <Suspense fallback={<PageLoader />}><Skills isPage={true} /></Suspense>
            </>
          } />
          <Route path="/software-projects" element={
            <>
              <Helmet>
                <title>Projects | Dev Patel</title>
                <meta name="description" content="Software, machine learning, and data analysis projects built by Dev Patel." />
                <link rel="canonical" href="https://dev-d-patel-portfolio.vercel.app/software-projects" />
                <meta property="og:title" content="Projects | Dev Patel" />
                <meta property="og:description" content="Software, machine learning, and data analysis projects built by Dev Patel." />
                <meta property="og:url" content="https://dev-d-patel-portfolio.vercel.app/software-projects" />
              </Helmet>
              <Suspense fallback={<PageLoader />}><Projects isPage={true} /></Suspense>
            </>
          } />
          <Route path="/hackathon-experience" element={
            <>
              <Helmet>
                <title>Hackathons | Dev Patel</title>
                <meta name="description" content="Hackathons attended and products built by Dev Patel." />
                <link rel="canonical" href="https://dev-d-patel-portfolio.vercel.app/hackathon-experience" />
                <meta property="og:title" content="Hackathons | Dev Patel" />
                <meta property="og:description" content="Hackathons attended and products built by Dev Patel." />
                <meta property="og:url" content="https://dev-d-patel-portfolio.vercel.app/hackathon-experience" />
              </Helmet>
              <Suspense fallback={<PageLoader />}><Hackathons isPage={true} /></Suspense>
            </>
          } />
          <Route path="/tech-certifications" element={
            <>
              <Helmet>
                <title>Certifications | Dev Patel</title>
                <meta name="description" content="Technical certifications earned by Dev Patel." />
                <link rel="canonical" href="https://dev-d-patel-portfolio.vercel.app/tech-certifications" />
                <meta property="og:title" content="Certifications | Dev Patel" />
                <meta property="og:description" content="Technical certifications earned by Dev Patel." />
                <meta property="og:url" content="https://dev-d-patel-portfolio.vercel.app/tech-certifications" />
              </Helmet>
              <Suspense fallback={<PageLoader />}><Certifications isPage={true} /></Suspense>
            </>
          } />
          <Route path="/leetcode-profile" element={
            <>
              <Helmet>
                <title>LeetCode | Dev Patel</title>
                <meta name="description" content="LeetCode problem-solving activity for Dev Patel." />
                <link rel="canonical" href="https://dev-d-patel-portfolio.vercel.app/leetcode-profile" />
                <meta property="og:title" content="LeetCode | Dev Patel" />
                <meta property="og:description" content="LeetCode problem-solving activity for Dev Patel." />
                <meta property="og:url" content="https://dev-d-patel-portfolio.vercel.app/leetcode-profile" />
              </Helmet>
              <Suspense fallback={<PageLoader />}><LeetCodeSection isPage={true} /></Suspense>
            </>
          } />
          <Route path="/contact-dev-patel" element={
            <>
              <Helmet>
                <title>Contact | Dev Patel</title>
                <meta name="description" content="Get in touch with Dev Patel." />
                <link rel="canonical" href="https://dev-d-patel-portfolio.vercel.app/contact-dev-patel" />
                <meta property="og:title" content="Contact | Dev Patel" />
                <meta property="og:description" content="Get in touch with Dev Patel." />
                <meta property="og:url" content="https://dev-d-patel-portfolio.vercel.app/contact-dev-patel" />
              </Helmet>
              <Suspense fallback={<PageLoader />}><Contact isPage={true} /></Suspense>
            </>
          } />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default App;
