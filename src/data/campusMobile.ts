export type MobileCaptureTheme = "light" | "dark";
export type MobileCategory =
  | "dashboard"
  | "attendance"
  | "fees"
  | "homework"
  | "timetable"
  | "profile";

type MobileScreen = {
  id: string;
  category: MobileCategory;
  title: string;
  audience: "Family view" | "Staff view" | "Student record";
  description: string;
  alt: string;
  captures: Partial<Record<MobileCaptureTheme, string>>;
};

// Only reviewed, sanitized derivatives belong here. Originals stay outside public.
export const campusMobileScreens: readonly MobileScreen[] = [
  {
    id: "family-home",
    category: "dashboard",
    title: "The family home screen",
    audience: "Family view",
    description:
      "A selected child’s fee status, attendance and homework updates, with shortcuts to the family’s everyday school views.",
    alt: "Campus Android family home showing fictional child and fee information",
    captures: {
      light: "family-home-light.png",
      dark: "family-home-dark.png",
    },
  },
  {
    id: "staff-attendance",
    category: "attendance",
    title: "Class attendance",
    audience: "Staff view",
    description:
      "Select a class, section and date, review the roster, and work with present, absent and late marks.",
    alt: "Campus staff attendance screen with fictional students and admission identifiers",
    captures: { light: "staff-attendance-light.png" },
  },
  {
    id: "family-attendance-summary",
    category: "attendance",
    title: "A child’s attendance summary",
    audience: "Family view",
    description:
      "Recorded-day totals and the monthly calendar for the selected child. Days without records remain unmarked.",
    alt: "Campus family attendance summary for a fictional child",
    captures: {
      light: "family-attendance-summary-light.png",
      dark: "family-attendance-summary-dark.png",
    },
  },
  {
    id: "family-attendance-calendar",
    category: "attendance",
    title: "The calendar and recent history",
    audience: "Family view",
    description:
      "A closer look at the same attendance view: recorded dates, status colours and recent attendance history.",
    alt: "Campus family monthly attendance calendar and recorded-day history",
    captures: {
      light: "family-attendance-calendar-light.png",
      dark: "family-attendance-calendar-dark.png",
    },
  },
  {
    id: "family-fees",
    category: "fees",
    title: "Fees, with the details in view",
    audience: "Family view",
    description:
      "View dues and fee items for the selected child. The captured payment controls depend on school configuration and the account’s granted access.",
    alt: "Campus family fee selection with fictional balances and amounts",
    captures: {
      light: "family-fees-light.png",
      dark: "family-fees-dark.png",
    },
  },
  {
    id: "family-homework",
    category: "homework",
    title: "Published homework and due dates",
    audience: "Family view",
    description:
      "See assignment summaries, due dates and submission status for a linked child, then open the relevant homework.",
    alt: "Campus family homework list with a fictional child and a published science assignment",
    captures: {
      light: "family-homework-light.png",
      dark: "family-homework-dark.png",
    },
  },
  {
    id: "family-timetable",
    category: "timetable",
    title: "The weekly timetable view",
    audience: "Family view",
    description:
      "Browse the weekly schedule by child and day. These captures show the genuine state before lessons are published.",
    alt: "Campus family timetable showing its unpublished schedule state with fictional child details",
    captures: {
      light: "family-timetable-light.png",
      dark: "family-timetable-dark.png",
    },
  },
  {
    id: "student-profile",
    category: "profile",
    title: "A connected student record",
    audience: "Student record",
    description:
      "Student identity, academic placement and parent information in one profile.",
    alt: "Campus student profile with fictional identity, dates, parents and a non-working demo phone number",
    captures: { light: "student-profile-light.png" },
  },
];

export const mobileCapturePath = (filename: string) =>
  `/images/campus/mobile/${filename}`;
