import { useSyncExternalStore } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { AmbientField } from "@/components/shared/AmbientField";
import { useStateMotion } from "@/hooks/useStateMotion";
const subscribe = () => () => {};
export default function NotFound() {
  const navigate = useNavigate();
  // Router history is reliable; history.length may include an unrelated website.
  const canGoBack = useSyncExternalStore(
    subscribe,
    () => Number(window.history.state?.idx) > 0,
    () => false,
  );
  const ref = useStateMotion();
  return (
    <section className="container not-found">
      <AmbientField variant="cosmic" />
      <div
        ref={ref}
        className="not-found-art state-motion"
        data-animate="false"
        aria-hidden="true"
      >
        <span className="not-found-numeral">4</span>
        <span className="not-found-planet">
          <span className="not-found-aura" />
          <span className="not-found-orbit not-found-orbit--outer">
            <i />
          </span>
          <span className="not-found-orbit not-found-orbit--inner">
            <i />
          </span>
          <span className="not-found-core" />
        </span>
        <span className="not-found-numeral">4</span>
      </div>
      <p className="eyebrow">A DIFFERENT ORBIT</p>
      <h1>404 — Page Not Found</h1>
      <p className="not-found-description">
        This page may have moved, or the address may be incorrect. Let's get you
        back to familiar ground.
      </p>
      <div className="feedback-actions">
        <Link to="/" className="action action-primary">
          Go to Homepage <ArrowUpRight size={17} aria-hidden="true" />
        </Link>
        {canGoBack && (
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="action action-secondary"
          >
            <ArrowLeft size={17} aria-hidden="true" />
            Go Back
          </button>
        )}
        <Link to="/services" className="action action-secondary">
          Explore Services <ArrowUpRight size={17} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
