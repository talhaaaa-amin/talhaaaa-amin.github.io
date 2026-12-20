import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const filters = ["All", "Backend & SQL", "AI/ML", "Mobile & Tooling"] as const;
type SkillFilter = (typeof filters)[number];

const skillGroups = [
  {
    title: "Backend & SQL",
    category: "Backend & SQL",
    intro: "Reliable services and data flows",
    skills: ["Java", "Spring Boot", "SQL", "Informix", "Maven", "REST APIs"],
    featured: "Enterprise systems",
    tone: "cyan",
  },
  {
    title: "AI / ML",
    category: "AI/ML",
    intro: "Useful intelligence, grounded in evidence",
    skills: ["Python", "RAG", "Qdrant", "Ollama", "OpenCV", "MediaPipe"],
    featured: "Applied AI",
    tone: "violet",
  },
  {
    title: "Mobile & Tooling",
    category: "Mobile & Tooling",
    intro: "From product interface to device",
    skills: ["Flutter", "SwiftUI", "UIKit", "TypeScript", "React", "Git"],
    featured: "Product engineering",
    tone: "green",
  },
];

export default function SkillsBento() {
  const [filter, setFilter] = useState<SkillFilter>("All");
  const sectionRef = useRef<HTMLElement>(null);
  const visibleGroups = useMemo(
    () =>
      skillGroups.filter(
        (group) => filter === "All" || group.category === filter,
      ),
    [filter],
  );

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const context = gsap.context(() => {
      gsap.from(".skill-tile", {
        y: 28,
        opacity: 0,
        duration: 0.65,
        stagger: 0.12,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 74%",
          once: true,
        },
      });
    }, sectionRef);
    return () => context.revert();
  }, []);

  return (
    <section
      className="section section-anchor section-muted"
      id="skills"
      ref={sectionRef}
    >
      <div className="container">
        <div className="section-heading section-heading--row">
          <div>
            <p className="section-kicker">02 / Toolkit</p>
            <h2>
              Tools for the
              <br />
              <span>whole system.</span>
            </h2>
          </div>
          <p className="section-aside">
            A practical toolkit spanning backend foundations, applied AI, and
            product interfaces.
          </p>
        </div>
        <div className="skill-filters" role="group" aria-label="Filter skills">
          {filters.map((item) => (
            <button
              className={`filter-chip${filter === item ? " is-selected" : ""}`}
              key={item}
              type="button"
              aria-pressed={filter === item}
              onClick={() => setFilter(item)}
            >
              {item}
            </button>
          ))}
        </div>
        <motion.div layout className="skills-grid">
          <AnimatePresence mode="popLayout">
            {visibleGroups.map((group, index) => (
              <motion.article
                className={`skill-tile skill-tile--${group.tone}`}
                key={group.title}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.28, delay: index * 0.04 }}
              >
                <div className="skill-tile__top">
                  <span className="skill-index">0{index + 1}</span>
                  <span className="skill-tile__signal" aria-hidden="true" />
                </div>
                <p className="skill-tile__feature">{group.featured}</p>
                <h3>{group.title}</h3>
                <p className="skill-tile__intro">{group.intro}</p>
                <div className="skill-list">
                  {group.skills.map((skill) => (
                    <span className="skill-pill" key={skill}>
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
