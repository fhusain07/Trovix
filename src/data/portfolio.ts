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
    src?: string;
    alt?: string;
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
  businessContext?: string;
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
    title: "Trovix Campus — AI-Powered School Management Platform",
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
    businessContext:
      "Education operations for schools coordinating administration, teaching, fees and family communication.",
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
      src: "/images/architecture/school-management-platform.svg",
      alt: "Web and mobile clients connect through school permissions to a modular monolith and PostgreSQL",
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
    imageCaption: "",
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
    slug: "crm-marketing-automation",
    title: "Multi-Tenant CRM & Marketing Automation Platform",
    category: "CRM & Marketing Automation",
    type: "Team Project",
    section: "experience",
    engagementType: "Independent Contract Experience",
    displayOrder: 2,
    status: "Selected engineering experience",
    description:
      "A multi-tenant CRM and marketing platform connecting agency workspaces, customer communication, visual workflows and usage-based billing.",
    businessContext:
      "Agencies and service businesses managing customer relationships, communication and recurring automation across multiple accounts.",
    overview:
      "A multi-tenant SaaS platform brings agency and sub-account operations into one workspace. Customer records, shared communication, campaign automation and usage-based billing support connected business processes while preserving account boundaries.",
    cardSummary:
      "Agency teams need connected customer records, communication and repeatable follow-ups. A multi-tenant workspace combines CRM, visual automation and usage-based billing.",
    cardCapabilities: [
      "Multi-tenant SaaS",
      "Visual workflows",
      "Usage-based billing",
    ],
    challenge:
      "Agencies and businesses need to manage multiple customer accounts, automate repetitive communication workflows and control usage-based service costs without relying on disconnected applications.",
    solution:
      "A multi-tenant application connects customer records, shared communication, visual automation and usage-based billing. Agency and sub-account workspaces organize operational responsibilities.",
    features: [
      "Agency and sub-account administration with customer and lead management",
      "Visual workflow automation with conditions, scheduled actions and retries",
      "Shared inbox and WhatsApp, email and SMS integration workflows",
      "Campaign management and AI workflow integrations",
      "Credit and wallet management with usage-based billing",
      "Social publishing and reputation-management integration workflows",
    ],
    stack: [
      "ASP.NET Core / .NET 10",
      "React 19",
      "TypeScript",
      "PostgreSQL",
      "Redis",
      "AWS",
      "Hangfire",
      "SignalR",
      "React Flow",
      "Docker",
    ],
    architecture:
      "Modular SaaS architecture and hierarchical tenant boundaries use PostgreSQL Row-Level Security. Persistent workflows retain execution state across scheduled waits and retries. Background processing coordinates external work. Transactional credit reservations are settled or released according to task outcomes.",
    responsibilities: [],
    deliveryNote:
      "Previous independent contract engineering experience of Trovix’s technical leadership. Delivered within a team engagement; this was not a direct Trovix LLP client contract.",
    implementedOutcomes: [
      "Agency and sub-account workflows connect customer records with shared communication.",
      "Persistent workflow execution supports conditions, scheduled waits and retries.",
      "Credit reservation, settlement and release support usage-based accounting.",
    ],
    relatedServices: [
      "saas-development",
      "sales-management-software",
      "business-automation",
      "ai-integration",
      "whatsapp-business-platform",
      "custom-software-development",
    ],
    validation:
      "The engineering narrative is supported by implementation review. Production adoption, performance and measured business improvements are not asserted.",
    conceptualImage: {
      src: "/images/editorial/crm-automation-800.webp",
      srcSet:
        "/images/editorial/crm-automation-400.webp 400w, /images/editorial/crm-automation-800.webp 800w, /images/editorial/crm-automation-1600.webp 1600w",
      alt: "Conceptual illustration of customer intake, branching workflows, communication and follow-up",
      caption:
        "AI-generated conceptual illustration. Not an application screenshot, customer environment or deployment diagram.",
    },
    image: "/images/editorial/crm-automation-1600.webp",
    imageKind: "illustration",
    imageAlt:
      "Conceptual illustration of customer intake, branching workflows, communication and follow-up",
    imageCaption:
      "AI-generated conceptual illustration. Not an application screenshot, customer environment or deployment diagram.",
    accent: "gold",
    diagram: {
      title: "Tenant-aware workflows and communication",
      src: "/images/architecture/crm-marketing-automation.svg",
      alt: "Tenant-aware workflows and communication",
      layers: [
        {
          title: "Agency and sub-account workspace",
          detail: "Customer records / inbox / visual workflow editor",
        },
        {
          title: "Tenant-aware application services",
          detail: "Account context / access rules / workflow execution",
        },
        {
          title: "Background processing and adapters",
          detail:
            "Scheduled waits / retries / communication / usage accounting",
        },
        {
          title: "Data and execution state",
          detail:
            "PostgreSQL tenant policies / Redis / persisted workflow state",
        },
      ],
      caption:
        "Logical relationships between application responsibilities. This illustration does not describe a production deployment topology.",
    },
    publication: "approved",
    approval: {
      approvedBy: "Website owner — anonymized publication instruction",
      approvedAt: "2026-12-06",
      publicContentApproved: true,
    },
  },
  {
    slug: "ai-business-communication",
    title: "AI-Powered Business Communication Platform",
    category: "AI & Business Communication",
    type: "Team Project",
    section: "experience",
    engagementType: "Previous Professional Experience",
    displayOrder: 3,
    status: "Selected engineering experience",
    description:
      "A communication platform connecting browser telephony, external AI services, lead ingestion and customer workflows with human handoff.",
    businessContext:
      "Sales and support operations coordinating customer calls, incoming leads and automated communication with a human escalation path.",
    overview:
      "A business communication platform connects browser calling, lead intake and customer conversation workflows. External AI services support automated replies and agent interactions, with application-managed conversation state and handoff to a person when needed.",
    cardSummary:
      "Sales and support teams need calls, lead intake and follow-ups in one flow. Browser telephony and external AI integrations connect communication with customer records and human handoff.",
    cardCapabilities: [
      "SIP / WebRTC",
      "AI and human handoff",
      "Lead-source integrations",
    ],
    challenge:
      "Sales and support teams need to manage calls, capture leads from multiple sources, automate follow-ups and coordinate customer communication while preserving human support.",
    solution:
      "A connected application combines browser telephony, customer conversation state, lead ingestion and automated communication workflows, with external AI services and a human handoff path.",
    features: [
      "SIP/WebRTC browser calling with call lifecycle, transfer and conference controls",
      "External AI agent and LLM conversation integration with human handoff",
      "WhatsApp campaigns and interactive WhatsApp Flows",
      "Real-time communication updates",
      "Lead ingestion from websites, advertising and synchronized Google Sheets",
      "Payment and subscription workflows",
    ],
    stack: [
      "ASP.NET Core / .NET 8",
      "React",
      "TypeScript",
      "PostgreSQL",
      "SIP",
      "WebRTC",
      "Hangfire",
      "External LLM APIs",
      "WhatsApp Business API",
      "AWS",
    ],
    architecture:
      "SIP signaling is separate from WebRTC media communication. Application services persist conversation context, configure AI workflows and coordinate provider calls and human escalation. Lead ingestion maps advertising, website and spreadsheet data into CRM records. Webhooks and payment verification connect external outcomes to application workflows.",
    responsibilities: [],
    deliveryNote:
      "Previous team engineering experience of Trovix’s technical leadership. This study describes professional experience; it does not represent a direct Trovix LLP client contract or Trovix ownership of the platform.",
    implementedOutcomes: [
      "Browser call lifecycle and communication state are connected to customer workflows.",
      "Persisted conversation context supports external AI integration and human handoff.",
      "Lead adapters bring website, advertising and spreadsheet submissions into CRM records.",
    ],
    relatedServices: [
      "ai-integration",
      "sales-management-software",
      "business-automation",
      "whatsapp-business-platform",
      "meta-lead-ads",
      "web-application-development",
    ],
    validation:
      "The engineering narrative is supported by implementation review. Production adoption, performance and measured business improvements are not asserted.",
    conceptualImage: {
      src: "/images/editorial/business-communication-800.webp",
      srcSet:
        "/images/editorial/business-communication-400.webp 400w, /images/editorial/business-communication-800.webp 800w, /images/editorial/business-communication-1600.webp 1600w",
      alt: "Conceptual illustration of a voice conversation branching to human support and customer records",
      caption:
        "AI-generated conceptual illustration. Not an application screenshot, customer environment or deployment diagram.",
    },
    image: "/images/editorial/business-communication-1600.webp",
    imageKind: "illustration",
    imageAlt:
      "Conceptual illustration of a voice conversation branching to human support and customer records",
    imageCaption:
      "AI-generated conceptual illustration. Not an application screenshot, customer environment or deployment diagram.",
    accent: "gold",
    diagram: {
      title: "Communication, conversation state and handoff",
      src: "/images/architecture/ai-business-communication.svg",
      alt: "Communication, conversation state and handoff",
      layers: [
        {
          title: "Business communication workspace",
          detail:
            "Browser call controls / customer conversation / human handoff",
        },
        {
          title: "Application coordination",
          detail: "Conversation state / lead intake / AI service orchestration",
        },
        {
          title: "External communication adapters",
          detail: "SIP signaling / WebRTC media / LLM APIs / messaging",
        },
        {
          title: "Customer and background workflows",
          detail: "PostgreSQL records / scheduled work / provider callbacks",
        },
      ],
      caption:
        "Logical relationships between application responsibilities. This illustration does not describe a production deployment topology.",
    },
    publication: "approved",
    approval: {
      approvedBy: "Website owner — anonymized publication instruction",
      approvedAt: "2026-12-06",
      publicContentApproved: true,
    },
  },
  {
    slug: "crm-cloud-telephony",
    title: "CRM & Cloud Telephony Platform",
    category: "CRM & Cloud Telephony",
    type: "Team Project",
    section: "experience",
    engagementType: "Previous Professional Experience",
    displayOrder: 4,
    status: "Selected engineering experience",
    description:
      "An integrated CRM and cloud telephony platform connecting customer records, outbound calling, scheduled campaigns and invoice workflows.",
    businessContext:
      "Sales teams managing customer relationships, outbound outreach and communication history alongside imports, invoices and payments.",
    overview:
      "An integrated CRM workspace connects customer records to cloud calling and scheduled outreach. Communication history, configurable imports and invoice workflows help teams coordinate the work surrounding each customer interaction.",
    cardSummary:
      "Sales outreach depends on useful customer context. A CRM workspace links calling controls, scheduled campaigns, contact imports and invoice workflows.",
    cardCapabilities: [
      "Cloud calling",
      "Scheduled campaigns",
      "Contact and invoice workflows",
    ],
    challenge:
      "Sales teams require centralized customer records, outbound calling, communication history, automated campaigns and payment-related business workflows.",
    solution:
      "An integrated CRM and communication application connects customer engagement, calling operations, scheduled campaigns, imports and invoice workflows.",
    features: [
      "Customer/contact management and communication history",
      "Browser calling, outbound campaigns, power dialer workflows, conferences and transfers",
      "SMS/MMS and email integration",
      "Automated drip campaigns and scheduled processing",
      "Bulk contact import with field mapping",
      "Payment and invoice workflows",
    ],
    stack: [
      "ASP.NET Core / .NET 6",
      "React",
      "TypeScript",
      "SQL Server",
      "Entity Framework Core",
      "Twilio",
      "SignalR",
      "Hangfire",
      "WebRTC",
    ],
    architecture:
      "Cloud telephony integration links browser and provider call events with application state. Real-time updates keep the workspace informed, while scheduled background processing coordinates campaigns and follow-ups. Layered APIs organize CRM data access, configurable imports and third-party payment operations.",
    responsibilities: [],
    deliveryNote:
      "Previous team engineering experience of Trovix’s technical leadership. This study describes professional experience; it does not represent a direct Trovix LLP client contract or Trovix ownership of the platform.",
    implementedOutcomes: [
      "Customer records and call controls share a connected application workflow.",
      "Scheduled campaign processing supports planned outreach and follow-ups.",
      "Configurable field mapping supports bulk contact imports and skipped-record handling.",
    ],
    relatedServices: [
      "sales-management-software",
      "business-automation",
      "custom-software-development",
      "web-application-development",
    ],
    validation:
      "The engineering narrative is supported by implementation review. Production adoption, performance and measured business improvements are not asserted.",
    conceptualImage: {
      src: "/images/editorial/cloud-telephony-800.webp",
      srcSet:
        "/images/editorial/cloud-telephony-400.webp 400w, /images/editorial/cloud-telephony-800.webp 800w, /images/editorial/cloud-telephony-1600.webp 1600w",
      alt: "Conceptual illustration of customer records, a cloud exchange and business calling",
      caption:
        "AI-generated conceptual illustration. Not an application screenshot, customer environment or deployment diagram.",
    },
    image: "/images/editorial/cloud-telephony-1600.webp",
    imageKind: "illustration",
    imageAlt:
      "Conceptual illustration of customer records, a cloud exchange and business calling",
    imageCaption:
      "AI-generated conceptual illustration. Not an application screenshot, customer environment or deployment diagram.",
    accent: "gold",
    diagram: {
      title: "Customer records and cloud calling",
      src: "/images/architecture/crm-cloud-telephony.svg",
      alt: "Customer records and cloud calling",
      layers: [
        {
          title: "Sales workspace",
          detail: "Customer records / calling controls / campaign management",
        },
        {
          title: "Layered application APIs",
          detail: "CRM operations / imports / invoices / call event handling",
        },
        {
          title: "Integration and background processing",
          detail:
            "Telephony adapters / real-time updates / scheduled campaigns",
        },
        {
          title: "Data and external services",
          detail: "SQL Server / cloud telephony / messaging / payments",
        },
      ],
      caption:
        "Logical relationships between application responsibilities. This illustration does not describe a production deployment topology.",
    },
    publication: "approved",
    approval: {
      approvedBy: "Website owner — anonymized publication instruction",
      approvedAt: "2026-12-06",
      publicContentApproved: true,
    },
  },
  {
    slug: "enterprise-hr-management",
    title: "Microservices-Based Enterprise HR Management Platform",
    category: "Enterprise HR & Microservices",
    type: "Team Project",
    section: "experience",
    engagementType: "Enterprise Engineering Experience",
    displayOrder: 5,
    status: "Selected engineering experience",
    description:
      "An enterprise HR platform with microservices-oriented API boundaries for employee operations, recruitment, payroll, approvals and notifications.",
    businessContext:
      "Enterprise workforce operations spanning employee and manager self-service, recruitment, payroll and internal approvals.",
    overview:
      "An enterprise HR management platform separates employee, manager, recruitment, payroll and notification responsibilities across ASP.NET Core API applications. Web workspaces and asynchronous messaging connect everyday people operations without treating every business concern as one application layer.",
    cardSummary:
      "Enterprise HR spans employee records, recruitment, payroll and approvals. Separate API applications and asynchronous messaging organize these responsibilities across connected workspaces.",
    cardCapabilities: [
      "Service boundaries",
      "Asynchronous messaging",
      "Recruitment and HR workflows",
    ],
    challenge:
      "Organizations need to coordinate employee operations, recruitment, payroll, timesheets and approvals with clearly separated business responsibilities.",
    solution:
      "An enterprise HR application connects employee and manager workspaces to separate service applications and asynchronous communication patterns.",
    features: [
      "Employee and manager self-service",
      "Employee and organizational administration",
      "Recruitment, candidate evaluation and interview scheduling",
      "Weekly timesheets, reimbursement requests and managerial approvals",
      "Payroll management, notifications, roles and permissions",
    ],
    stack: [
      "ASP.NET Core",
      ".NET 8",
      "Next.js",
      "React",
      "TypeScript",
      "SQL Server",
      "Entity Framework Core",
      "RabbitMQ",
      "MassTransit",
      "Redis",
      "Azure Blob Storage",
      "Docker",
    ],
    architecture:
      "The audited solution contains six ASP.NET Core API applications: a central HRMS/gateway layer plus employee, manager, recruitment, payroll and notification applications. RabbitMQ/MassTransit supports asynchronous communication. Redis supports session and permission context. Shared data-access components are present; independent deployment, scaling and database-per-service are not established.",
    responsibilities: [],
    deliveryNote:
      "Previous team engineering experience of Trovix’s technical leadership. This study describes professional experience; it does not represent a direct Trovix LLP client contract or Trovix ownership of the platform.",
    implementedOutcomes: [
      "Separate API applications establish boundaries for employee, manager, recruitment, payroll and notification responsibilities.",
      "Recruitment, weekly timesheet aggregation and reimbursement approval workflows are implemented.",
      "RabbitMQ and MassTransit provide asynchronous communication between application responsibilities.",
    ],
    relatedServices: [
      "enterprise-application-development",
      "microservices-development",
      "business-automation",
      "custom-software-development",
      "web-application-development",
    ],
    validation:
      "The described service boundaries and selected workflows are supported by implementation review. Later feature completion is owner-reported and has not been independently reviewed. No production performance or deployment topology is asserted.",
    conceptualImage: {
      src: "/images/editorial/enterprise-hr-800.webp",
      srcSet:
        "/images/editorial/enterprise-hr-400.webp 400w, /images/editorial/enterprise-hr-800.webp 800w, /images/editorial/enterprise-hr-1600.webp 1600w",
      alt: "Conceptual illustration of enterprise departments connected through a message-routing channel",
      caption:
        "AI-generated conceptual illustration. Not an application screenshot, customer environment or deployment diagram.",
    },
    image: "/images/editorial/enterprise-hr-1600.webp",
    imageKind: "illustration",
    imageAlt:
      "Conceptual illustration of enterprise departments connected through a message-routing channel",
    imageCaption:
      "AI-generated conceptual illustration. Not an application screenshot, customer environment or deployment diagram.",
    accent: "gold",
    diagram: {
      title: "HR service boundaries and asynchronous messaging",
      src: "/images/architecture/enterprise-hr-management.svg",
      alt: "HR service boundaries and asynchronous messaging",
      layers: [
        {
          title: "Employee and manager workspaces",
          detail: "Next.js / React / TypeScript",
        },
        {
          title: "Central API and business API applications",
          detail: "Employee / manager / recruitment / payroll / notifications",
        },
        {
          title: "Asynchronous communication",
          detail: "RabbitMQ / MassTransit",
        },
        {
          title: "Shared infrastructure and data access",
          detail: "SQL Server / Redis / authorized object-storage adapters",
        },
      ],
      caption:
        "Logical application boundaries and messaging. Shared data access is present; independent deployment, independent scaling and a database per service are not established.",
    },
    publication: "approved",
    approval: {
      approvedBy: "Website owner — anonymized publication instruction",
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
export const primaryCaseStudies = projects.filter(
  (project) =>
    project.section === "product" || project.section === "experience",
);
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
