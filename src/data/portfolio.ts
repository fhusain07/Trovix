// Public editorial content only. Private drafts and permission records remain outside this checkout.
export interface Project {
  engagementType?:
    | "Trovix Product"
    | "Independent Contract Experience"
    | "Previous Professional Experience"
    | "Enterprise Engineering Experience";
  section?: "product" | "experience" | "additional";
  featured?: boolean;
  highlights?: string[];
  displayOrder?: number;
  relatedServices?: string[];
  engineeringCapabilities?: string[];
  integrations?: string[];
  reliability?: string[];
  availability?: string;
  availabilitySummary?: string;
  ai?: string;
  branding?: string;
  validation?: string;
  imageAlt?: string;
  coverSubtitle?: string;
  conceptualImage?: {
    src: string;
    srcSet: string;
    alt: string;
    caption: string;
  };
  cardSummary?: string;
  cardCapabilities?: string[];
  implementedOutcomes?: string[];
  diagram?: {
    title: string;
    layers: { title: string; detail: string }[];
    caption: string;
  };
  slug: string;
  title: string;
  category: string;
  type:
    | "Demo"
    | "Internal Product"
    | "Client Work"
    | "Team Project"
    | "Unclassified";
  status: string;
  description: string;
  challenge: string;
  solution: string;
  features: string[];
  stack: string[];
  architecture: string;
  responsibilities: string[];
  contributionNote?: string;
  contributionModel?:
    "Developed as part of a team" | "Team-based full-stack development";
  deliveryContext?: "Professional/team work" | "Delivered by Trovix";
  deliveryNote?: string;
  modules?: {
    name: string;
    description: string;
    features: string[];
    anchor?: string;
  }[];
  reviewNotes?: string[];
  image: string;
  imageKind?: "illustration" | "screenshot";
  imageCaption?: string;
  overview?: string;
  accent: string;
  results?: string[];
  client?: string;
  liveUrl?: string;
  repositoryUrl?: string;
  publication: "draft" | "anonymized-pending-approval" | "approved";
  evidence?: { label: string; url: string; note: string }[];
  approval?: {
    approvedBy: string;
    approvedAt: string;
    publicContentApproved: boolean;
  };
}

