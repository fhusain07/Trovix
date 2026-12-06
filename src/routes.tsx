import { useEffect, type ComponentType } from "react";
import {
  Routes,
  Route,
  Link,
  useLocation,
  useNavigate,
} from "react-router-dom";
import {
  isSupportedPathname,
  legacyCaseStudyRedirect,
} from "@/data/routePolicy";
import { Layout } from "@/components/layout/Layout";
import { ErrorBoundary } from "@/components/shared/ErrorBoundary";
import NotFound from "@/NotFound";
// Include route-scoped styles in the initial CSS so prerendered Campus is styled without JS.
import "@/styles/campus.css";

export interface RoutePages {
  Home: ComponentType;
  Services: ComponentType;
  ServiceDetail: ComponentType;
  Projects: ComponentType;
  Products: ComponentType;
  CaseStudy: ComponentType;
  About: ComponentType;
  Technologies: ComponentType;
  Partners: ComponentType;
  Contact: ComponentType;
  Campus: ComponentType;
  Privacy: ComponentType;
  Terms: ComponentType;
  AccountDeletion: ComponentType;
  Careers: ComponentType;
  ThankYou: ComponentType;
  DraftPortfolio?: ComponentType | null;
}

// Shared by lazy client routes and eager build-time rendering.
export function SiteRoutes({ pages }: { pages: RoutePages }) {
  const { pathname } = useLocation();
  if (!isSupportedPathname(pathname)) return <AddressLimit />;
  const {
    Home,
    Services,
    ServiceDetail,
    Projects,
    Products,
    CaseStudy,
    About,
    Technologies,
    Partners,
    Contact,
    Campus,
    Privacy,
    Terms,
    AccountDeletion,
    Careers,
    ThankYou,
    DraftPortfolio,
  } = pages;
  return (
    <ErrorBoundary>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="services" element={<Services />} />
          <Route path="services/:slug" element={<ServiceDetail />} />
          <Route path="case-studies" element={<Projects />} />
          <Route path="products" element={<Products />} />
          <Route path="case-studies/:slug" element={<CaseStudy />} />
          <Route path="portfolio/*" element={<LegacyCaseStudyRedirect />} />
          <Route path="projects" element={<LegacyCaseStudyRedirect />} />
          <Route path="about" element={<About />} />
          <Route path="technologies" element={<Technologies />} />
          <Route path="partners" element={<Partners />} />
          <Route path="contact" element={<Contact />} />
          <Route path="campus" element={<Campus />} />
          <Route path="careers" element={<Careers />} />
          <Route path="thank-you" element={<ThankYou />} />
          {DraftPortfolio && (
            <Route path="__review/portfolio" element={<DraftPortfolio />} />
          )}
          {DraftPortfolio && (
            <Route
              path="__review/portfolio/:slug"
              element={<DraftPortfolio />}
            />
          )}
          <Route path="privacy-policy" element={<Privacy />} />
          <Route path="terms" element={<Terms />} />
          <Route path="terms-of-service" element={<Terms />} />
          {[
            "account-deletion",
            "data-deletion",
            "data-deletion-instructions",
          ].map((path) => (
            <Route key={path} path={path} element={<AccountDeletion />} />
          ))}
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </ErrorBoundary>
  );
}

function LegacyCaseStudyRedirect() {
  const { pathname, search, hash } = useLocation();
  const navigate = useNavigate();
  const target =
    (legacyCaseStudyRedirect(pathname) ?? "/case-studies") + search + hash;
  useEffect(() => {
    navigate(target, { replace: true });
  }, [navigate, target]);
  return (
    <section className="container library-intro engineering-library">
      <h1>Case studies have moved.</h1>
      <p>
        <Link className="inline-link" to={target}>
          Continue to Case Studies
        </Link>
      </p>
    </section>
  );
}

function AddressLimit() {
  useEffect(() => {
    document.title = "Address Not Supported | Trovix";
    document
      .querySelector('meta[name="robots"]')
      ?.setAttribute("content", "noindex, follow");
  }, []);
  return (
    <main
      id="main-content"
      className="container library-intro engineering-library"
    >
      <h1>This address is too long.</h1>
      <p>Please use a link from the website navigation to continue.</p>
      <div className="product-actions">
        <Link className="action action-primary" to="/">
          Return to Trovix
        </Link>
        <Link className="action action-secondary" to="/contact">
          Contact our team
        </Link>
      </div>
    </main>
  );
}
