export const site = {
  name: "Trovix",
  url: "https://www.trovixtech.com",
  email: "info@trovixtech.com",
  location: "Nagpur, Maharashtra, India",
  // WhatsApp contact is disabled at the owner's request.
  // whatsapp:
  //   "https://wa.me/918956121778?text=Hi%20Trovix%2C%20I%27d%20like%20to%20discuss%20a%20project.",
};

export const campusLinks = {
  webLogin: "https://campus.trovixtech.com/",
  androidApp: "https://play.google.com/store/apps/details?id=com.trovix.sms",
};

export const technologies = [
  {
    name: "React",
    mark: "Re",
    category: "Frontend",
    use: "Responsive interfaces for dashboards, portals, and web products.",
    application:
      "Reusable interface components and interactive business workflows.",
  },
  {
    name: "TypeScript",
    mark: "TS",
    category: "Frontend",
    use: "Typed application code that is easier to understand and maintain.",
    application:
      "Shared data contracts, safer refactoring, and reliable frontend features.",
  },
  {
    name: "Vite",
    mark: "Vi",
    category: "Frontend",
    use: "A streamlined development and production build workflow.",
    application: "Fast local iteration and optimized web application bundles.",
  },
  {
    name: ".NET Web API",
    mark: ".N",
    category: "Backend",
    use: "Business logic and APIs connecting interfaces with operational data.",
    application: "Role-based access, integrations, and application services.",
  },
  {
    name: "PostgreSQL",
    mark: "Pg",
    category: "Database",
    use: "Structured, relational storage for business information.",
    application:
      "Sales records, tenant data, reporting, and transactional workflows.",
  },
  {
    name: "Azure",
    mark: "Az",
    category: "Cloud & DevOps",
    use: "Cloud hosting and deployment environments for business applications.",
    application:
      "Application hosting, environment separation, and operational monitoring.",
  },
  {
    name: "Docker",
    mark: "Do",
    category: "Cloud & DevOps",
    use: "Consistent application environments from development to deployment.",
    application: "Containerized services and repeatable delivery workflows.",
  },
];

export const technologyGroups = [
  {
    title: "Backend",
    tools: ["C#", "ASP.NET Core / .NET", "EF Core", "Dapper"],
    description:
      "Business APIs, transactional workflows and application data access.",
  },
  {
    title: "Frontend",
    tools: ["React", "TypeScript", "Next.js", "Vite"],
    description:
      "Business workspaces, customer portals and maintainable web interfaces.",
  },
  {
    title: "Mobile",
    tools: ["React Native", "Expo"],
    description:
      "Companion mobile applications. Device support and release scope are agreed for each product.",
  },
  {
    title: "Architecture",
    tools: [
      "Modular Monolith",
      "Microservices-oriented systems",
      "Clean Architecture",
      "DDD",
      "CQRS",
      "API gateway patterns",
    ],
    description:
      "Module and service boundaries chosen around business responsibilities, deployment needs and maintenance costs.",
  },
  {
    title: "Databases and caching",
    tools: ["PostgreSQL", "SQL Server", "Redis"],
    description:
      "Relational business data, transaction handling, reporting and application caching.",
  },
  {
    title: "Messaging and background processing",
    tools: ["RabbitMQ", "MassTransit", "SignalR", "Hangfire"],
    description:
      "Asynchronous service communication, scheduled processing and real-time application updates.",
  },
  {
    title: "Cloud and delivery",
    tools: ["Azure", "AWS", "Docker", "GitHub Actions", "Nginx"],
    description:
      "Container packaging, automated validation, hosting and object-storage integrations.",
  },
  {
    title: "AI and business integrations",
    tools: [
      "LLM integration",
      "Controlled tool calling",
      "AI conversation workflows",
      "Telephony",
      "WhatsApp Cloud API",
      "Payment gateways",
      "Email services",
      "OAuth",
    ],
    description:
      "Practical business assistants and connected workflows with permission checks, human handoff and usage controls where appropriate.",
  },
];

export interface Service {
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  headline: string;
  problems: string[];
  features: string[];
  stack: string[];
  industries: string[];
  approach: string;
  faqs: { question: string; answer: string }[];
}

