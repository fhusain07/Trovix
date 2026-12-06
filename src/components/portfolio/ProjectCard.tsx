import { Link } from "react-router-dom";
import { Layers3 } from "lucide-react";
import type { Project } from "@/data/portfolio";
import { ProgressiveImage } from "@/components/shared/ProgressiveImage";
export function ProjectCard({
  project,
  basePath = "/case-studies",
}: {
  project: Project;
  basePath?: string;
}) {
  return (
    <article className={`project-card project-${project.accent}`}>
      <Link className="project-image-link" to={`${basePath}/${project.slug}`}>
        {project.conceptualImage ? (
          <img
            src={project.conceptualImage.src}
            srcSet={project.conceptualImage.srcSet}
            sizes="(max-width: 700px) 100vw, 50vw"
            width="1600"
            height="900"
            loading="lazy"
            decoding="async"
            alt={project.conceptualImage.alt}
          />
        ) : project.image ? (
          <ProgressiveImage
            src={project.image}
            alt={
              project.type === "Demo"
                ? `Illustrative ${project.category.toLowerCase()} dashboard with fictional sample data`
                : `${project.title} - ${project.imageKind === "screenshot" ? "application screenshot" : "project illustration"}`
            }
            width="960"
            height="640"
            loading="lazy"
          />
        ) : (
          <span className="project-typographic-cover">
            <Layers3 size={30} aria-hidden="true" />
            <strong>{project.title}</strong>
            <span>{project.coverSubtitle ?? project.category}</span>
            <small>Engineering study</small>
          </span>
        )}
        {project.conceptualImage && (
          <span className="conceptual-image-label">
            Conceptual illustration
          </span>
        )}
      </Link>
      <div className="project-meta">
        <span>
          {project.category}
          {project.image && project.imageKind !== "screenshot"
            ? " · Illustration"
            : ""}
        </span>
        <span className="demo-badge">
          {project.publication === "draft" ? "DRAFT · " : ""}
          {project.engagementType ??
            (project.type === "Demo" ? "DESIGN STUDY" : project.type)}
        </span>
      </div>
      <h3>
        <Link to={`${basePath}/${project.slug}`}>{project.title}</Link>
      </h3>
      <p>{project.cardSummary ?? project.description}</p>
      <ul className="project-card-capabilities">
        {(project.cardCapabilities ?? project.features.slice(0, 3)).map(
          (feature) => (
            <li key={feature}>{feature}</li>
          ),
        )}
      </ul>
      <Link
        className="inline-link case-study-link"
        to={`${basePath}/${project.slug}`}
      >
        Read Case Study
      </Link>
    </article>
  );
}
