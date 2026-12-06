import { site, services } from "./site";
import { projects, products, primaryCaseStudies } from "./portfolio";
import { retiredPaths, legacyCaseStudyRedirect } from "./routePolicy";
import { logoAssets } from "@/theme/logoAssets";
export interface PageMetadata {
  title: string;
  description: string;
  canonical: string;
  noindex?: boolean;
  image: string;
  imageAlt: string;
}
const basic = [
  [
    "/products",
    "Software Products | Trovix Campus School ERP | Trovix LLP",
    "Explore Trovix Campus, Trovix LLP's school management product. Review academic, fee, communication, AI assistant and white-label capabilities and request a demo.",
  ],
  [
    "/campus",
    "School Management Software | Trovix Campus",
    "Explore Trovix Campus for student records, attendance, school fees and linked family access. See the workflows and request a school-focused demo.",
  ],
  [
    "/",
    "Software Product Engineering & Technology Consulting | Trovix LLP",
    "Trovix LLP builds custom software, SaaS and enterprise applications, connected CRM systems and AI integrations. Product engineering and technology consulting from India.",
  ],
  [
    "/services",
    "Software Development Services | Trovix",
    "Explore custom software, SaaS, CRM, web applications, school management, business automation, WhatsApp, and Meta lead integrations.",
  ],
  [
    "/case-studies",
    "Engineering Case Studies | SaaS & Enterprise Software | Trovix LLP",
    "Explore business challenges, implemented capabilities and engineering approaches across Trovix Campus and authorized software engineering studies.",
  ],
  [
    "/about",
    "About Trovix LLP | Product Engineering Company in India",
    "Learn about Trovix LLP's software product engineering approach and leadership experience across SaaS, CRM, enterprise applications, AI integrations and cloud systems.",
  ],
  [
    "/technologies",
    "Engineering Capabilities | .NET, React & AI Integration | Trovix",
    "Explore backend, web, mobile, architecture, data, messaging, cloud and AI integration capabilities for custom business software.",
  ],
  [
    "/partners",
    "Agency Development Partnerships | Trovix",
    "Explore white-label development, project outsourcing, technical collaboration, and agency delivery partnerships with Trovix.",
  ],
  [
    "/contact",
    "Discuss Your Software Project | Contact Trovix",
    "Tell Trovix about your software project or business workflow. Contact info@trovixtech.com or prepare a detailed project inquiry.",
  ],
  [
    "/privacy-policy",
    "Privacy Policy | Trovix",
    "Read the existing Trovix privacy policy covering personal information, website use, software services, and data rights.",
  ],
  [
    "/terms",
    "Terms & Conditions | Trovix",
    "Read the existing Trovix terms of service for its website, software products, and development services.",
  ],
  [
    "/account-deletion",
    "Data Deletion Instructions | Trovix",
    "How to request deletion of your personal data associated with Trovix services and integrations.",
  ],
  [
    "/careers",
    "Careers & Expressions of Interest | Trovix",
    "Contact Trovix about engineering and design opportunities. Confirm current openings and engagement details directly.",
  ],
  [
    "/thank-you",
    "Contact Trovix | Start a Conversation",
    "Return to the contact form to discuss your software project with Trovix.",
  ],
  [
    "/404",
    "Page Not Found | Trovix",
    "The requested page is unavailable. Explore Trovix services or return to the homepage.",
  ],
] as const;
export const aliases: Record<string, string> = {
  "/projects": "/case-studies",
  "/portfolio": "/case-studies",
  ...Object.fromEntries(
    projects.map((project) => [
      "/portfolio/" + project.slug,
      "/case-studies/" + project.slug,
    ]),
  ),
  "/terms-of-service": "/terms",
  "/data-deletion": "/account-deletion",
  "/data-deletion-instructions": "/account-deletion",
};
export const publicPaths = [
  ...basic
    .filter(([path]) => !["/thank-you", "/404"].includes(path))
    .map(([path]) => path),
  ...services.map((service) => "/services/" + service.slug),
  ...projects.map((project) => "/case-studies/" + project.slug),
];
export const renderPaths = [
  ...publicPaths,
  ...Object.keys(aliases),
  ...retiredPaths,
  "/thank-you",
  "/404",
];
export function getPageMetadata(pathname: string): PageMetadata {
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  const canonicalPath = aliases[path] ?? legacyCaseStudyRedirect(path) ?? path;
  if (retiredPaths.includes(canonicalPath))
    return {
      title: "Case Study No Longer Available | Trovix",
      description:
        "This case study is no longer available. Explore current Trovix products and engineering studies or discuss your software requirements.",
      canonical: site.url + canonicalPath,
      noindex: true,
      image: site.url + "/branding/company/og-light.jpg",
      imageAlt: "Trovix software development",
    };
  const basicPage = basic.find(([key]) => key === canonicalPath);
  const service = services.find(
    (item) => "/services/" + item.slug === canonicalPath,
  );
  const project = projects.find(
    (item) => "/case-studies/" + item.slug === canonicalPath,
  );
  const noindex =
    path !== canonicalPath ||
    canonicalPath === "/thank-you" ||
    (!basicPage && !service && !project) ||
    canonicalPath === "/404";
  return {
    title: service
      ? service.title + " | Trovix"
      : project
        ? project.title +
          (project.type === "Demo" ? " · Design Study" : "") +
          " | Trovix"
        : (basicPage?.[1] ?? "Page Not Found | Trovix"),
    description:
      service?.description ??
      project?.description ??
      basicPage?.[2] ??
      "The requested page is unavailable. Explore Trovix services or return to the homepage.",
    canonical:
      site.url + (service || project || basicPage ? canonicalPath : "/404"),
    noindex,
    image:
      site.url +
      (canonicalPath === "/products"
        ? "/images/editorial/campus-ecosystem-social.webp"
        : canonicalPath === "/campus" || project?.section === "product"
          ? "/images/campus/social-card.png"
          : (project?.conceptualImage?.src ??
            "/branding/company/og-light.jpg")),
    imageAlt:
      canonicalPath === "/products"
        ? "Conceptual illustration of connected school operations for Trovix Campus"
        : canonicalPath === "/campus" || project?.section === "product"
          ? "Trovix Campus — school records, attendance and fees. Connected."
          : (project?.conceptualImage?.alt ??
            "Trovix — custom software, SaaS and automation."),
  };
}
export function getStructuredData(pathname: string) {
  const normalized =
    pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  const path =
    aliases[normalized] ?? legacyCaseStudyRedirect(normalized) ?? normalized;
  const service = services.find((item) => "/services/" + item.slug === path);
  const project = projects.find(
    (item) => "/case-studies/" + item.slug === path,
  );
  const organization = {
    "@type": "Organization",
    "@id": site.url + "/#organization",
    name: site.name,
    url: site.url,
    logo: new URL(logoAssets.wordmarkOnLight, site.url).href,
    email: site.email,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Nagpur",
      addressRegion: "Maharashtra",
      addressCountry: "IN",
    },
  };
  const graph: Record<string, unknown>[] = [organization];
  if (path === "/products" || path === "/case-studies")
    graph.push({
      "@type": "CollectionPage",
      name: path === "/products" ? "Trovix Products" : "Trovix Case Studies",
      url: site.url + path,
      mainEntity: {
        "@type": "ItemList",
        itemListElement: (path === "/products"
          ? products
          : primaryCaseStudies
        ).map((item, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: item.title,
          url:
            site.url +
            (path === "/products" ? "/campus" : "/case-studies/" + item.slug),
        })),
      },
    });
  if (path === "/campus")
    graph.push({
      "@type": "SoftwareApplication",
      "@id": site.url + "/campus#software",
      name: "Trovix Campus",
      url: site.url + "/campus",
      description: getPageMetadata("/campus").description,
      applicationCategory: "EducationalApplication",
      operatingSystem: "Web browser",
      publisher: { "@id": organization["@id"] },
      image: site.url + "/images/campus/social-card.png",
    });
  if (service)
    graph.push({
      "@type": "Service",
      name: service.title,
      description: service.description,
      url: site.url + path,
      provider: { "@id": organization["@id"] },
      serviceType: service.title,
    });
  if (project)
    graph.push({
      "@type": "CreativeWork",
      name: project.title,
      description:
        project.description +
        (project.type === "Demo"
          ? " Illustrative design study, not completed client work."
          : ""),
      url: site.url + path,
      image:
        site.url +
        (project.conceptualImage?.src ||
          project.image ||
          "/branding/company/og-light.jpg"),
      ...(project.section === "product"
        ? { about: { "@id": site.url + "/campus#software" } }
        : {}),
    });
  if (path !== "/" && path !== "/404") {
    const crumbs = [
      { "@type": "ListItem", position: 1, name: "Home", item: site.url + "/" },
    ];
    if (service || project)
      crumbs.push({
        "@type": "ListItem",
        position: 2,
        name: service ? "Services" : "Case Studies",
        item: site.url + (service ? "/services" : "/case-studies"),
      });
    crumbs.push({
      "@type": "ListItem",
      position: crumbs.length + 1,
      name:
        path === "/campus"
          ? "Trovix Campus"
          : (service?.title ??
            project?.title ??
            getPageMetadata(path).title.split(" | ")[0]),
      item: site.url + path,
    });
    graph.push({ "@type": "BreadcrumbList", itemListElement: crumbs });
  }
  return { "@context": "https://schema.org", "@graph": graph };
}