const commonFAQs = [
  {
    question: "How are scope, budget, and timeline agreed?",
    answer:
      "We start with your workflows, users, and priorities. The proposal defines scope, milestones, dependencies, and an estimated schedule. Pricing and availability are confirmed for each engagement.",
  },
  {
    question: "Can you work with an existing system?",
    answer:
      "We can assess existing code, APIs, and data before recommending an integration, a phased improvement, or a new application. Access and technical constraints are reviewed during discovery.",
  },
  {
    question: "What happens after launch?",
    answer:
      "We discuss maintenance, handover, monitoring, and future improvements during scoping. Support coverage and responsibilities are documented in the project agreement.",
  },
];

export const services: Service[] = [
  {
    slug: "custom-software-development",
    title: "Custom Software Development",
    shortTitle: "Custom software",
    description:
      "Purpose-built systems for the way your business actually works.",
    headline: "Your workflow. Your software.",
    problems: [
      "Disconnected tools make it hard to see the whole operation.",
      "Spreadsheets cannot reliably manage permissions and complex workflows.",
      "Generic software forces teams to work around the product.",
    ],
    features: [
      "Workflow mapping and requirements",
      "Role-based dashboards and permissions",
      "Operational reporting",
      "Third-party API integrations",
      "Data migration planning",
      "Documented APIs and handover",
    ],
    stack: ["React", "TypeScript", ".NET Web API", "PostgreSQL", "Azure"],
    industries: [
      "Service businesses",
      "Operations teams",
      "Agencies",
      "Growing enterprises",
    ],
    approach:
      "Map the current process, identify the smallest useful release, and build in reviewable milestones. Validate with the people who will use the software before deployment.",
    faqs: commonFAQs,
  },
  {
    slug: "saas-development",
    title: "SaaS Application Development",
    shortTitle: "SaaS applications",
    description:
      "Turn a validated product idea into a focused, maintainable SaaS platform.",
    headline: "From product idea to a platform built to evolve.",
    problems: [
      "The first release needs focus without limiting future growth.",
      "Tenant data and permissions need deliberate boundaries.",
      "Product operations need visibility across customer accounts.",
    ],
    features: [
      "MVP scoping and product workflows",
      "Multi-tenant architecture planning",
      "User onboarding and access roles",
      "Subscription workflow integrations",
      "Product and administration dashboards",
      "API-first application design",
    ],
    stack: [
      "React",
      "TypeScript",
      ".NET Web API",
      "PostgreSQL",
      "Azure",
      "Docker",
    ],
    industries: [
      "B2B startups",
      "Agencies",
      "Service platforms",
      "Vertical software businesses",
    ],
    approach:
      "Prioritize core user needs, define tenancy and access rules, and review a working product at each milestone. Hosting and billing choices follow the actual business model.",
    faqs: commonFAQs,
  },
  {
    slug: "sales-management-software",
    title: "CRM & Sales Management Systems",
    shortTitle: "CRM & sales systems",
    description:
      "Keep leads, conversations, follow-ups, and your pipeline in one place.",
    headline: "A clearer pipeline. A better way to sell.",
    problems: [
      "Leads are scattered across spreadsheets and inboxes.",
      "Follow-ups depend on individual memory.",
      "Managers lack a consistent view of pipeline activity.",
    ],
    features: [
      "Lead capture and assignment",
      "Configurable sales stages",
      "Tasks, notes, and follow-up reminders",
      "Role and branch access",
      "Sales activity reporting",
      "WhatsApp and Meta lead integration planning",
    ],
    stack: ["React", "TypeScript", ".NET Web API", "PostgreSQL", "Azure"],
    industries: [
      "Sales teams",
      "Distributors",
      "Service businesses",
      "Agencies",
    ],
    approach:
      "Model your sales process first, then build stages, ownership rules, and reporting around it. Review imports and integrations against real sample data.",
    faqs: commonFAQs,
  },
  {
    slug: "web-application-development",
    title: "Web Application Development",
    shortTitle: "Web applications",
    description:
      "Fast, accessible web applications with dependable backend foundations.",
    headline: "Complex operations. Considered interfaces.",
    problems: [
      "Customers and teams need access across devices.",
      "Slow, confusing interfaces make everyday tasks harder.",
      "Business rules need a secure and maintainable API layer.",
    ],
    features: [
      "Responsive React interfaces",
      "Accessible component design",
      "REST APIs and business logic",
      "Authentication and authorization planning",
      "Customer and administration portals",
      "Performance and deployment reviews",
    ],
    stack: ["React", "TypeScript", "Vite", ".NET Web API", "PostgreSQL"],
    industries: [
      "B2B businesses",
      "Customer service teams",
      "Education",
      "Digital agencies",
    ],
    approach:
      "Prototype important user journeys, establish API contracts, and deliver complete features in stages. Test the experience on mobile and desktop before handover.",
    faqs: commonFAQs,
  },
  {
    slug: "school-management-system",
    title: "School Management Systems",
    shortTitle: "School management",
    description:
      "Connect academic and administrative workflows in a purpose-built portal.",
    headline: "Less administration. More room for education.",
    problems: [
      "Student information lives in separate registers and files.",
      "Attendance and fee tracking require repeated manual work.",
      "Staff and administrators need different levels of access.",
    ],
    features: [
      "Student records and admissions",
      "Class and attendance workflows",
      "Fee records and payment tracking",
      "Exam and result management",
      "Staff administration and permissions",
      "Parent communication workflow planning",
    ],
    stack: ["React", "TypeScript", ".NET Web API", "PostgreSQL"],
    industries: ["Schools", "Training institutes", "Education administrators"],
    approach:
      "Review academic calendars, roles, and administrative rules with the institution. Plan data migration and pilot the core workflows before a wider rollout.",
    faqs: commonFAQs,
  },
  {
    slug: "business-automation",
    title: "Business Process Automation",
    shortTitle: "Business automation",
    description:
      "Connect your systems and take repetitive steps out of everyday work.",
    headline: "Let your systems do the repetitive work.",
    problems: [
      "Teams copy the same information between systems.",
      "Routine approvals and reminders are easily missed.",
      "Failures in background workflows are hard to diagnose.",
    ],
    features: [
      "Workflow and trigger mapping",
      "Lead intake automation",
      "Notification and reminder workflows",
      "Approval and routing rules",
      "API connections and data synchronization",
      "Audit logs, retries, and error visibility",
    ],
    stack: [".NET Web API", "PostgreSQL", "React", "Azure", "Docker"],
    industries: [
      "Operations teams",
      "Sales teams",
      "Agencies",
      "Service businesses",
    ],
    approach:
      "Identify repetitive tasks and their exceptions, agree on human checkpoints, and connect systems through documented APIs. Include failure handling and monitoring in the design.",
    faqs: commonFAQs,
  },
  {
    slug: "whatsapp-business-platform",
    title: "WhatsApp Business Platform Integration",
    shortTitle: "WhatsApp integrations",
    description:
      "Bring customer messaging into your CRM and operational workflows.",
    headline: "Customer conversations, connected to your business.",
    problems: [
      "Customer messages are disconnected from sales records.",
      "Routine updates are sent manually.",
      "Messaging permissions and platform requirements need careful handling.",
    ],
    features: [
      "Official platform API integration",
      "Messaging webhook handling",
      "Approved template workflows",
      "CRM conversation linking",
      "Consent and opt-out workflow design",
      "Delivery status and failure tracking",
    ],
    stack: [".NET Web API", "PostgreSQL", "React", "Azure"],
    industries: [
      "Customer support teams",
      "Sales teams",
      "Service businesses",
      "Education",
    ],
    approach:
      "Review account eligibility, consent, and template requirements first. Connect messaging events with your application and test delivery handling. Platform approval, policies, and fees remain subject to Meta.",
    faqs: [
      {
        question: "Do you guarantee WhatsApp account or template approval?",
        answer:
          "No. Meta controls account eligibility, template review, messaging policies, and platform fees. We scope integration work around the current account status and applicable platform requirements.",
      },
      ...commonFAQs,
    ],
  },
  {
    slug: "meta-lead-ads",
    title: "Meta Lead Ads Integration",
    shortTitle: "Meta lead integrations",
    description:
      "Connect Facebook and Instagram lead forms with your sales workflow.",
    headline: "From lead form to the right next step.",
    problems: [
      "Lead exports delay follow-up.",
      "Manual imports create duplicate records.",
      "Campaign data is lost when leads move into a CRM.",
    ],
    features: [
      "Lead webhook integration",
      "Field mapping and validation",
      "Duplicate detection rules",
      "Lead assignment workflows",
      "Source and campaign attribution",
      "Retry handling and integration logs",
    ],
    stack: [".NET Web API", "PostgreSQL", "React", "Azure"],
    industries: ["Marketing agencies", "Sales teams", "Service businesses"],
    approach:
      "Map ad-form fields to your CRM, review permissions and app access, and test lead delivery end to end. Platform access and app review depend on Meta and the connected business account.",
    faqs: commonFAQs,
  },
  {
    slug: "ai-integration",
    title: "AI Integration",
    shortTitle: "AI integration",
    headline: "Connect AI to useful business workflows.",
    description:
      "Business assistants, customer conversation workflows and permission-aware application integrations with clear human and system boundaries.",
    problems: [
      "A useful assistant needs authorized business information, rather than unrestricted access to application data.",
      "Automated customer conversations need context, predictable escalation and a path back to a person.",
      "Provider usage, failure handling and feature quality need to be visible before wider rollout.",
    ],
    features: [
      "Business assistant and conversation workflow scoping",
      "External model provider API integration",
      "Permission-aware information retrieval and controlled tool calling",
      "Conversation context and human handoff",
      "Usage budgets, credit accounting and provider failure handling",
      "Evaluation scenarios, regression checks and staged enablement",
    ],
    stack: [
      "ASP.NET Core",
      "React",
      "TypeScript",
      "PostgreSQL",
      "External LLM APIs",
    ],
    industries: [
      "Business software",
      "Customer support",
      "Education",
      "CRM and communication platforms",
    ],
    approach:
      "Start with a bounded business task and identify which data and actions the assistant may access. Keep authorization in deterministic backend code, define when a person takes over, and test ordinary, ambiguous and denied requests. Review provider data handling, cost limits and failure behavior before agreeing rollout. Model integration does not imply training an original model.",
    faqs: [
      {
        question: "Can AI access all of our business records?",
        answer:
          "Access should follow the signed-in user, tenant, record permissions and the agreed data scope. We discuss permitted reads and actions explicitly; a model does not grant authorization.",
      },
      {
        question: "How do you validate an AI feature?",
        answer:
          "We define representative tasks, denied requests, ambiguous inputs, provider failures and escalation scenarios. Technical regression checks support a staged review; they do not guarantee answer accuracy for every input.",
      },
    ],
  },
  {
    slug: "enterprise-application-development",
    title: "Enterprise Application Development",
    shortTitle: "Enterprise applications",
    headline: "Connect operational workflows across your organization.",
    description:
      "Business applications for employee, finance, administration and approval workflows, with clear access roles and integration boundaries.",
    problems: [
      "Departments maintain related information in separate tools and duplicate operational records.",
      "Employee, manager and administrator access needs different scopes and approval responsibilities.",
      "Existing systems and data constrain how a new application can be introduced.",
    ],
    features: [
      "Business process and domain mapping",
      "Employee, manager and administration workspaces",
      "Role-based and record-level access design",
      "Approval workflows, reporting and document handling",
      "API integration and phased data migration planning",
      "Release validation, handover and maintenance planning",
    ],
    stack: [
      "ASP.NET Core",
      "React",
      "Next.js",
      "TypeScript",
      "PostgreSQL",
      "SQL Server",
      "Azure",
    ],
    industries: [
      "People operations",
      "Education",
      "Finance and administration",
      "Multi-department organizations",
    ],
    approach:
      "Map the people, records, decisions and approvals in the workflow before choosing application boundaries. Design roles and integration contracts, agree a migration approach, and deliver a focused release that can be reviewed by the people doing the work. Compliance, support and deployment responsibilities are scoped for the organization rather than assumed from a technology choice.",
    faqs: [
      {
        question: "Can an enterprise application work with existing software?",
        answer:
          "We assess available APIs, authentication, data quality and operational dependencies. A phased integration can preserve established systems while introducing a new workflow.",
      },
      {
        question: "Does enterprise software always require microservices?",
        answer:
          "No. A modular application can be appropriate when local transactions and simpler operations matter. Separate services are considered when business boundaries and deployment needs justify the additional complexity.",
      },
    ],
  },
  {
    slug: "microservices-development",
    title: "Microservices & Backend Development",
    shortTitle: "Microservices and backend",
    headline: "Design backend boundaries around business responsibilities.",
    description:
      "Modular APIs, service-oriented systems and asynchronous workflows designed for maintainability and the operating needs of your software.",
    problems: [
      "Application responsibilities become difficult to change when business logic and data contracts are tightly coupled.",
      "Cross-service workflows need explicit failure, retry and consistency decisions.",
      "A distributed deployment can add operational cost without solving the actual product problem.",
    ],
    features: [
      "Domain and service boundary assessment",
      "ASP.NET Core API and modular backend development",
      "Gateway and identity integration patterns",
      "RabbitMQ and MassTransit asynchronous messaging",
      "Background processing, retries and idempotency design",
      "Integration testing, observability and deployment planning",
    ],
    stack: [
      "ASP.NET Core",
      "C#",
      "RabbitMQ",
      "MassTransit",
      "Redis",
      "PostgreSQL",
      "SQL Server",
      "Docker",
    ],
    industries: [
      "SaaS platforms",
      "Enterprise workflows",
      "Communication systems",
      "Integration-heavy business applications",
    ],
    approach:
      "Compare a modular monolith with separate services against the actual ownership, transaction and deployment requirements. Define contracts, identity propagation, message delivery expectations and failure recovery before splitting responsibilities. Database ownership, independent deployment and scaling are design decisions to validate, not automatic benefits of using a message broker.",
    faqs: [
      {
        question: "Can you improve an existing backend incrementally?",
        answer:
          "We can assess application boundaries, introduce clearer contracts and isolate selected workflows before considering a broader service split. The migration plan follows current risk and maintenance needs.",
      },
      {
        question: "How are asynchronous workflows tested?",
        answer:
          "We discuss duplicate delivery, out-of-order events, unavailable dependencies and recovery. Tests should cover business state transitions and integration contracts as well as the successful path.",
      },
    ],
  },
];

