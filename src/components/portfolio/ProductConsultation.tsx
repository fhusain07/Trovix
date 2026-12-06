import { Link } from "react-router-dom";
export function ProductConsultation() {
  return (
    <section className="container project-consultation">
      <div>
        <h2>Review the product with your school’s requirements</h2>
        <p>
          Tell us which workflows, branding and access roles matter to your
          school. We can arrange a focused product discussion.
        </p>
      </div>
      <Link
        className="action action-primary"
        to="/contact?project=school-management-platform"
      >
        Request a product demonstration
      </Link>
    </section>
  );
}
