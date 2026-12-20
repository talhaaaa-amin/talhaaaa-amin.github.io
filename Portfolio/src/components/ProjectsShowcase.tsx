import { ArrowDownRight, ArrowUpRight, ExternalLink } from "lucide-react";
import { motion } from "motion/react";
import type { Project } from "../data/projects";

type ProjectsShowcaseProps = {
  projects: Project[];
  onInspect: (project: Project) => void;
};

function ProductPreview({ variant }: { variant: Project["previewVariant"] }) {
  return (
    <div className={`product-preview product-preview--${variant}`} aria-hidden="true">
      <div className="preview-window">
        <div className="preview-window__bar">
          <span />
          <span />
          <span />
          <div className="preview-window__address">workspace / overview</div>
          <span className="preview-window__avatar">TA</span>
        </div>
        <div className="preview-window__body">
          <div className="preview-sidebar">
            <span className="preview-sidebar__brand" />
            <i />
            <i />
            <i />
            <i />
          </div>
          <div className="preview-content">
            <div className="preview-content__header">
              <span className="preview-content__eyebrow">
                {variant === "legal"
                  ? "CASE WORKSPACE"
                  : variant === "fitmate"
                    ? "TODAY'S TRAINING"
                    : "HIVE TELEMETRY"}
              </span>
              <span className="preview-content__status">
                <b /> LIVE
              </span>
            </div>
            {variant === "legal" && (
              <>
                <div className="preview-title-line" />
                <div className="preview-query">
                  <span className="preview-query__icon">⌕</span>
                  <span>Ask about your case documents...</span>
                </div>
                <div className="preview-evidence">
                  <span className="preview-evidence__label">MATCHED SOURCE</span>
                  <div className="preview-evidence__line preview-evidence__line--wide" />
                  <div className="preview-evidence__line" />
                  <div className="preview-evidence__citation">PDF · PAGE 03</div>
                </div>
              </>
            )}
            {variant === "fitmate" && (
              <>
                <div className="preview-coach">
                  <div className="preview-coach__figure">
                    <i className="pose-joint pose-joint--head" />
                    <i className="pose-joint pose-joint--shoulder" />
                    <i className="pose-joint pose-joint--hip" />
                    <i className="pose-joint pose-joint--knee" />
                    <i className="pose-joint pose-joint--ankle" />
                    <i className="pose-limb pose-limb--torso" />
                    <i className="pose-limb pose-limb--leg" />
                  </div>
                  <div className="preview-coach__metric">
                    <span>FORM SCORE</span>
                    <strong>92<span>%</span></strong>
                    <small>Great alignment</small>
                  </div>
                </div>
                <div className="preview-rep">
                  <span>REPS</span>
                  <strong>08 <small>/ 12</small></strong>
                  <div><i /></div>
                </div>
              </>
            )}
            {variant === "beetwin" && (
              <>
                <div className="preview-hive">
                  <div className="hive-stack">
                    <i />
                    <i />
                    <i />
                    <i />
                  </div>
                  <div className="preview-hive__metric">
                    <span>COLONY STATUS</span>
                    <strong>Stable</strong>
                    <small>Telemetry preview</small>
                  </div>
                </div>
                <div className="preview-sensor-row">
                  <span>Temperature <b>34.2°</b></span>
                  <span>Humidity <b>62%</b></span>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ProjectsShowcase({
  projects,
  onInspect,
}: ProjectsShowcaseProps) {
  return (
    <section
      className="section section-anchor section-muted projects-section"
      id="projects"
    >
      <div className="container">
        <div className="section-heading section-heading--row">
          <div>
            <p className="section-kicker">04 / Selected work</p>
            <h2>
              Built to solve
              <br />
              <span>something real.</span>
            </h2>
          </div>
          <p className="section-aside">
            A selection of applied AI, computer vision, and systems work.
            Verified demos open directly; every project includes case-study
            details.
          </p>
        </div>
        <div className="projects-grid">
          {projects.map((project, index) => {
            const launchUrl = project.vercelUrl ?? project.demoUrl;
            return (
              <motion.article
                className={`project-card project-card--${project.previewVariant}`}
                key={project.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{ duration: 0.55, delay: index * 0.08 }}
                onPointerMove={(event) => {
                  if (event.pointerType !== "mouse") return;
                  const bounds = event.currentTarget.getBoundingClientRect();
                  event.currentTarget.style.setProperty(
                    "--card-pointer-x",
                    `${event.clientX - bounds.left}px`,
                  );
                  event.currentTarget.style.setProperty(
                    "--card-pointer-y",
                    `${event.clientY - bounds.top}px`,
                  );
                }}
              >
                {launchUrl ? (
                  <a
                    className="project-card__hit-area"
                    href={launchUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${project.title} live demo in a new tab`}
                  />
                ) : (
                  <button
                    className="project-card__hit-area"
                    type="button"
                    onClick={() => onInspect(project)}
                    aria-label={`Inspect ${project.title} case study`}
                  />
                )}
                <div className="project-card__content">
                  <div className="project-card__preview">
                    <ProductPreview variant={project.previewVariant} />
                    <span className="project-status">
                      <span className="project-status__dot" />
                      {project.status}
                    </span>
                    <span className="project-index">0{index + 1}</span>
                  </div>
                  <div className="project-card__body">
                    <div className="project-card__heading">
                      <div>
                        <p className="project-category">{project.category}</p>
                        <h3>{project.title}</h3>
                      </div>
                      <span className="project-arrow" aria-hidden="true">
                        {launchUrl ? (
                          <ArrowUpRight size={18} />
                        ) : (
                          <ArrowDownRight size={18} />
                        )}
                      </span>
                    </div>
                    <p className="project-description">{project.description}</p>
                    <div className="project-tech">
                      {project.stack.map((item) => (
                        <span key={item}>{item}</span>
                      ))}
                    </div>
                    <div className="project-actions">
                      {launchUrl ? (
                        <a
                          className="project-live-link"
                          href={launchUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(event) => event.stopPropagation()}
                        >
                          {project.vercelUrl ? "Open Vercel App" : "Open Live Demo"}
                          <ExternalLink size={14} />
                        </a>
                      ) : (
                        <span className="project-demo-unavailable">
                          Live demo not published
                        </span>
                      )}
                      <button
                        className="project-inspect"
                        type="button"
                        onClick={() => onInspect(project)}
                      >
                        Inspect case study
                      </button>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
        <p className="projects-footnote">
          Demo availability reflects the currently verified public deployments.
          Prototype visuals are illustrative, not product screenshots.
        </p>
      </div>
    </section>
  );
}
