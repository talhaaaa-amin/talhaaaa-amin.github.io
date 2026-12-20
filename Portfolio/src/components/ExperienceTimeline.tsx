import { useEffect, useRef } from "react";
import { BriefcaseBusiness, MapPin } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function ExperienceTimeline() {
  const timelineRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const context = gsap.context(() => {
      gsap.fromTo(
        ".timeline-rail__fill",
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: ".timeline-layout",
            start: "top 70%",
            end: "bottom 65%",
            scrub: true,
          },
        },
      );
      gsap.from(".timeline-card", {
        x: 24,
        opacity: 0,
        duration: 0.7,
        scrollTrigger: {
          trigger: ".timeline-card",
          start: "top 78%",
          once: true,
        },
      });
    }, timelineRef);
    return () => context.revert();
  }, []);

  return (
    <section
      className="section section-anchor"
      id="experience"
      ref={timelineRef}
    >
      <div className="container">
        <div className="section-heading">
          <p className="section-kicker">03 / Experience</p>
          <h2>
            Growing through
            <br />
            <span>real systems.</span>
          </h2>
        </div>
        <div className="timeline-layout">
          <div className="timeline-rail" aria-hidden="true">
            <span className="timeline-rail__fill" />
          </div>
          <article className="timeline-card">
            <div className="timeline-card__top">
              <span className="timeline-company">
                <BriefcaseBusiness size={17} /> i2c Inc.
              </span>
              <span className="timeline-date">Jun 2026 — Present</span>
            </div>
            <h3>Associate Software Engineer</h3>
            <p className="timeline-location">
              <MapPin size={14} /> Lahore, Pakistan
            </p>
            <p className="timeline-summary">
              Working in enterprise financial-services software, with a focus
              on understanding service behaviour and validating data-backed
              changes.
            </p>
            <ul className="timeline-points">
              <li>
                Trace requests through layered Java services to investigate
                application behaviour.
              </li>
              <li>
                Analyse SQL-backed configuration and application data to check
                debugging findings.
              </li>
              <li>
                Review query behaviour and ETL performance while checking that
                results remain correct.
              </li>
            </ul>
            <div className="timeline-tags">
              <span>Java</span>
              <span>SQL</span>
              <span>Spring / Maven</span>
              <span>Enterprise systems</span>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
