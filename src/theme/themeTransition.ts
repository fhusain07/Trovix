export type ThemeOrigin = { x: number; y: number };

/** Commit React's theme synchronously inside one guarded snapshot update. */
export function createThemeTransition() {
  let revision = 0;
  let cancel: (() => void) | undefined;
  const settle = () => {
    cancel?.();
    cancel = undefined;
  };
  return {
    settle,
    dispose() {
      settle();
      revision++;
    },
    run(update: () => void, origin?: ThemeOrigin) {
      settle();
      const current = ++revision;
      const root = document.documentElement;
      if (
        document.hidden ||
        matchMedia("(prefers-reduced-motion: reduce)").matches
      ) {
        update();
        return;
      }
      const x = Math.max(0, Math.min(innerWidth, origin?.x ?? innerWidth - 48));
      const y = Math.max(0, Math.min(innerHeight, origin?.y ?? 42));
      const radius = Math.hypot(
        Math.max(x, innerWidth - x),
        Math.max(y, innerHeight - y),
      );
      root.style.setProperty("--theme-reveal-x", `${x}px`);
      root.style.setProperty("--theme-reveal-y", `${y}px`);
      root.style.setProperty("--theme-reveal-radius", `${radius}px`);
      const finish = () => {
        if (revision !== current) return;
        delete root.dataset.themeTransition;
        for (const key of ["x", "y", "radius"])
          root.style.removeProperty(`--theme-reveal-${key}`);
        cancel = undefined;
      };
      const commit = () => {
        if (revision === current) update();
      };
      const fallback = () => {
        root.dataset.themeTransition = "fallback";
        // Commit the old computed styles before changing class-based tokens.
        void root.offsetWidth;
        commit();
        const timer = window.setTimeout(finish, 750);
        cancel = () => {
          clearTimeout(timer);
          finish();
        };
      };
      if (typeof document.startViewTransition !== "function") {
        fallback();
        return;
      }
      root.dataset.themeTransition = "reveal";
      try {
        const transition = document.startViewTransition(commit);
        // A skipped reveal still runs its guarded DOM update callback.
        transition.ready.catch(() => {});
        void transition.finished.then(finish, finish);
        cancel = () => {
          transition.skipTransition();
          finish();
        };
      } catch {
        fallback();
      }
    },
  };
}
