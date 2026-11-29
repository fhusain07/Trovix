import { Check, LoaderCircle, ArrowUpRight, CircleAlert } from "lucide-react";
import { BrandLogo } from "@/theme/BrandLogo";
import { useStateMotion } from "@/hooks/useStateMotion";

export function TrovixLoader({
  compact = false,
  label = "Getting things ready…",
}: {
  compact?: boolean;
  label?: string;
}) {
  const ref = useStateMotion();
  return (
    <div
      ref={ref}
      className={`trovix-loader state-motion ${compact ? "trovix-loader--compact" : ""}`}
      data-animate="false"
      role="status"
      aria-label={compact ? "Loading page" : "Loading Trovix"}
      aria-live="polite"
    >
      <div className="loader-visual" aria-hidden="true">
        <span className="loader-halo" />
        <span className="loader-orbit loader-orbit--one">
          <i />
        </span>
        <span className="loader-orbit loader-orbit--two">
          <i />
        </span>
        <span className="loader-orbit loader-orbit--three">
          <i />
        </span>
        <BrandLogo />
        <span className="loader-stars">
          {Array.from({ length: 5 }, (_, i) => (
            <i key={i} />
          ))}
        </span>
      </div>
      <p>{label}</p>
      <span className="loader-track" aria-hidden="true">
        <i />
      </span>
    </div>
  );
}

export type SkeletonVariant =
  | "cards"
  | "portfolio"
  | "image"
  | "text"
  | "stats"
  | "table";
export function SkeletonLoader({
  variant = "text",
  count = 3,
  label = "Loading content…",
}: {
  variant?: SkeletonVariant;
  count?: number;
  label?: string;
}) {
  const ref = useStateMotion();
  return (
    <div
      ref={ref}
      className={`skeleton-loader skeleton-loader--${variant} state-motion`}
      data-animate="false"
      role="status"
      aria-label={label}
    >
      <span className="sr-only">{label}</span>
      <div className="skeleton-items" aria-hidden="true">
        {Array.from({ length: Math.max(1, Math.min(count, 8)) }, (_, i) => (
          <div className="skeleton-item" key={i}>
            {variant !== "text" && variant !== "table" && (
              <span className="skeleton-block skeleton-media" />
            )}
            <span className="skeleton-block skeleton-line" />
            <span className="skeleton-block skeleton-line skeleton-line--short" />
          </div>
        ))}
      </div>
    </div>
  );
}
export function SectionLoader(props: Parameters<typeof SkeletonLoader>[0]) {
  return <SkeletonLoader {...props} />;
}

/** Reserve the original label/icon footprint, including while status changes. */
export function ButtonFeedback({
  status = "idle",
  label,
  loadingLabel = "Working…",
  successLabel = "Done",
  errorLabel = "Try again",
}: {
  status?: "idle" | "loading" | "success" | "error";
  label: string;
  loadingLabel?: string;
  successLabel?: string;
  errorLabel?: string;
}) {
  const motion = useStateMotion<SVGSVGElement>(status === "loading");
  const Icon =
    status === "loading"
      ? LoaderCircle
      : status === "success"
        ? Check
        : status === "error"
          ? CircleAlert
          : ArrowUpRight;
  return (
    <>
      <span className="button-feedback-label">
        <span
          style={{ visibility: status === "idle" ? "visible" : "hidden" }}
          aria-hidden={status !== "idle"}
        >
          {label}
        </span>
        {status !== "idle" && (
          <span className="button-feedback-current" key={status}>
            {status === "loading"
              ? loadingLabel
              : status === "success"
                ? successLabel
                : errorLabel}
          </span>
        )}
      </span>
      <Icon
        ref={motion}
        data-animate="false"
        className={
          status === "loading"
            ? "button-feedback-spinner state-motion"
            : "button-feedback-icon state-motion"
        }
        size={16}
        aria-hidden="true"
      />
    </>
  );
}
