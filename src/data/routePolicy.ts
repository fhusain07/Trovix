// Retired studies remain in the source archive, outside public content imports.
export const CASE_STUDIES_PATH = "/case-studies";
export function legacyCaseStudyRedirect(pathname: string): string | null {
  if (
    pathname === "/projects" ||
    pathname === "/projects/" ||
    pathname === "/portfolio" ||
    pathname === "/portfolio/"
  )
    return CASE_STUDIES_PATH;
  if (pathname.startsWith("/portfolio/"))
    return CASE_STUDIES_PATH + pathname.slice("/portfolio".length);
  return null;
}

export const retiredProjectSlugs = [
  "queue-management-system",
  "printing-website",
  "scrap-pickup-booking",
  "movie-ticket-scaffold",
  "school-product-website",
  "hr-management-platform",
  "sales-calling-crm",
];
export const retiredPaths = retiredProjectSlugs.map(
  (slug) => `${CASE_STUDIES_PATH}/${slug}`,
);

// Established routes are short and fixed. Bound untrusted browser paths before
// React Router evaluates route-matching regular expressions.
export const MAX_PATHNAME_LENGTH = 1024;
export const isSupportedPathname = (pathname: string) =>
  pathname.length <= MAX_PATHNAME_LENGTH;
