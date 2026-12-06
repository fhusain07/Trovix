import { Link } from "react-router-dom";
import { products, projectPath, type Project } from "@/data/portfolio";
import { ProgressiveImage } from "@/components/shared/ProgressiveImage";

export function ProductFeature({
  project = products[0],
}: {
  project?: Project;
}) {
  if (!project) return null;
  return (
    <article className="product-feature">
      <div className="product-feature-copy">
        <p className="engagement-label">{project.engagementType}</p>
        <h3>
          <Link to={projectPath(project)}>{project.title}</Link>
        </h3>
        <p>{project.description}</p>
        <ul className="product-highlights">
          {(project.highlights ?? project.features.slice(0, 4)).map(
            (feature) => (
              <li key={feature}>{feature}</li>
            ),
          )}
        </ul>
        <p className="availability-note">
          {project.availabilitySummary ?? project.availability}
        </p>
        <div className="product-actions">
          <Link className="action action-primary" to="/campus">
            Explore product
          </Link>
          <Link
            className="action action-secondary"
            to="/contact?project=school-management-platform"
          >
            Request demo
          </Link>
        </div>
        <Link className="inline-link" to={projectPath(project)}>
          Read the engineering case study
        </Link>
      </div>
      <figure>
        <Link
          to={projectPath(project)}
          aria-label={`View ${project.title} case study`}
        >
          {project.conceptualImage ? (
            <img
              src={project.conceptualImage.src}
              srcSet={project.conceptualImage.srcSet}
              sizes="(max-width: 900px) 100vw, 50vw"
              alt={project.conceptualImage.alt}
              width="1600"
              height="900"
              loading="lazy"
              decoding="async"
            />
          ) : (
            <ProgressiveImage
              src={project.image}
              alt={project.imageAlt ?? project.title}
              width="1440"
              height="960"
              loading="lazy"
            />
          )}
        </Link>
        <figcaption>
          {project.conceptualImage?.caption ?? project.imageCaption}
        </figcaption>
      </figure>
    </article>
  );
}