export const process = [
  [
    "Discovery",
    "Understand your business, users, and the problem worth solving.",
  ],
  [
    "Requirement analysis",
    "Map workflows, constraints, integrations, and priorities.",
  ],
  [
    "Planning & proposal",
    "Agree on scope, milestones, responsibilities, and estimates.",
  ],
  ["UI/UX design", "Make key journeys tangible before development begins."],
  ["Development", "Build in focused increments with regular demonstrations."],
  [
    "Testing & quality assurance",
    "Review functionality, accessibility, and critical user paths.",
  ],
  [
    "Deployment",
    "Prepare environments, release checks, and a considered handover.",
  ],
  [
    "Support & maintenance",
    "Plan monitoring, maintenance, and the next improvements.",
  ],
];

export const differentiators = [
  [
    "Built around your business",
    "Software shaped by your workflows, users, and priorities.",
  ],
  [
    "Direct technical communication",
    "Work through decisions with the people building your product.",
  ],
  [
    "Architecture that can evolve",
    "Clear boundaries, documented APIs, and maintainable foundations.",
  ],
  [
    "A visible development process",
    "Agreed milestones, regular reviews, and clear next steps.",
  ],
  [
    "A plan beyond launch",
    "Discuss handover, maintenance, and ongoing support from the start.",
  ],
];

export const partnershipModels = [
  "White-label Development",
  "Project-Based Outsourcing",
  "Dedicated Development Support",
  "Joint Project Execution",
  "Technical Collaboration",
  "Long-Term Agency Partnerships",
];
