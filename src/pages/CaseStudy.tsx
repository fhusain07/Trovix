import { Link, useParams } from "react-router-dom";
import { projects, type Project } from "@/data/portfolio";
import { services } from "@/data/site";
import { Breadcrumbs } from "@/components/shared/PageElements";
import { ProjectConsultation } from "@/components/portfolio/ProjectConsultation";
import { ProgressiveImage } from "@/components/shared/ProgressiveImage";
import NotFound from "@/NotFound";
import { retiredProjectSlugs } from "@/data/routePolicy";
import { RetiredCaseStudy } from "@/components/portfolio/RetiredCaseStudy";

export default function CaseStudy({
  reviewProject,
}: {
  reviewProject?: Project;
}) {
  const { slug } = useParams();
  const project = reviewProject ?? projects.find((item) => item.slug === slug);
  if (!reviewProject && slug && retiredProjectSlugs.includes(slug))
    return <RetiredCaseStudy />;
  if (!project) return <NotFound />;
  const related = services.filter((service) =>
    project.relatedServices?.includes(service.slug),
  );
  const sections = [
    "overview",
    "requirements",
    "solution",
    "features",
    "architecture",
    "technology",
  ];
  return (
    <article className="engineering-library">
      <header className="container library-intro case-study-intro">
        <Breadcrumbs
          items={[
            { label: "Case Studies", to: "/case-studies" },
            { label: project.title },
          ]}
        />
        <p className="engagement-label">
          {project.engagementType ?? project.type} · {project.category}
        </p>
        <h1>{project.title}</h1>
        <p>{project.description}</p>
        <p className="engagement-context">
          {project.deliveryNote ??
            (project.section === "product"
              ? "An independent SaaS product under Trovix LLP."
              : "Selected engineering experience, with engagement context identified separately.")}
        </p>
        <div className="product-actions">
          {project.section === "product" && (
            <Link className="action action-primary" to="/campus">
              Explore product
            </Link>
          )}
          <Link
            className="action action-secondary"
            to={`/contact?project=${encodeURIComponent(project.slug)}`}
          >
            {project.section === "product"
              ? "Request a school ERP demonstration"
              : "Discuss a Similar Project"}
          </Link>
        </div>
      </header>
      {project.image && (
        <figure className="container case-image">
          <ProgressiveImage
            src={project.image}
            width="1440"
            height="960"
            alt={
              project.imageAlt ??
              `${project.title} ${project.imageKind === "screenshot" ? "screenshot" : "illustration"}`
            }
          />
          <figcaption>
            {project.imageCaption ??
              "Architecture illustration; not a product screenshot."}
          </figcaption>
        </figure>
      )}
      <div className="container library-case-body">
        <aside>
          <nav aria-label="Case study sections">
            <h2>In this case study</h2>
            <ul>
              {sections.map((id) => (
                <li key={id}>
                  <a href={`#${id}`}>
                    {
                      {
                        overview: "Project overview",
                        requirements: "The challenge",
                        solution: "The solution",
                        features: "Implemented capabilities",
                        architecture: "Engineering approach",
                        technology: "Technology stack",
                      }[id]
                    }
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </aside>
        <div className="library-narrative">
          <section id="overview">
            <h2>Project Overview</h2>
            {project.businessContext && (
              <>
                <h3>Industry and business context</h3>
                <p>{project.businessContext}</p>
              </>
            )}
            <p>{project.overview ?? project.description}</p>
            {project.availability && <p>{project.availability}</p>}
          </section>
          <section id="requirements">
            <h2>The Challenge</h2>
            <p>{project.challenge}</p>
          </section>
          <section id="solution">
            <h2>The Solution</h2>
            <p>{project.solution}</p>
            {project.branding && (
              <>
                <h3>White-label configuration</h3>
                <p>{project.branding}</p>
                <Link
                  className="inline-link"
                  to={`/contact?project=${encodeURIComponent(project.slug)}`}
                >
                  Discuss white-label requirements
                </Link>
              </>
            )}
          </section>
          <section id="features">
            <h2>Implemented Capabilities</h2>
            <ul>
              {project.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </section>
          {project.ai && (
            <section>
              <h2>AI-powered school assistant</h2>
              <p>{project.ai}</p>
            </section>
          )}
          <section id="architecture">
            <h2>Engineering Approach</h2>
            <p>{project.architecture}</p>
            {project.diagram && (
              <figure className="logical-architecture">
                <h3>{project.diagram.title}</h3>
                {project.diagram.src && (
                  <a
                    href={project.diagram.src}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <img
                      className="architecture-svg"
                      src={project.diagram.src}
                      alt={project.diagram.alt ?? project.diagram.title}
                      width="880"
                      height="580"
                      loading="lazy"
                    />
                    <span className="inline-link">
                      Open full-size architecture illustration
                    </span>
                  </a>
                )}
                <ol>
                  {project.diagram.layers.map((layer) => (
                    <li key={layer.title}>
                      <strong>{layer.title}</strong>
                      <span>{layer.detail}</span>
                    </li>
                  ))}
                </ol>
                <figcaption>{project.diagram.caption}</figcaption>
              </figure>
            )}
            {!!project.engineeringCapabilities?.length && (
              <>
                <h3>Engineering considerations</h3>
                <ul>
                  {project.engineeringCapabilities.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </>
            )}
          </section>
          {!!project.integrations?.length && (
            <section>
              <h2>Third-party integrations</h2>
              <ul>
                {project.integrations.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p>
                Provider enablement and supported workflows are confirmed for
                the agreed rollout.
              </p>
            </section>
          )}
          {!!project.reliability?.length && (
            <section>
              <h2>Security and reliability</h2>
              <ul>
                {project.reliability.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
          )}
          <section id="technology">
            <h2>Technology Stack</h2>
            <div className="tags">
              {project.stack.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>
          </section>
          {project.validation && (
            <section>
              <h2>Engineering validation</h2>
              <p>{project.validation}</p>
            </section>
          )}
          {!!project.implementedOutcomes?.length && (
            <section>
              <h2>Implemented outcomes</h2>
              <ul>
                {project.implementedOutcomes.map((outcome) => (
                  <li key={outcome}>{outcome}</li>
                ))}
              </ul>
              <p>
                These describe software capabilities, rather than measured
                business improvements.
              </p>
            </section>
          )}
          {project.liveUrl && (
            <p>
              <a
                className="inline-link"
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Official product website
              </a>
            </p>
          )}
          {!!related.length && (
            <section>
              <h2>Related Trovix services</h2>
              <ul>
                {related.map((service) => (
                  <li key={service.slug}>
                    <Link
                      className="inline-link"
                      to={`/services/${service.slug}`}
                    >
                      {service.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </div>
      <ProjectConsultation slug={project.slug} />
    </article>
  );
}
