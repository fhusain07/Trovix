import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import { useTheme } from "@/contexts/ThemeContext";
import { BrandLogo } from "@/theme/BrandLogo";
import { campusLinks } from "@/data/site";

const navLinks = [
  ["Services", "/services"],
  ["Our Work", "/portfolio"],
  ["About", "/about"],
  ["Technologies", "/technologies"],
  ["For Agencies", "/partners"],
];
export function Navbar() {
  const { pathname } = useLocation();
  const isCampus = pathname.replace(/\/+$/, "") === "/campus";
  const [isOpen, setIsOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const toggle = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLElement>(null);
  const header = useRef<HTMLElement>(null);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      if (header.current)
        header.current.dataset.scrolled = String(window.scrollY > 16);
      frame = 0;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);
  useEffect(() => {
    if (!isOpen) return;
    panel.current?.querySelector<HTMLAnchorElement>("a")?.focus();
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        toggle.current?.focus();
      }
      if (event.key === "Tab") {
        const elements = [
          toggle.current,
          ...Array.from(
            panel.current?.querySelectorAll<HTMLAnchorElement>("a") ?? [],
          ),
        ].filter(Boolean) as HTMLElement[];
        const first = elements[0];
        const last = elements[elements.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        }
        if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    const closeOnDesktop = () => {
      if (window.innerWidth >= 1100) setIsOpen(false);
    };
    document.addEventListener("keydown", handleKey);
    window.addEventListener("resize", closeOnDesktop);
    return () => {
      document.removeEventListener("keydown", handleKey);
      window.removeEventListener("resize", closeOnDesktop);
    };
  }, [isOpen]);
  return (
    <header
      className="site-header"
      ref={header}
      data-scrolled="false"
      data-campus={isCampus || undefined}
    >
      <div className="container header-inner">
        <Link to="/" aria-label="Trovix home" onClick={() => setIsOpen(false)}>
          <BrandLogo />
        </Link>
        <nav className="desktop-navigation" aria-label="Main navigation">
          {navLinks.map(([label, to]) => (
            <NavLink key={to} to={to}>
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="header-actions">
          <button
            className="icon-button theme-toggle"
            type="button"
            onClick={(event) => {
              const bounds = event.currentTarget.getBoundingClientRect();
              toggleTheme({
                x: bounds.left + bounds.width / 2,
                y: bounds.top + bounds.height / 2,
              });
            }}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
          >
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          {isCampus ? (
            <div className="campus-header-access">
              <a
                href={campusLinks.webLogin}
                className="campus-header-login"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Web Login — Trovix Campus (opens in a new tab)"
              >
                Web Login <ArrowUpRight size={15} aria-hidden="true" />
              </a>
              <a
                href={campusLinks.androidApp}
                className="header-cta"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Get the App — Trovix Campus on Google Play (opens in a new tab)"
              >
                Get the App <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>
          ) : (
            <Link to="/contact" className="header-cta">
              Let’s Talk
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          )}
          <button
            ref={toggle}
            type="button"
            className="icon-button menu-toggle"
            aria-label={isOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      {isOpen && (
        <nav
          id="mobile-navigation"
          className="mobile-navigation"
          ref={panel}
          aria-label="Mobile navigation"
        >
          {[...navLinks, ["Contact", "/contact"]].map(([label, to]) => (
            <NavLink key={to} to={to} onClick={() => setIsOpen(false)}>
              {label}
              <ArrowUpRight size={18} aria-hidden="true" />
            </NavLink>
          ))}
          {isCampus && (
            <>
              <a
                href={campusLinks.webLogin}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsOpen(false)}
                aria-label="Web Login — Trovix Campus (opens in a new tab)"
              >
                Web Login <ArrowUpRight size={18} aria-hidden="true" />
              </a>
              <a
                href={campusLinks.androidApp}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsOpen(false)}
                aria-label="Get the App — Trovix Campus on Google Play (opens in a new tab)"
              >
                Get the App <ArrowUpRight size={18} aria-hidden="true" />
              </a>
            </>
          )}
        </nav>
      )}
    </header>
  );
}
