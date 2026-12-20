import { useEffect, useRef } from "react";
import { ArrowUpRight, ExternalLink, GitBranch, X } from "lucide-react";
import type { Project } from "../data/projects";

type ProjectModalProps = {
  project: Project | null;
  onClose: () => void;
};

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (project && !dialog.open) dialog.showModal();
    if (!project && dialog.open) dialog.close();
  }, [project]);

  const launchUrl = project?.vercelUrl ?? project?.demoUrl;

  return (
    <dialog
      ref={dialogRef}
      className="project-dialog"
      aria-labelledby="project-dialog-title"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === dialogRef.current) dialogRef.current?.close();
      }}
    >
      {project && (
        <div className="project-dialog__panel">
          <button
            className="dialog-close"
            type="button"
            aria-label="Close project details"
            onClick={() => dialogRef.current?.close()}
          >
            <X size={19} />
          </button>
          <p className="section-kicker">Project / Case study</p>
          <p className="project-category">{project.category}</p>
          <h2 id="project-dialog-title">{project.title}</h2>
          <p className="dialog-description">{project.description}</p>
          <div className="dialog-highlights">
            <h3>Highlights</h3>
            <ul>
              {project.highlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>
          </div>
          <div className="project-tech dialog-tech">
            {project.stack.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
          {project.note && <p className="dialog-note">{project.note}</p>}
          <div className="dialog-actions">
            {launchUrl ? (
              <a
                className="button button--primary"
                href={launchUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {project.vercelUrl ? "Open Vercel App" : "Open Live Demo"}
                <ArrowUpRight size={16} />
              </a>
            ) : (
              <span className="project-demo-unavailable">
                Live demo not published
              </span>
            )}
            {project.repoUrl && (
              <a
                className="button button--secondary"
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Source repository <GitBranch size={16} />
              </a>
            )}
            <button
              className="dialog-text-button"
              type="button"
              onClick={() => dialogRef.current?.close()}
            >
              Close details <ExternalLink size={13} />
            </button>
          </div>
        </div>
      )}
    </dialog>
  );
}
