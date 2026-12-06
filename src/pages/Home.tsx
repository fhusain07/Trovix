import { Link } from "react-router-dom";
import { services, technologyGroups } from "@/data/site";
import {
  featuredProjects,
  engineeringExperience,
  experienceNotice,
} from "@/data/portfolio";
import { ProductFeature } from "@/components/portfolio/ProductFeature";
import { ProjectCard } from "@/components/portfolio/ProjectCard";
import { HowWeWork } from "@/components/sections/HowWeWork";
import { FAQSection } from "@/components/sections/FAQSection";
import { ProjectConsultation } from "@/components/portfolio/ProjectConsultation";

const serviceFocus = [
  "custom-software-development",
  "saas-development",
  "enterprise-application-development",
  "ai-integration",
  "microservices-development",
  "business-automation",
];
export default function Home() {
  const featuredExperience = engineeringExperience.slice(0, 2);
  return (
    <div className="corporate-home engineering-library">
      <section className="container corporate-hero">
        <div>
          <p className="engagement-label">Trovix LLP · Nagpur, India</p>
          <h1>Software product engineering for business operations</h1>
          <p>
            Custom software, SaaS and enterprise applications built around the
            way your business works. We connect web and mobile experiences with
            business systems, practical AI integrations and cloud services.
          </p>
          <div className="product-actions">
            <Link className="action action-primary" to="/contact">
              Discuss Your Project
            </Link>
            <Link className="action action-secondary" to="/case-studies">
              Explore Case Studies
            </Link>
          </div>
        </div>
        <aside aria-label="Ways to work with Trovix">
          <Link to="/services/saas-development">
            <h2>Build a software product</h2>
            <p>
              Scope the platform, user workflows and a practical first release.
            </p>
          </Link>
          <Link to="/services/custom-software-development">
            <h2>Connect business systems</h2>
            <p>
              Bring application data, communication and operational workflows
              together.
            </p>
          </Link>
          <Link to="/partners">
            <h2>Extend your engineering team</h2>
            <p>
              Discuss white-label development, outsourcing and technical
              collaboration.
            </p>
          </Link>
        </aside>
      </section>
      <section
        className="container library-section"
        aria-labelledby="home-services"
      >
        <div className="corporate-section-heading">
          <div>
            <h2 id="home-services">Software engineering services</h2>
            <p>
              From a focused application to a connected business platform,
              architecture and delivery scope follow your requirements.
            </p>
          </div>
          <Link className="inline-link" to="/services">
            Explore all services
          </Link>
        </div>
        <div className="corporate-services">
          {serviceFocus
            .map((slug) => services.find((service) => service.slug === slug))
            .filter((service) => service !== undefined)
            .map((service) => (
              <Link key={service.slug} to={`/services/${service.slug}`}>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </Link>
            ))}
        </div>
      </section>
      <section
        className="container library-section"
        aria-labelledby="home-products"
      >
        <div className="corporate-section-heading">
          <div>
            <h2 id="home-products">Our Products</h2>
            <p>Software owned and developed under Trovix LLP.</p>
          </div>
          <Link className="inline-link" to="/products">
            Explore products
          </Link>
        </div>
        {featuredProjects.map((project) => (
          <ProductFeature key={project.slug} project={project} />
        ))}
      </section>
      <section
        className="container library-section"
        aria-labelledby="home-experience"
      >
        <div className="corporate-section-heading">
          <div>
            <h2 id="home-experience">Selected Engineering Experience</h2>
            <p>{experienceNotice}</p>
          </div>
          <Link className="inline-link" to="/case-studies">
            View the case study library
          </Link>
        </div>
        {featuredExperience.length ? (
          <div className="projects-grid">
            {featuredExperience.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        ) : (
          <div className="experience-context">
            <h3>Business requirements and implementation decisions</h3>
            <p>
              Our public studies explain the workflows, application boundaries
              and integration choices behind the work. Read the Campus
              engineering study and selected backend implementation studies in
              the library.
            </p>
            <Link className="inline-link" to="/case-studies">
              Read Case Studies
            </Link>
          </div>
        )}
      </section>
      <section
        className="container library-section"
        aria-labelledby="home-technologies"
      >
        <div className="corporate-section-heading">
          <div>
            <h2 id="home-technologies">Engineering capabilities</h2>
            <p>
              Technology choices reflect the product, its operating constraints
              and the people maintaining it.
            </p>
          </div>
          <Link className="inline-link" to="/technologies">
            Explore technologies
          </Link>
        </div>
        <div className="home-technology-areas">
          {technologyGroups
            .filter((group) =>
              [
                "Backend",
                "Frontend",
                "Mobile",
                "Architecture",
                "Cloud and delivery",
                "AI and business integrations",
              ].includes(group.title),
            )
            .map((group) => (
              <article key={group.title}>
                <h3>{group.title}</h3>
                <p>{group.tools.slice(0, 4).join(" · ")}</p>
              </article>
            ))}
        </div>
      </section>
      <HowWeWork />
      <section className="container library-section corporate-partnership">
        <div>
          <h2>Engineering collaboration for agencies and product teams</h2>
          <p>
            Discuss project outsourcing, white-label implementation or a scoped
            technical engagement. Responsibilities, handover and delivery
            milestones are agreed for the work.
          </p>
        </div>
        <Link className="action action-secondary" to="/partners">
          Explore agency partnerships
        </Link>
      </section>
      <FAQSection />
      <ProjectConsultation />
    </div>
  );
}
