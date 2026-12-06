import { Link } from "react-router-dom";
import { products, projectPath } from "@/data/portfolio";
import { campusLinks } from "@/data/site";
import { Breadcrumbs } from "@/components/shared/PageElements";
import { ProductConsultation } from "@/components/portfolio/ProductConsultation";

export default function Products() {
  return (
    <div className="engineering-library products-page">
      <header className="container library-intro">
        <Breadcrumbs items={[{ label: "Products" }]} />
        <h1>Our Products</h1>
        <p>
          Software platforms owned and developed under Trovix LLP. Explore the
          product, review the workflows and discuss the configuration your
          organization needs.
        </p>
      </header>
      {products.map((product) => (
        <section key={product.slug} className="container product-overview">
          <div className="product-overview-copy">
            <p className="engagement-label">Trovix LLP product</p>
            <h2>{product.title} — AI-Powered School Management Software</h2>
            <p>
              A unified school management platform connecting academic,
              administrative, financial and communication workflows through web
              and mobile applications.
            </p>
            <p>{product.branding}</p>
            <p className="availability-note">{product.availability}</p>
            <div className="product-actions">
              <Link className="action action-primary" to="/campus">
                Explore Trovix Campus
              </Link>
              <Link
                className="action action-secondary"
                to={`/contact?project=${product.slug}`}
              >
                Request a Demo
              </Link>
            </div>
            <Link
              className="inline-link"
              to={`/contact?project=${product.slug}&interest=white-label`}
            >
              Discuss White-Label Requirements
            </Link>
            <p className="product-official-link">
              <a
                className="inline-link"
                href={campusLinks.webLogin}
                target="_blank"
                rel="noopener noreferrer"
              >
                Open the product website
              </a>
            </p>
          </div>
          {product.conceptualImage && (
            <figure className="editorial-image">
              <img
                src={product.conceptualImage.src}
                srcSet={product.conceptualImage.srcSet}
                sizes="(max-width: 900px) 100vw, 50vw"
                width="1600"
                height="900"
                alt={product.conceptualImage.alt}
                decoding="async"
                fetchPriority="high"
              />
              <figcaption>{product.conceptualImage.caption}</figcaption>
            </figure>
          )}
          <div className="product-scope">
            <h3>Connected school workflows</h3>
            <ul>
              {product.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
              <li>AI-powered assistance and white-label school branding</li>
            </ul>
            <p>
              Review the{" "}
              <Link className="inline-link" to="/campus">
                dedicated product page
              </Link>{" "}
              for authorized previews and mobile app information, or read the{" "}
              <Link className="inline-link" to={projectPath(product)}>
                engineering case study
              </Link>{" "}
              for the implementation approach.
            </p>
          </div>
        </section>
      ))}
      <ProductConsultation />
    </div>
  );
}
