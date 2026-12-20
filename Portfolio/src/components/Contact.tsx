import { ArrowUpRight, GitBranch, Link2, Mail } from "lucide-react";

export default function Contact() {
  return (
    <section className="section section-anchor contact-section" id="contact">
      <div className="container">
        <div className="contact-panel">
          <div className="contact-glow" aria-hidden="true" />
          <p className="section-kicker">05 / Connect</p>
          <h2>
            Let&apos;s build
            <br />
            <span>something useful.</span>
          </h2>
          <p className="contact-copy">
            Open to thoughtful engineering conversations, collaboration, and
            opportunities to build reliable software.
          </p>
          <div className="contact-actions">
            <a
              className="button button--primary"
              href="https://www.linkedin.com/in/talha-amin-318754346/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Connect on LinkedIn <ArrowUpRight size={16} />
            </a>
            <a
              className="button button--secondary"
              href="https://github.com/talhaaaa-amin"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub profile <GitBranch size={16} />
            </a>
          </div>
          <div className="contact-socials">
            <a
              href="https://github.com/talhaaaa-amin"
              target="_blank"
              rel="noopener noreferrer"
            >
              <GitBranch size={16} /> github.com/talhaaaa-amin
            </a>
            <a
              href="https://www.linkedin.com/in/talha-amin-318754346/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Link2 size={16} /> LinkedIn
            </a>
            <span>
              <Mail size={16} /> Contact via LinkedIn
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
