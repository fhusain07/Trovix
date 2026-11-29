import type { ReactNode } from "react";
import {
  ImageOff,
  SearchX,
  ServerCrash,
  TriangleAlert,
  WifiOff,
} from "lucide-react";
import { useStateMotion } from "@/hooks/useStateMotion";
import { useOnlineStatus } from "@/hooks/useOnlineStatus";
import { ButtonFeedback } from "./LoadingStates";
import type { FailureKind } from "@/lib/requestFailure";

type Kind = FailureKind | "empty" | "image";
const copy: Record<Kind, [string, string]> = {
  network: [
    "We couldn't reach the service.",
    "Check your connection, then try again. Nothing will be retried automatically.",
  ],
  offline: [
    "You're offline.",
    "Reconnect to the internet, then try again. Your current information is still here.",
  ],
  server: [
    "The service is temporarily unavailable.",
    "Please try again in a moment. Your request has not been confirmed.",
  ],
  content: [
    "This content couldn't be loaded.",
    "Try again, or return to the homepage to explore another page.",
  ],
  empty: [
    "Nothing here just yet.",
    "Try adjusting your filters to find what you're looking for.",
  ],
  image: ["Image unavailable", "The rest of this page is still available."],
};
export function FeedbackState({
  kind = "content",
  title,
  description,
  onRetry,
  retrying = false,
  retryLabel = "Try again",
  compact = false,
  heading: Heading = "h2",
  children,
}: {
  kind?: Kind;
  title?: string;
  description?: string;
  onRetry?: () => void;
  retrying?: boolean;
  retryLabel?: string;
  compact?: boolean;
  heading?: "h1" | "h2" | "h3";
  children?: ReactNode;
}) {
  const ref = useStateMotion();
  const Icon =
    kind === "offline" || kind === "network"
      ? WifiOff
      : kind === "server"
        ? ServerCrash
        : kind === "empty"
          ? SearchX
          : kind === "image"
            ? ImageOff
            : TriangleAlert;
  const connection = kind === "network" || kind === "offline";
  return (
    <div
      ref={ref}
      className={`feedback-state state-motion ${compact ? "feedback-state--compact" : ""}`}
      data-kind={kind}
      data-animate="false"
    >
      <div
        className={`feedback-illustration ${connection ? "feedback-illustration--connection" : ""}`}
        aria-hidden="true"
      >
        {connection ? (
          <svg viewBox="0 0 240 110" fill="none">
            <path className="connection-line" d="M10 55H76m88 0h66" />
            <rect x="76" y="40" width="27" height="30" rx="7" />
            <path d="M103 48h9m-9 14h9M128 48h9m-9 14h9" />
            <rect x="137" y="40" width="27" height="30" rx="7" />
            <path
              className="connection-signal"
              d="M112 26q8-8 16 0m-22-9q14-14 28 0"
            />
            <circle cx="120" cy="88" r="2" />
          </svg>
        ) : (
          <Icon size={34} strokeWidth={1.5} />
        )}
      </div>
      <Heading>{title ?? copy[kind][0]}</Heading>
      <p>{description ?? copy[kind][1]}</p>
      {(onRetry || children) && (
        <div className="feedback-actions">
          {onRetry && (
            <button
              type="button"
              className="action action-primary"
              disabled={retrying || kind === "offline"}
              aria-busy={retrying}
              onClick={onRetry}
              title={
                kind === "offline"
                  ? "Reconnect to the internet to try again"
                  : undefined
              }
            >
              <ButtonFeedback
                status={retrying ? "loading" : "idle"}
                label={retryLabel}
                loadingLabel={
                  retryLabel === "Reload page" ? "Reloading…" : "Retrying…"
                }
              />
            </button>
          )}
          {children}
        </div>
      )}
    </div>
  );
}
export function OfflineNotice() {
  const online = useOnlineStatus();
  return online ? null : (
    <div className="offline-notice" role="status">
      <WifiOff size={16} aria-hidden="true" />
      <span>You're offline. Some pages and submissions need a connection.</span>
    </div>
  );
}
