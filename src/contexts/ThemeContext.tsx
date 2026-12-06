import {
  createContext,
  useContext,
  useEffect,
  useLayoutEffect,
  useState,
  useRef,
  startTransition,
  type ReactNode,
} from "react";
import { flushSync } from "react-dom";
import {
  createThemeTransition,
  type ThemeOrigin,
} from "@/theme/themeTransition";
import { logoAssets } from "@/theme/logoAssets";
type Theme = "light" | "dark";
const ThemeContext = createContext<
  { theme: Theme; toggleTheme: (origin?: ThemeOrigin) => void } | undefined
>(undefined);
export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>("dark");
  const selected = useRef<Theme>("dark");
  const transition = useRef<ReturnType<typeof createThemeTransition> | null>(
    null,
  );
  useEffect(() => {
    // Decode both supplied wordmarks before a first theme reveal needs them.
    for (const src of [logoAssets.wordmarkOnLight, logoAssets.wordmarkOnDark]) {
      const image = new Image();
      image.src = src;
      void image.decode().catch(() => {});
    }
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    const settle = () => {
      if (preference.matches || document.hidden) transition.current?.settle();
    };
    preference.addEventListener("change", settle);
    document.addEventListener("visibilitychange", settle);
    return () => {
      preference.removeEventListener("change", settle);
      document.removeEventListener("visibilitychange", settle);
      transition.current?.dispose();
    };
  }, []);
  useEffect(() => {
    const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");
    let frame = 0;
    const syncPreference = () => {
      let saved: string | null = null;
      try {
        saved = localStorage.getItem("theme");
      } catch {
        /* Storage may be unavailable; use the system preference. */
      }
      const next =
        saved === "light" || saved === "dark"
          ? saved
          : systemTheme.matches
            ? "dark"
            : "light";
      cancelAnimationFrame(frame);
      // Preserve prerendered content while lazy route modules finish hydrating.
      frame = requestAnimationFrame(() =>
        startTransition(() => setTheme(next)),
      );
    };
    syncPreference();
    systemTheme.addEventListener("change", syncPreference);
    return () => {
      cancelAnimationFrame(frame);
      systemTheme.removeEventListener("change", syncPreference);
    };
  }, []);
  const toggleTheme = (origin?: ThemeOrigin) => {
    const next = selected.current === "dark" ? "light" : "dark";
    selected.current = next;
    transition.current ??= createThemeTransition();
    transition.current.run(() => flushSync(() => setTheme(next)), origin);
    try {
      localStorage.setItem("theme", next);
    } catch {
      /* In-memory preference still works. */
    }
  };
  // Apply surface colors, logos, and browser icons in the same paint.
  useLayoutEffect(() => {
    selected.current = theme;
    document.documentElement.classList.toggle("dark", theme === "dark");
    document
      .querySelectorAll<HTMLLinkElement>("link[data-theme-icon]")
      .forEach((link) => {
        link.href = `/branding/company/${theme}/${link.dataset.themeIcon}`;
      });
    // Browser chrome can follow after paint; avoid a synchronous body-style read
    // in the hydration layout effect after changing class-based theme tokens.
    const timer = window.setTimeout(() => {
      document
        .querySelector('meta[name="theme-color"]')
        ?.setAttribute(
          "content",
          getComputedStyle(document.body).backgroundColor,
        );
    }, 0);
    return () => clearTimeout(timer);
  }, [theme]);
  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
      <div className="theme-transition-glow" aria-hidden="true" />
    </ThemeContext.Provider>
  );
}
// eslint-disable-next-line react-refresh/only-export-components
export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error("useTheme must be used within ThemeProvider");
  return context;
}
