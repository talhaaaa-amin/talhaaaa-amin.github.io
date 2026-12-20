import { lazy, Suspense, useState } from "react";
import { MotionConfig, motion, useScroll, useSpring } from "motion/react";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import { projects, type Project } from "./data/projects";
import useSmoothScroll from "./hooks/useSmoothScroll";

const About = lazy(() => import("./components/About"));
const Contact = lazy(() => import("./components/Contact"));
const ExperienceTimeline = lazy(
  () => import("./components/ExperienceTimeline"),
);
const ProjectModal = lazy(() => import("./components/ProjectModal"));
const ProjectsShowcase = lazy(
  () => import("./components/ProjectsShowcase"),
);
const SkillsBento = lazy(() => import("./components/SkillsBento"));

function PortfolioContent() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  useSmoothScroll();

  return (
    <>
      <motion.div
        className="scroll-progress"
        style={{ scaleX: progress }}
        aria-hidden="true"
      />
      <Navbar />
      <main>
        <Hero />
        <Suspense fallback={null}>
          <About />
          <SkillsBento />
          <ExperienceTimeline />
          <ProjectsShowcase
            projects={projects}
            onInspect={setSelectedProject}
          />
          <Contact />
        </Suspense>
      </main>
      <footer className="site-footer">
        <div className="container footer-inner">
          <a className="footer-mark" href="#home" aria-label="Back to top">
            TA<span>.</span>
          </a>
          <p>Designed and built with care · {new Date().getFullYear()}</p>
          <a className="footer-top" href="#home">
            Back to top ↑
          </a>
        </div>
      </footer>
      {selectedProject && (
        <Suspense fallback={null}>
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        </Suspense>
      )}
    </>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <PortfolioContent />
    </MotionConfig>
  );
}
