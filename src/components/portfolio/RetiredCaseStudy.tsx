import { Link } from "react-router-dom";
import { Breadcrumbs } from "@/components/shared/PageElements";

export function RetiredCaseStudy() {
  return (
    <section className="container library-intro engineering-library">
      <Breadcrumbs
        items={[
          { label: "Products & experience", to: "/case-studies" },
          { label: "Case study unavailable" },
        ]}
      />
      <h1>This case study is no longer available.</h1>
      <p>
        Explore our current product and engineering studies, or contact us to
        discuss your software requirements.
      </p>
      <div className="product-actions">
        <Link className="action action-primary" to="/case-studies">
          View current case studies
        </Link>
        <Link className="action action-secondary" to="/contact">
          Discuss your project
        </Link>
      </div>
    </section>
  );
}
