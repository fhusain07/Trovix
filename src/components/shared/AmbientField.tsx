import { useEffect, useRef } from "react";
import { createCosmicParticles } from "./cosmicParticles";

/** One lifecycle for CSS/SVG, cursor easing and the optional cosmic canvas. */
export function AmbientField({
  variant = "orbit",
}: {
  variant?: "orbit" | "contour" | "cosmic";
}) {
  const field = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = field.current;
    if (!element || typeof IntersectionObserver !== "function") return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pointer = window.matchMedia(
      "(hover: hover) and (pointer: fine) and (min-width: 768px)",
    );
    const host = element.parentElement;
    const canvas = element.querySelector("canvas");
    const particles = canvas ? createCosmicParticles(canvas) : null;
    const connection = (
      navigator as Navigator & { connection?: { saveData?: boolean } }
    ).connection;
    let visible = false;
    let running = false;
    let frame = 0;
    let previousTime = 0;
    let clock = 0;
    let bounds: DOMRect | null = null;
    let x = 0;
    let y = 0;
    let targetX = 0;
    let targetY = 0;
    const render = () => {
      element.style.setProperty("--ambient-x", x.toFixed(4));
      element.style.setProperty("--ambient-y", y.toFixed(4));
    };
    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      previousTime = 0;
      x = y = targetX = targetY = 0;
      bounds = null;
      element.dataset.tracking = "false";
      render();
      particles?.draw(clock, 0, 0, true);
    };
    const tick = (time: number) => {
      const elapsed = previousTime ? Math.min(time - previousTime, 64) : 16;
      previousTime = time;
      clock += elapsed;
      const ease = 1 - Math.exp(-elapsed / 130);
      const oldX = x;
      const oldY = y;
      x += (targetX - x) * ease;
      y += (targetY - y) * ease;
      if (Math.abs(targetX - x) + Math.abs(targetY - y) < 0.001) {
        x = targetX;
        y = targetY;
      }
      if (x !== oldX || y !== oldY) render();
      particles?.draw(clock, x, y);
      if ((particles && running) || x !== targetX || y !== targetY) {
        frame = requestAnimationFrame(tick);
      } else {
        frame = 0;
        previousTime = 0;
      }
    };
    const easeToTarget = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };
    const move = (event: PointerEvent) => {
      if (!running || !pointer.matches || event.pointerType === "touch") return;
      if (!bounds) {
        bounds = element.getBoundingClientRect();
        element.style.setProperty(
          "--ambient-half-width",
          `${bounds.width / 2}px`,
        );
        element.style.setProperty(
          "--ambient-half-height",
          `${bounds.height / 2}px`,
        );
      }
      targetX = Math.max(
        -1,
        Math.min(1, ((event.clientX - bounds.left) / bounds.width) * 2 - 1),
      );
      targetY = Math.max(
        -1,
        Math.min(1, ((event.clientY - bounds.top) / bounds.height) * 2 - 1),
      );
      element.dataset.tracking = "true";
      easeToTarget();
    };
    const leave = () => {
      if (element.dataset.tracking === "true")
        element.dataset.tracking = "false";
      bounds = null;
      targetX = targetY = 0;
      if (running && pointer.matches && (x !== 0 || y !== 0)) easeToTarget();
    };
    const sync = () => {
      running =
        visible &&
        !document.hidden &&
        !preference.matches &&
        !connection?.saveData &&
        document.documentElement.dataset.themeTransition !== "reveal";
      element.dataset.running = String(running);
      if (!running || !pointer.matches) stop();
      if (running && particles) easeToTarget();
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(element);
    const resize = () => {
      if (!particles) return;
      particles.resize(
        element.clientWidth,
        element.clientHeight,
        preference.matches,
      );
      particles.draw(clock, x, y, true);
    };
    const resizeObserver =
      particles && typeof ResizeObserver === "function"
        ? new ResizeObserver(resize)
        : null;
    resizeObserver?.observe(element);
    resize();
    const themeObserver = new MutationObserver((records) => {
      if (
        particles &&
        records.some((record) => record.attributeName === "class")
      ) {
        particles.palette();
        particles.draw(clock, x, y, true);
      }
      // Native reveals display snapshots; pause covered decorative animations.
      sync();
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class", "data-theme-transition"],
    });
    preference.addEventListener("change", sync);
    preference.addEventListener("change", resize);
    pointer.addEventListener("change", sync);
    host?.addEventListener("pointermove", move, { passive: true });
    host?.addEventListener("pointerleave", leave);
    window.addEventListener("scroll", leave, { passive: true });
    window.addEventListener("resize", leave, { passive: true });
    document.addEventListener("visibilitychange", sync);
    return () => {
      stop();
      observer.disconnect();
      resizeObserver?.disconnect();
      themeObserver.disconnect();
      preference.removeEventListener("change", sync);
      preference.removeEventListener("change", resize);
      pointer.removeEventListener("change", sync);
      host?.removeEventListener("pointermove", move);
      host?.removeEventListener("pointerleave", leave);
      window.removeEventListener("scroll", leave);
      window.removeEventListener("resize", leave);
      document.removeEventListener("visibilitychange", sync);
    };
  }, [variant]);
  return (
    <div
      ref={field}
      className={`ambient-field ambient-field--${variant}`}
      aria-hidden="true"
      data-running="false"
    >
      <div className="ambient-light" />
      <div className="ambient-cursor-light" />
      {variant !== "contour" ? (
        <>
          {variant === "cosmic" && (
            <>
              <div className="cosmic-atmosphere" />
              <div className="cosmic-beam" />
              <canvas className="cosmic-particles" />
              <div className="ambient-orbit ambient-orbit--far">
                <i />
              </div>
              <div className="ambient-orbit ambient-orbit--near">
                <i />
              </div>
              <div className="ambient-orbit ambient-orbit--equator">
                <i />
              </div>
            </>
          )}
          <div className="ambient-grid" />
          <div className="ambient-orbit ambient-orbit--outer">
            <i />
          </div>
          <div className="ambient-orbit ambient-orbit--middle">
            <i />
          </div>
          <div className="ambient-orbit ambient-orbit--inner">
            <i />
          </div>
          <div className="ambient-particles">
            {Array.from({ length: 6 }, (_, index) => (
              <i key={index} />
            ))}
          </div>
        </>
      ) : (
        <svg
          className="ambient-contours"
          viewBox="0 0 1000 400"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
        >
          {Array.from({ length: 7 }, (_, index) => (
            <path
              key={index}
              d={`M-80 ${80 + index * 36} C180 ${-80 + index * 38} 370 ${410 + index * 15} 600 ${180 + index * 30} S900 ${-100 + index * 35} 1100 ${100 + index * 38}`}
            />
          ))}
        </svg>
      )}
    </div>
  );
}
