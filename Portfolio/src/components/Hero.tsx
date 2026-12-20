import type { PointerEvent } from "react";
import { motion } from "motion/react";
import { ArrowDown, ArrowUpRight, GitBranch, Link2 } from "lucide-react";
import MagneticLink from "./MagneticLink";

const headline = ["Building", "systems that", "work where", "it matters."];

export default function Hero() {
  const trackPointer = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType !== "mouse") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty(
      "--pointer-x",
      `${event.clientX - bounds.left}px`,
    );
    event.currentTarget.style.setProperty(
      "--pointer-y",
      `${event.clientY - bounds.top}px`,
    );
  };

  return (
    <section
      className="hero section-anchor"
      id="home"
      onPointerMove={trackPointer}
    >
      <div className="hero-grid" aria-hidden="true" />
      <div className="hero-spotlight" aria-hidden="true" />
      <div className="container hero-content">
        <motion.p
          className="eyebrow"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
        >
          <span className="status-dot" />
          i2c Inc. <span className="eyebrow-divider">•</span> FAST-NUCES &apos;26
        </motion.p>

        <h1 className="hero-title" aria-label={headline.join(" ")}>
          {headline.map((line, index) => (
            <span className="headline-mask" key={line}>
              <motion.span
                className={index === headline.length - 1 ? "headline-accent" : ""}
                initial={{ y: "110%" }}
                animate={{ y: "0%" }}
                transition={{
                  duration: 0.72,
                  delay: 0.12 + index * 0.11,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.div
          className="hero-support"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.65 }}
        >
          <p className="hero-role">Associate Software Engineer</p>
          <p className="hero-copy">
            I work across enterprise Java and SQL-backed systems, applied AI
            workflows, and mobile products—following each problem from the
            request to the data and validating the result.
          </p>
          <div className="hero-actions">
            <MagneticLink href="#projects">
              Explore selected work <ArrowUpRight size={17} />
            </MagneticLink>
            <MagneticLink href="#contact" variant="secondary">
              Get in touch <ArrowUpRight size={17} />
            </MagneticLink>
          </div>
        </motion.div>

        <div className="hero-bottom">
          <div className="hero-socials" aria-label="Social profiles">
            <a
              href="https://github.com/talhaaaa-amin"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile (opens in a new tab)"
            >
              <GitBranch size={19} />
            </a>
            <a
              href="https://www.linkedin.com/in/talha-amin-318754346/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile (opens in a new tab)"
            >
              <Link2 size={19} />
            </a>
          </div>
          <a className="scroll-cue" href="#about">
            Scroll to explore <ArrowDown size={15} />
          </a>
          <p className="hero-location">Lahore, Pakistan</p>
        </div>
      </div>
    </section>
  );
}
