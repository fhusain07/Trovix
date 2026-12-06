import { Suspense, useCallback, useEffect, useRef, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { WhatsAppFloatButton } from "@/components/shared/WhatsAppFloatButton";
import { StickyMobileCTA } from "@/components/shared/StickyMobileCTA";
import { useSEO } from "@/hooks/useSEO";
import { getPageMetadata } from "@/data/metadata";
import { PageLoader } from "@/components/shared/PageLoader";
import { usePageMotion } from "@/hooks/usePageMotion";
import { OfflineNotice } from "@/components/shared/FeedbackState";

function ReadyOutlet({ onReady }: { onReady: () => void }) {
  useEffect(onReady, [onReady]);
  return <Outlet />;
}

export function Layout() {
  const location = useLocation();
  const previousPath = useRef(location.pathname);
  const main = useRef<HTMLElement>(null);
  const [hasLoaded, setHasLoaded] = useState(false);
  const markReady = useCallback(() => setHasLoaded(true), []);
  usePageMotion(main, location.pathname);
  useSEO(getPageMetadata(location.pathname));
  useEffect(() => {
    if (location.hash) {
      requestAnimationFrame(() =>
        document
          .getElementById(decodeURIComponent(location.hash.slice(1)))
          ?.scrollIntoView(),
      );
    } else if (previousPath.current !== location.pathname) {
      window.scrollTo({ top: 0, behavior: "instant" });
      document.getElementById("main-content")?.focus({ preventScroll: true });
    }
    previousPath.current = location.pathname;
  }, [location.pathname, location.hash]);
  return (
    <div className="site-shell site-refined">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <Navbar key={location.pathname} />
      <OfflineNotice />
      <main id="main-content" tabIndex={-1} ref={main}>
        <Suspense
          fallback={
            <PageLoader
              fullPage={!hasLoaded}
              portfolio={location.pathname.startsWith("/case-studies")}
            />
          }
        >
          <ReadyOutlet onReady={markReady} />
        </Suspense>
      </main>
      <Footer />
      <WhatsAppFloatButton />
      <StickyMobileCTA />
    </div>
  );
}
