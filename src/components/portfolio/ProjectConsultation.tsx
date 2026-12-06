import { Link } from "react-router-dom";

export function ProjectConsultation({ slug }: { slug?: string }) {
  return (
    <section className="container project-consultation">
      <div>
        <h2>Need a similar solution?</h2>
        <p>
          Tell us about your requirements. We can discuss the right
          architecture, development scope and integration approach for your
          business.
        </p>
      </div>
      <Link
        className="action action-primary"
        to={slug ? `/contact?project=${encodeURIComponent(slug)}` : "/contact"}
      >
        Discuss a Similar Project
      </Link>
    </section>
  );
}
