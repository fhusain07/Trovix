import { BrandLogo } from "@/theme/BrandLogo";
import { useState } from "react";
import { FeedbackState } from "./FeedbackState";
import { useOnlineStatus } from "@/hooks/useOnlineStatus";
import { failureKind, isChunkFailure } from "@/lib/requestFailure";

export function ErrorRecovery({
  error,
  attempts,
  onReset,
}: {
  error: Error | null;
  attempts: number;
  onReset: () => void;
}) {
  const online = useOnlineStatus();
  const [reloading, setReloading] = useState(false);
  const chunk = isChunkFailure(error);
  const kind = !online
    ? "offline"
    : chunk
      ? "content"
      : failureKind(error, online);
  const reload = () => {
    setReloading(true);
    window.location.reload();
  };
  return (
    <div className="recovery-page site-refined">
      <a href="/" aria-label="Trovix home">
        <BrandLogo />
      </a>
      <FeedbackState
        kind={kind}
        heading="h1"
        retrying={reloading}
        retryLabel={chunk || attempts > 0 ? "Reload page" : "Try again"}
        title={
          !online
            ? undefined
            : chunk
              ? "This page couldn't finish loading."
              : "Something went wrong."
        }
        description={
          !online
            ? undefined
            : chunk
              ? "The page files may be unavailable or out of date. Reload to try the latest version."
              : attempts
                ? "We still couldn't display this page. Reload it, or return to the homepage."
                : "We couldn't display this page. Try again, or return to the homepage."
        }
        onRetry={chunk || attempts > 0 ? reload : onReset}
      >
        <a href="/" className="action action-secondary">
          Go to Homepage
        </a>
      </FeedbackState>
    </div>
  );
}
