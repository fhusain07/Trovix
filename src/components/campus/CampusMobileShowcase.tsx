import { useEffect, useState } from "react";
import {
  BookOpen,
  CalendarDays,
  ClipboardCheck,
  Download,
  LayoutDashboard,
  Maximize2,
  Moon,
  ReceiptText,
  Smartphone,
  Sun,
  UserRound,
} from "lucide-react";
import { useTheme } from "@/contexts/ThemeContext";
import { ProgressiveImage } from "@/components/shared/ProgressiveImage";
import { campusLinks } from "@/data/site";
import {
  campusMobileScreens,
  mobileCapturePath,
  type MobileCaptureTheme,
  type MobileCategory,
} from "@/data/campusMobile";

const categories = [
  { id: "dashboard", title: "Dashboard", icon: LayoutDashboard },
  { id: "attendance", title: "Attendance", icon: ClipboardCheck },
  { id: "fees", title: "Fees", icon: ReceiptText },
  { id: "homework", title: "Homework", icon: BookOpen },
  { id: "timetable", title: "Timetable", icon: CalendarDays },
  { id: "profile", title: "Student profile", icon: UserRound },
] satisfies { id: MobileCategory; title: string; icon: typeof Smartphone }[];

function Phone({
  src,
  alt,
  secondary = false,
}: {
  src: string;
  alt: string;
  secondary?: boolean;
}) {
  return (
    <div
      className={`campus-phone${secondary ? " campus-phone--secondary" : ""}`}
      aria-hidden={secondary || undefined}
    >
      <div className="campus-phone-screen">
        <ProgressiveImage
          src={src}
          alt={secondary ? "" : alt}
          width={720}
          height={1600}
          loading="lazy"
          decoding="async"
        />
      </div>
    </div>
  );
}

export function CampusMobileShowcase() {
  const { theme } = useTheme();
  const [category, setCategory] = useState<MobileCategory>("dashboard");
  const [selectedId, setSelectedId] = useState("family-home");
  const [isFullSizeOpen, setIsFullSizeOpen] = useState(false);
  const [themeOverride, setThemeOverride] = useState<MobileCaptureTheme | null>(
    null,
  );
  const screens = campusMobileScreens.filter(
    (screen) => screen.category === category,
  );
  const screen = screens.find((item) => item.id === selectedId) ?? screens[0];
  const preferredTheme = themeOverride ?? theme;
  const captureTheme = screen.captures[preferredTheme]
    ? preferredTheme
    : "light";
  const filename = screen.captures[captureTheme]!;
  const otherTheme = captureTheme === "light" ? "dark" : "light";
  const otherFilename = screen.captures[otherTheme];

  useEffect(() => {
    if (!isFullSizeOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsFullSizeOpen(false);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isFullSizeOpen]);

  return (
    <section id="mobile-app" className="campus-mobile-section">
      <div className="container campus-section">
        <div className="campus-mobile-heading">
          <div>
            <p className="eyebrow">
              <span /> CAMPUS ON MOBILE
            </p>
            <h2>
              School days move.
              <br />
              <span className="gold-text">Stay connected.</span>
            </h2>
          </div>
          <p>
            Explore the existing Android app through real screen captures.
            Family updates, staff attendance and student records, in the
            interface people actually use.
          </p>
        </div>

        <div className="campus-mobile-layout">
          <div className="campus-mobile-controls">
            <div
              className="campus-mobile-categories"
              role="group"
              aria-label="Mobile app categories"
            >
              {categories.map(({ id, title, icon: Icon }) => (
                <button
                  key={id}
                  type="button"
                  aria-pressed={category === id}
                  onClick={() => setCategory(id)}
                >
                  <Icon size={18} strokeWidth={1.75} aria-hidden="true" />
                  <span>{title}</span>
                </button>
              ))}
            </div>

            <div
              className="campus-mobile-description"
              aria-live="polite"
              aria-atomic="true"
            >
              <span className="campus-mobile-audience">{screen.audience}</span>
              <h3>{screen.title}</h3>
              <p>{screen.description}</p>
            </div>

            {screens.length > 1 && (
              <div
                className="campus-mobile-views"
                role="group"
                aria-label="Attendance screen views"
              >
                {screens.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={screen.id === item.id}
                    onClick={() => setSelectedId(item.id)}
                  >
                    {item.id === "staff-attendance"
                      ? "Staff marking"
                      : item.id === "family-attendance-summary"
                        ? "Family summary"
                        : "Family calendar"}
                  </button>
                ))}
              </div>
            )}

            <div
              className="campus-mobile-theme"
              role="group"
              aria-label="Screenshot appearance"
            >
              {(["light", "dark"] as const).map((mode) => {
                const Icon = mode === "light" ? Sun : Moon;
                return (
                  <button
                    key={mode}
                    type="button"
                    aria-pressed={captureTheme === mode}
                    disabled={!screen.captures[mode]}
                    onClick={() => setThemeOverride(mode)}
                  >
                    <Icon size={15} aria-hidden="true" />
                    {mode === "light" ? "Light" : "Dark"}
                  </button>
                );
              })}
              <span>
                {otherFilename
                  ? "Both captured themes"
                  : "Light capture available"}
              </span>
            </div>

            <a
              href={campusLinks.androidApp}
              className="action action-secondary campus-play-download"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Download on Google Play — Trovix Campus (opens in a new tab)"
            >
              <Download size={22} strokeWidth={1.75} aria-hidden="true" />
              <span>
                Download on <strong>Google Play</strong>
              </span>
            </a>

            <button
              type="button"
              className="text-link campus-mobile-expand"
              onClick={() => setIsFullSizeOpen(true)}
            >
              Open full-size screenshot{" "}
              <Maximize2 size={15} aria-hidden="true" />
            </button>
            <p className="campus-mobile-disclosure">
              Actual app captures. Names, identifiers, contact details and
              financial figures have been replaced with fictional demo data.
            </p>
          </div>

          <figure
            className={`campus-mobile-stage${otherFilename ? " campus-mobile-stage--paired" : ""}`}
          >
            <div className="campus-mobile-stage-label">
              <Smartphone size={15} aria-hidden="true" /> ANDROID APP{" "}
              <span>Real interface · demo details</span>
            </div>
            <div className="campus-mobile-phones">
              {otherFilename && (
                <Phone
                  key={`${screen.id}-${otherTheme}`}
                  secondary
                  src={mobileCapturePath(otherFilename)}
                  alt=""
                />
              )}
              <Phone
                key={`${screen.id}-${captureTheme}`}
                src={mobileCapturePath(filename)}
                alt={`${screen.alt}, ${captureTheme} appearance`}
              />
            </div>
            <figcaption>
              {screen.audience}
              <span aria-hidden="true"> · </span>
              {captureTheme === "light" ? "Light" : "Dark"} capture
            </figcaption>
          </figure>
        </div>
        {isFullSizeOpen && (
          <div
            className="campus-fullsize"
            role="dialog"
            aria-modal="true"
            aria-label={screen.title}
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) setIsFullSizeOpen(false);
            }}
          >
            <button
              type="button"
              className="campus-fullsize-close"
              onClick={() => setIsFullSizeOpen(false)}
              aria-label="Close full-size screenshot"
            >
              Close
            </button>
            <img
              src={mobileCapturePath(filename)}
              alt={`${screen.alt}, ${captureTheme} appearance`}
            />
          </div>
        )}
      </div>
    </section>
  );
}