const approvedEntries: Project[] = [
  {
    slug: "school-management-platform",
    title: "Trovix Campus",
    cardSummary:
      "School teams need connected student, academic and fee records. A tenant-aware platform brings administration, family access and communication into a shared workflow.",
    cardCapabilities: [
      "School operations",
      "Permission-aware AI",
      "Web and mobile",
    ],
    conceptualImage: {
      src: "/images/editorial/campus-ecosystem-800.webp",
      srcSet:
        "/images/editorial/campus-ecosystem-400.webp 400w, /images/editorial/campus-ecosystem-800.webp 800w, /images/editorial/campus-ecosystem-1600.webp 1600w",
      alt: "Conceptual illustration of school operations connected to academic records and family communication",
      caption:
        "AI-generated conceptual illustration of a connected education ecosystem.",
    },
    implementedOutcomes: [
      "Connected admissions, attendance and fee workflows with school-level administration.",
      "Web and companion mobile access with role-aware records.",
      "A controlled read-only assistant for permitted school information; enablement depends on configuration.",
    ],
    availabilitySummary:
      "Web and companion mobile app. Features and rollout configuration vary by school.",
    category: "School ERP / Multi-tenant SaaS",
    type: "Internal Product",
    engagementType: "Trovix Product",
    section: "product",
    featured: true,
    highlights: [
      "Student records, attendance and academic administration",
      "School fees, receipts and financial reporting",
      "Permission-aware AI assistant with read-only tools",
      "White-label branding for school identity",
    ],
    displayOrder: 1,
    status: "Web platform with companion mobile app",
    description:
      "An AI-powered school management platform connecting academic, administrative, financial and communication workflows across web and mobile.",
    overview:
      "Trovix Campus is an independent SaaS product under Trovix LLP. It brings admissions, student and parent records, staff administration, attendance, fees and school communication into a shared platform with school-level administration and permission-aware access.",
    challenge:
      "School offices often work across spreadsheets, paper registers, messaging apps and separate fee records. Staff need connected information, while teachers and families need access to the records relevant to them.",
    solution:
      "A school workspace connects student registration and academic administration with attendance, published timetables, homework and fee workflows. Web and mobile clients share a tenant-aware backend. Schools can review relevant workflows and configuration in a demonstration before agreeing their rollout scope.",
    features: [
      "Admissions, registration, student records and linked-parent access",
      "Teacher and staff administration, attendance and academic workflows",
      "Timetables, published homework and configurable dashboards",
      "Fee collection, receipts, financial reports and reconciliation",
      "School-level administration with role-based and record-level access",
      "Notification workflows and WhatsApp integration",
    ],
    stack: [
      "ASP.NET Core / .NET 10",
      "C#",
      "React",
      "TypeScript",
      "React Native",
      "PostgreSQL",
      "EF Core",
      "Dapper",
      "DDD",
      "CQRS",
      "Azure Container Apps",
      "Azure Blob Storage",
      "Azure Key Vault",
      "Docker",
      "GitHub Actions",
    ],
    architecture:
      "An eight-module modular monolith separates academic, administrative, financial, communication and access responsibilities within one backend. Domain-Driven Design and CQRS organize business rules and application operations. PostgreSQL stores relational data; EF Core and Dapper support transactions and reads. React and React Native provide web and mobile interfaces. Azure services support container hosting, private object storage and secret management, with Docker and GitHub Actions supporting release validation.",
    engineeringCapabilities: [
      "Tenant-aware business workflows and school-level administration",
      "Payment idempotency and transactional financial posting",
      "Record-level file authorization and time-limited private-file access",
      "Controlled, read-only AI tool execution",
      "Automated release validation and database regression testing",
    ],
    responsibilities: [],
    availability:
      "A web platform and companion React Native app are available to review. Android access is linked from the product page. Feature availability, device support and rollout configuration are confirmed per school; web and mobile capabilities can differ.",
    ai: "The school assistant is designed to help authorized users check pending fees, find permitted student information, retrieve attendance or academic information, and navigate supported workflows. Its eight business tools use deterministic authorization and read-only controls. It does not cancel receipts or modify financial records. Enablement and supported workflows depend on the school's configuration and release.",
    branding:
      "White-label configuration supports a school's own name, logo and approved branding. Branding scope and app distribution requirements are discussed before rollout.",
    integrations: [
      "WhatsApp Cloud API for supported school communication workflows",
      "Payment gateway adapter for supported checkout workflows",
      "Azure Blob Storage for private documents",
    ],
    reliability: [
      "Payment replay handling and transactional posting address retry and concurrency risks.",
      "Tenant, role and owning-record checks govern access to private files before temporary links are issued.",
      "The assistant applies backend permission checks and read-only execution independently of model suggestions.",
    ],
    validation:
      "The implementation includes automated tests for financial workflows, access controls, assistant tools and module boundaries, with database-backed release checks. This describes engineering validation; current school configuration and end-to-end workflows should be reviewed in a demonstration.",
    diagram: {
      title: "How school workflows connect",
      layers: [
        {
          title: "Web and mobile",
          detail: "React school workspace / React Native companion app",
        },
        {
          title: "School context and permissions",
          detail:
            "Tenant-aware APIs / role and record access / controlled assistant tools",
        },
        {
          title: "Modular application",
          detail:
            "Academics / Administration / Payments / Communication / Examinations / HR / User Access / AI",
        },
        {
          title: "Data and documents",
          detail: "PostgreSQL / authorized access to private object storage",
        },
      ],
      caption:
        "Logical architecture illustration. The backend is a modular monolith; these modules are not independently deployed services.",
    },
    relatedServices: [
      "ai-integration",
      "enterprise-application-development",
      "custom-software-development",
      "saas-development",
      "school-management-system",
      "business-automation",
      "whatsapp-business-platform",
      "web-application-development",
    ],
    image: "/images/campus/dashboard-light.webp",
    imageKind: "screenshot",
    imageAlt:
      "Actual Trovix Campus dashboard components showing synthetic student, staff and attendance summaries",
    imageCaption:
      "Actual Campus components rendered with synthetic demo data. This is a component preview, not a live school deployment.",
    accent: "gold",
    liveUrl: "https://campus.trovixtech.com/",
    publication: "approved",
    approval: {
      approvedBy: "Website owner - owned-product brief",
      approvedAt: "2026-12-06",
      publicContentApproved: true,
    },
  },
  {
    title: "Product Catalogue API",
    cardSummary:
      "Catalogue records need consistent categories, flexible attributes and product imagery. Layered APIs organize these records and provide filtered queries for consuming applications.",
    cardCapabilities: [
      "Product data",
      "Flexible attributes",
      "Search and pagination",
    ],
    coverSubtitle: "Products / Categories / Attributes",
    category: "Backend Development",
    type: "Team Project",
    description:
      "A catalogue API for products, categories, flexible attributes, and product images.",
    overview:
      "The backend separates API, application, domain, and infrastructure code. MediatR handlers execute catalogue operations through Dapper and PostgreSQL. A storefront, checkout, and payments are outside the reviewed scope.",
    challenge:
      "Product records need consistent categories, flexible attributes and image associations, with filtered queries for consuming applications.",
    solution:
      "ASP.NET Core controllers dispatch commands and queries through MediatR to Dapper-backed PostgreSQL handlers.",
    features: [
      "Product create, update, list, detail, and delete endpoints",
      "Categories and flexible product attributes",
      "Product image uploads and thumbnail associations",
      "Filtered and paginated catalogue queries",
    ],
    stack: ["C#", ".NET 9", "MediatR", "Dapper", "PostgreSQL"],
    architecture:
      "ASP.NET Core controllers dispatch commands and queries through MediatR to Dapper-backed PostgreSQL handlers.",
    responsibilities: [],
    deliveryNote:
      "Previous team engineering work. This study does not establish a direct Trovix client engagement or product ownership.",
    accent: "blue",
    slug: "product-catalogue-backend",
    status: "Backend project",
    image: "",
    publication: "approved",
    approval: {
      approvedBy: "Website owner",
      approvedAt: "2026-10-17",
      publicContentApproved: true,
    },
    section: "additional",
    engagementType: "Enterprise Engineering Experience",
    displayOrder: 10,
    validation:
      "The scope is supported by source review. Runtime deployment, automated test results and production usage have not been verified.",
    relatedServices: [
      "custom-software-development",
      "web-application-development",
    ],
  },
  {
    title: "Membership & Workout API",
    cardSummary:
      "Membership operations need searchable member records and visibility into expiring plans. An application API connects member data, workouts and scheduled reminder processing.",
    cardCapabilities: [
      "Member records",
      "Plan tracking",
      "Scheduled processing",
    ],
    coverSubtitle: "Members / Plans / Workouts",
    category: "Backend Development",
    type: "Team Project",
    description:
      "A API for membership records, workouts, and scheduled expiry-reminder processing.",
    overview:
      "A .NET API stores client and workout records in PostgreSQL. A background worker identifies memberships nearing expiry and includes Firebase push-notification code; delivery has not been tested.",
    challenge:
      "Membership operations need searchable records, plan and expiry details, workout maintenance and a way to identify upcoming renewals.",
    solution:
      "ASP.NET Core controllers use an EF Core PostgreSQL context, with a registered background worker for reminder processing.",
    features: [
      "Search and manage member records",
      "Track membership plans, fees, and expiry dates",
      "Create, update, and remove workout records",
      "Expiry reminder worker and device-token registration",
    ],
    stack: [
      "C#",
      ".NET 9",
      "Entity Framework Core",
      "PostgreSQL",
      "Firebase Admin",
    ],
    architecture:
      "ASP.NET Core controllers use an EF Core PostgreSQL context, with a registered background worker for reminder processing.",
    responsibilities: [],
    deliveryNote:
      "Previous team engineering work. This study does not establish a direct Trovix client engagement or product ownership.",
    accent: "sage",
    slug: "membership-workout-backend",
    status: "Backend project",
    image: "",
    publication: "approved",
    approval: {
      approvedBy: "Website owner",
      approvedAt: "2026-10-17",
      publicContentApproved: true,
    },
    section: "additional",
    engagementType: "Enterprise Engineering Experience",
    displayOrder: 11,
    validation:
      "The scope is supported by source review. Runtime deployment, automated test results and production usage have not been verified.",
    relatedServices: ["custom-software-development", "business-automation"],
  },
];
export const isPublicProject = (project: Project) =>
  project.type !== "Unclassified" &&
  project.publication === "approved" &&
  project.approval?.publicContentApproved === true;
export const projects = approvedEntries
  .filter(isPublicProject)
  .sort((a, b) => (a.displayOrder ?? 100) - (b.displayOrder ?? 100));
export const products = projects.filter(
  (project) => project.section === "product",
);
export const engineeringExperience = projects.filter(
  (project) => project.section === "experience",
);
export const additionalWork = projects.filter(
  (project) => project.section === "additional",
);
export const featuredProjects = projects.filter((project) => project.featured);
export const caseStudies = projects;
export const experienceNotice =
  "Selected case studies include engineering experience from previous professional and independent engagements of our technical leadership. Each study identifies its engagement context.";
export const relatedProjects = (serviceSlug: string) =>
  projects.filter((project) => project.relatedServices?.includes(serviceSlug));
export const projectPath = (project: Project) =>
  `/case-studies/${project.slug}`;
