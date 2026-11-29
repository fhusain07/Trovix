import { useEffect, useRef } from "react";

/** CSS-only state illustrations share the ambient field's pause conventions. */
export function useStateMotion<
  T extends HTMLElement | SVGElement = HTMLDivElement,
>(active = true) {
  const ref = useRef<T>(null);
  useEffect(() => {
    const element = ref.current;
    if (!element || !active) return;
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    const connection = (
      navigator as Navigator & { connection?: { saveData?: boolean } }
    ).connection;
    // Start before the first observer delivery; retain motion in older browsers.
    const bounds = element.getBoundingClientRect();
    let visible = bounds.bottom > 0 && bounds.top < window.innerHeight;
    const sync = () => {
      element.dataset.animate = String(
        visible &&
          !document.hidden &&
          !preference.matches &&
          !connection?.saveData &&
          document.documentElement.dataset.themeTransition !== "reveal",
      );
    };
    const observer =
      typeof IntersectionObserver === "function"
        ? new IntersectionObserver(([entry]) => {
            visible = entry.isIntersecting;
            sync();
          })
        : null;
    const theme = new MutationObserver(sync);
    observer?.observe(element);
    sync();
    theme.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme-transition"],
    });
    preference.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer?.disconnect();
      theme.disconnect();
      preference.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
      element.dataset.animate = "false";
    };
  }, [active]);
  return ref;
}
