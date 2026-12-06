import { Link } from "react-router-dom";
import { useState } from "react";
import {
  products,
  engineeringExperience,
  additionalWork,
  primaryCaseStudies,
} from "@/data/portfolio";
import { ProjectCard } from "@/components/portfolio/ProjectCard";
import { ProjectConsultation } from "@/components/portfolio/ProjectConsultation";
import { Breadcrumbs } from "@/components/shared/PageElements";
import { experienceNotice } from "@/data/portfolio";

export default function Projects() {
  const [category, setCategory] = useState("All");
  const [technology, setTechnology] = useState("All");
  const matches = (project: (typeof primaryCaseStudies)[number]) =>
    (category === "All" || project.category === category) &&
    (technology === "All" || project.stack.includes(technology));
  const filteredProducts = products.filter(matches);
  const filteredExperience = engineeringExperience.filter(matches);
  const resultCount = primaryCaseStudies.filter(matches).length;
  return (
    <div className="engineering-library">
      <header className="container library-intro">
        <Breadcrumbs items={[{ label: "Case Studies" }]} />
        <h1>Case Studies</h1>
        <p>
          Explore practical engineering experience across SaaS platforms,
          enterprise applications, AI-powered communication systems and business
          automation.
        </p>
        <p className="experience-notice">{experienceNotice}</p>
      </header>
      <div className="container library-filters">
        <div className="portfolio-filters">
          <div role="group" aria-label="Filter projects by category">
            {[
              "All",
              ...new Set(primaryCaseStudies.map((project) => project.category)),
            ].map((item) => (
              <button
                type="button"
                className={
                  category === item ? "filter-chip active" : "filter-chip"
                }
                aria-pressed={category === item}
                onClick={() => setCategory(item)}
                key={item}
              >
                {item === "All" ? "All projects" : item}
              </button>
            ))}
          </div>
          <div className="technology-filter">
            <label htmlFor="portfolio-technology">Technology</label>
            <select
              id="portfolio-technology"
              value={technology}
              onChange={(event) => setTechnology(event.target.value)}
            >
              {[
                "All",
                ...new Set(
                  primaryCaseStudies.flatMap((project) => project.stack),
                ),
              ].map((item) => (
                <option key={item} value={item}>
                  {item === "All" ? "All technologies" : item}
                </option>
              ))}
            </select>
          </div>
        </div>
        <p role="status" className="result-count">
          {resultCount} {resultCount === 1 ? "project" : "projects"} to explore
        </p>
        {!resultCount && (
          <div className="ai-capability-note">
            <h2>No projects match these filters.</h2>
            <p>Try another category or technology.</p>
            <button
              type="button"
              className="action action-secondary"
              onClick={() => {
                setCategory("All");
                setTechnology("All");
              }}
            >
              Clear filters
            </button>
          </div>
        )}
      </div>
      {!!filteredProducts.length && (
        <section
          className="container library-section"
          aria-labelledby="our-products"
        >
          <div className="library-heading">
            <h2 id="our-products">Product engineering</h2>
            <p>
              The engineering behind our own software. Visit{" "}
              <Link className="inline-link" to="/products">
                Products
              </Link>{" "}
              to explore the offering and request a demonstration.
            </p>
          </div>
          <div className="featured-case-studies">
            {filteredProducts.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </section>
      )}
      {!!filteredExperience.length && (
        <section
          className="container library-section"
          aria-labelledby="engineering-experience"
        >
          <div className="library-heading">
            <h2 id="engineering-experience">Selected Engineering Experience</h2>
            <p>
              Previous professional and independent engagements of Trovix’s
              engineering leadership. Engagement context is identified in each
              study.
            </p>
          </div>
          <div className="projects-grid">
            {filteredExperience.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </section>
      )}
      {!!additionalWork.length && (
        <section
          className="container library-section"
          aria-labelledby="additional-work"
        >
          <details className="additional-work-disclosure">
            <summary id="additional-work">
              Additional Engineering Work ({additionalWork.length} studies)
            </summary>
            <p>
              Selected backend studies from previous team engineering work.
              These are separate from Trovix-owned products and direct company
              engagements, and are outside the primary showcase filters.
            </p>
            <div className="projects-grid additional-work-grid">
              {additionalWork.map((project) => (
                <ProjectCard key={project.slug} project={project} />
              ))}
            </div>
          </details>
        </section>
      )}
      <section
        className="container library-section related-capabilities"
        aria-labelledby="engineering-capabilities"
      >
        <h2 id="engineering-capabilities">Explore related services</h2>
        <p>
          Discuss custom software, SaaS product engineering, enterprise
          applications, AI integration and backend architecture for your
          business requirements.
        </p>
        <div className="product-actions">
          <Link className="inline-link" to="/services">
            Software engineering services
          </Link>
          <Link className="inline-link" to="/technologies">
            Technology capabilities
          </Link>
        </div>
      </section>
      <ProjectConsultation />
    </div>
  );
}
