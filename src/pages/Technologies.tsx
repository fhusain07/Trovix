import { Link } from "react-router-dom";
import { technologyGroups } from "@/data/site";
import { ProjectConsultation } from "@/components/portfolio/ProjectConsultation";
import { Breadcrumbs } from "@/components/shared/PageElements";

export default function Technologies() {
  return (
    <div className="engineering-library">
      <header className="container library-intro">
        <Breadcrumbs items={[{ label: "Engineering capabilities" }]} />
        <h1>Technology and engineering capabilities</h1>
        <p>
          Our engineering experience spans business applications, SaaS platforms
          and integrations. We select tools for your requirements, data, hosting
          constraints and the team maintaining the software.
        </p>
      </header>
      <section
        className="container technology-groups"
        aria-label="Technology categories"
      >
        {technologyGroups.map((group) => (
          <article key={group.title} className="technology-group">
            <h2>{group.title}</h2>
            <div className="tags">
              {group.tools.map((tool) => (
                <span key={tool}>{tool}</span>
              ))}
            </div>
            <p>{group.description}</p>
          </article>
        ))}
      </section>
      <section className="container library-section ai-capability-note">
        <h2>AI features with clear application boundaries</h2>
        <p>
          An application can connect an assistant to permitted business
          information, use external model providers for customer conversations,
          and hand control back to a person. Authorization, tool limits, usage
          accounting and feature validation need to be designed alongside the
          user experience.
        </p>
        <p>
          When authorized AI tools support development, engineers remain
          responsible for architecture, review, security and delivery. This is
          separate from integrating AI features into a product.
        </p>
        <Link className="inline-link" to="/case-studies">
          Explore products and engineering studies
        </Link>
      </section>
      <ProjectConsultation />
    </div>
  );
}
