import { motion } from "motion/react";
import { BriefcaseBusiness, GraduationCap, MapPin } from "lucide-react";
import portrait from "../../profile.jpg";

export default function About() {
  return (
    <section className="section section-anchor" id="about">
      <div className="container">
        <div className="section-heading">
          <p className="section-kicker">01 / About</p>
          <h2>
            Curious about how
            <br />
            <span>systems really work.</span>
          </h2>
        </div>
        <div className="about-grid">
          <motion.div
            className="portrait-frame"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65 }}
          >
            <img src={portrait} alt="Muhammad Talha Amin" />
            <div className="portrait-vignette" />
            <div className="portrait-caption">
              <span className="portrait-caption__dot" />
              <span>Engineer · Lahore, PK</span>
            </div>
          </motion.div>
          <div className="about-copy">
            <p className="about-lead">
              I&apos;m Muhammad Talha Amin, an Associate Software Engineer at
              i2c and a Computer Science graduate from FAST-NUCES, Lahore.
            </p>
            <p>
              My day-to-day engineering is grounded in enterprise Java
              services, layered application flows, and SQL-backed systems.
              Alongside that work, I build applied AI, computer-vision, and
              mobile projects.
            </p>
            <p>
              I like to trace a problem across the UI, service, and data
              layers—then test the change against evidence instead of
              assumptions.
            </p>
            <div className="about-facts">
              <div className="fact-card">
                <span className="fact-icon">
                  <BriefcaseBusiness size={17} />
                </span>
                <div>
                  <span className="fact-label">Currently</span>
                  <strong>Associate Software Engineer · i2c</strong>
                </div>
              </div>
              <div className="fact-card">
                <span className="fact-icon fact-icon--violet">
                  <GraduationCap size={18} />
                </span>
                <div>
                  <span className="fact-label">Education</span>
                  <strong>BS Computer Science · FAST-NUCES</strong>
                </div>
              </div>
              <div className="fact-card">
                <span className="fact-icon fact-icon--green">
                  <MapPin size={17} />
                </span>
                <div>
                  <span className="fact-label">Based in</span>
                  <strong>Lahore, Pakistan</strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
