import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CalendarDays,
  Check,
  ChevronDown,
  ClipboardCheck,
  Download,
  GraduationCap,
  Mail,
  Maximize2,
  // MessageCircle,
  ReceiptText,
  Users,
} from "lucide-react";
import { Breadcrumbs, SectionHeading } from "@/components/shared/PageElements";
import { AmbientField } from "@/components/shared/AmbientField";
import { ProgressiveImage } from "@/components/shared/ProgressiveImage";
import { useTheme } from "@/contexts/ThemeContext";
import { campusLinks, site } from "@/data/site";
import { CampusMobileShowcase } from "@/components/campus/CampusMobileShowcase";

// Captured from unchanged sms components at b3886e1 using synthetic props.
// No school account, backend request, real student or customer data is used.
const previews = {
  dashboard: {
    title: "The school overview",
    alt: "Trovix Campus dashboard components showing synthetic student, staff and attendance summaries",
    width: 1240,
    height: 660,
  },
  fees: {
    title: "The linked-family fee view",
    alt: "Trovix Campus family fee components showing a synthetic student's payment summary and two outstanding fee items",
    width: 1240,
    height: 636,
  },
} as const;

function CampusScreen({
  view = "dashboard",
  priority = false,
}: {
  view?: keyof typeof previews;
  priority?: boolean;
}) {
  const { theme } = useTheme();
  const preview = previews[view];
  const src = `/images/campus/${view}-${theme}.webp`;
  const [isFullSizeOpen, setIsFullSizeOpen] = useState(false);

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
    <figure className={`campus-screen campus-screen--${view}`}>
      <div className="campus-screen-bar">
        <span className="campus-screen-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span>{preview.title}</span>
        <button
          type="button"
          onClick={() => setIsFullSizeOpen(true)}
          aria-label={`Open full-size preview: ${preview.title}`}
        >
          <Maximize2 size={15} aria-hidden="true" />
        </button>
      </div>
      <ProgressiveImage
        src={src}
        alt={preview.alt}
        width={preview.width}
        height={preview.height}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
      />
      <figcaption>Actual Campus components. Synthetic demo data.</figcaption>
      {isFullSizeOpen && (
        <div
          className="campus-fullsize"
          role="dialog"
          aria-modal="true"
          aria-label={preview.title}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setIsFullSizeOpen(false);
          }}
        >
          <button
            type="button"
            className="campus-fullsize-close"
            onClick={() => setIsFullSizeOpen(false)}
            aria-label="Close full-size preview"
          >
            Close
          </button>
          <img src={src} alt={preview.alt} />
        </div>
      )}
    </figure>
  );
}

const workflows = [
  {
    icon: GraduationCap,
    title: "Start with the student record",
    text: "Manage admission enquiries, student profiles and class placement in the selected academic year.",
    detail: "Enquiry → admission → student profile",
  },
  {
    icon: ClipboardCheck,
    title: "Keep the school day in view",
    text: "Work with class attendance, published homework and timetables, with access shaped by school permissions.",
    detail: "Class → attendance → published work",
  },
  {
    icon: ReceiptText,
    title: "Follow the fee workflow",
    text: "Connect fee setup and student ledgers with recorded collections, receipts and finance reports.",
    detail: "Fee setup → collection → reporting",
  },
  {
    icon: Users,
    title: "Give linked families a clearer view",
    text: "Let guardians view their linked children’s attendance, published homework and fee information.",
    detail: "Linked child → relevant school updates",
  },
];

const roles = [
  {
    title: "Owners & principals",
    text: "A school overview and finance reports to support everyday operational conversations.",
    points: [
      "Student and attendance summaries",
      "Fee collection and outstanding reports",
    ],
  },
  {
    title: "School office",
    text: "Connected records for the work between the first admission enquiry and the next fee receipt.",
    points: [
      "Admissions and student profiles",
      "Class, section and academic-year context",
    ],
  },
  {
    title: "Teachers",
    text: "Work with the classes and records your school has assigned and permitted you to access.",
    points: ["Class attendance workflows", "Homework and timetable views"],
  },
  {
    title: "Parents & guardians",
    text: "A relevant family view based on school-managed guardian links and granted access.",
    points: [
      "Linked children’s attendance and homework",
      "Student dues and recorded payment history",
    ],
  },
];

const faqs = [
  {
    question: "What is Trovix Campus?",
    answer:
      "Trovix Campus is web-based school management software by Trovix. It brings student records, admissions, class administration, attendance and fee workflows together with linked-family views. A demonstration is the best way to review the workflows relevant to your school.",
  },
  {
    question: "What can we explore in a school demo?",
    answer:
      "Ask to see student records and admissions, class attendance, fee setup and student ledgers, recorded collections and reports, published homework, timetables, or linked-family access. We’ll discuss the scope relevant to your school rather than assume every school needs the same setup.",
  },
  {
    question: "What can parents and guardians see?",
    answer:
      "Family views are based on the school’s persisted guardian links and the permissions it grants. They can include linked children’s attendance, published homework, fee dues and payment history. Optional actions depend on the school’s enabled permissions and configuration.",
  },
  {
    question: "Can we discuss our existing records and fee structure?",
    answer:
      "Yes. Tell us which records you use today and how your school manages fees. Import requirements, configuration, availability and implementation scope need to be reviewed for your school. Please don’t send student records or other sensitive data through a public enquiry.",
  },
  {
    question: "How do we find out about pricing?",
    answer:
      "Contact Trovix to discuss your school’s requirements and the relevant product scope. Pricing, setup responsibilities and any third-party service requirements should be confirmed directly; no public price plan is advertised here.",
  },
  {
    question: "Are these screenshots from a real school?",
    answer:
      "The web previews show actual Campus components rendered with synthetic data. Mobile previews are genuine app captures with personal details and financial figures replaced by fictional demo information. Neither set represents live customer records, performance results or evidence of a customer deployment.",
  },
];

export default function Campus() {
  const [preview, setPreview] = useState<keyof typeof previews>("dashboard");
  const demoEmail = `mailto:${site.email}?subject=${encodeURIComponent("Trovix Campus — school demo request")}&body=${encodeURIComponent("Hello Trovix,\n\nI’d like to discuss a Trovix Campus school demo.\n\nSchool name:\nCity:\nMy role:\nWorkflow we’d like to explore:\nPreferred way to contact me:\n")}`;
  return (
    <div className="campus-page">
      <section className="campus-hero">
        <AmbientField variant="contour" />
        <div className="container">
          <Breadcrumbs items={[{ label: "Trovix Campus" }]} />
          <div className="campus-hero-grid">
            <div className="campus-hero-copy">
              <p className="campus-product-label">
                <GraduationCap size={19} aria-hidden="true" /> Trovix Campus{" "}
                <span>By Trovix</span>
              </p>
              <h1>
                School records,
                <br />
                attendance and fees.
                <br />
                <span className="gold-text">Connected.</span>
              </h1>
              <p className="campus-hero-description">
                Bring your school’s everyday administrative workflows and
                linked-family updates into one connected school management
                experience.
              </p>
              <div className="campus-actions">
                <a
                  href={campusLinks.webLogin}
                  className="action action-primary"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Access Web Application (opens in a new tab)"
                >
                  Access Web Application{" "}
                  <ArrowUpRight size={17} aria-hidden="true" />
                </a>
                <a
                  href={campusLinks.androidApp}
                  className="action action-secondary"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Download Mobile App (opens in a new tab)"
                >
                  Download Mobile App <Download size={17} aria-hidden="true" />
                </a>
              </div>
              <div className="campus-hero-links">
                <a href="#school-demo" className="campus-explore">
                  Request a School Demo{" "}
                  <ArrowUpRight size={17} aria-hidden="true" />
                </a>
                <a href="#product" className="campus-explore">
                  Explore the product <ArrowDown size={16} aria-hidden="true" />
                </a>
              </div>
              <p className="campus-hero-note">
                School management software for the work between the classroom,
                the office and home.
              </p>
            </div>
            <div className="campus-hero-preview">
              <CampusScreen priority />
              <div className="campus-preview-foot">
                <span className="campus-status-dot" /> One school day. A more
                connected view.
              </div>
            </div>
          </div>
        </div>
      </section>

      <nav
        className="campus-section-nav container"
        aria-label="On this product page"
      >
        <span>Explore Campus</span>
        <a href="#product">The product</a>
        <a href="#workflows">Workflows</a>
        <a href="#fees">School fees</a>
        <a href="#mobile-app">Mobile app</a>
        <a href="#people">Your school community</a>
        <a href="#campus-faq">FAQs</a>
      </nav>

      <section
        id="product"
        className="container campus-section campus-introduction"
      >
        <div>
          <p className="eyebrow">
            <span /> A CONNECTED SCHOOL DAY
          </p>
          <h2>
            Less fragmented information.
            <br />
            <span className="gold-text">More context for every task.</span>
          </h2>
        </div>
        <div>
          <p>
            Trovix Campus is a web-based school management system by Trovix in
            Nagpur, India. It brings together the everyday work of keeping
            records in order, working with classes, following up fees and
            sharing relevant updates with linked families.
          </p>
          <p>
            Explore the school ERP workflows that matter to your team, with the
            academic year, student record and school permissions providing the
            context.
          </p>
        </div>
      </section>

      <section id="workflows" className="campus-workflow-band">
        <div className="container campus-section">
          <SectionHeading
            eyebrow="BUILT AROUND THE WORK"
            title="From the first record to the next update."
            description="A useful school administration system connects the steps, not just the screens."
          />
          <div className="campus-workflows">
            {workflows.map(({ icon: Icon, title, text, detail }, index) => (
              <article key={title} data-motion-reveal>
                <div className="campus-workflow-heading">
                  <Icon size={22} strokeWidth={1.6} aria-hidden="true" />
                  <span>0{index + 1}</span>
                </div>
                <h3>{title}</h3>
                <p>{text}</p>
                <span className="campus-workflow-detail">{detail}</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="container campus-section campus-look">
        <SectionHeading
          eyebrow="A CLOSER LOOK"
          title="The interface behind the everyday work."
          description="Explore two views from Campus. These are actual product components with synthetic data, not customer results."
        />
        <div
          className="campus-preview-controls"
          role="group"
          aria-label="Product preview"
        >
          <button
            type="button"
            aria-pressed={preview === "dashboard"}
            onClick={() => setPreview("dashboard")}
          >
            School overview
          </button>
          <button
            type="button"
            aria-pressed={preview === "fees"}
            onClick={() => setPreview("fees")}
          >
            Linked-family fees
          </button>
          <span>Use the expand icon for a full-size image.</span>
        </div>
        <div className="campus-large-preview" aria-live="polite">
          <CampusScreen view={preview} />
        </div>
      </section>

      <CampusMobileShowcase />

      <section id="fees" className="container campus-section campus-fees">
        <div className="campus-fees-copy">
          <p className="eyebrow">
            <span /> SCHOOL FEE MANAGEMENT
          </p>
          <h2>
            Follow a fee.
            <br />
            Keep the context.
          </h2>
          <p>
            From fee setup to a student’s ledger, recorded collection and
            receipt, Campus brings the fee workflow into view.
          </p>
          <p>
            Review outstanding balances, payment history and daily summaries
            without treating every figure as the same kind of total.
          </p>
          <a className="text-link" href="#school-demo">
            Discuss your school’s fee workflow{" "}
            <ArrowRight size={16} aria-hidden="true" />
          </a>
        </div>
        <ol className="campus-fee-steps">
          {[
            [
              "Set up",
              "Define fee types and structures, with the relevant concessions and fine rules.",
            ],
            [
              "Review the ledger",
              "See student fee items and balances in their academic-year context.",
            ],
            [
              "Record collection",
              "Work with recorded payments, allocations, receipts and payment history.",
            ],
            [
              "Inspect the reports",
              "Review outstanding fees, paid history and daily payment summaries.",
            ],
          ].map(([title, text], index) => (
            <li key={title}>
              <span>0{index + 1}</span>
              <div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </li>
          ))}
        </ol>
        <p className="campus-scope-note">
          Online payment options and other optional services depend on school
          permissions, configuration and service availability. Discuss the
          applicable setup in your demo.
        </p>
      </section>

      <section className="campus-essentials-band">
        <div className="container campus-essentials">
          <div>
            <p className="eyebrow">
              <span /> THE EVERYDAY ESSENTIALS
            </p>
            <h2>
              One product.
              <br />
              Relevant school workflows.
            </h2>
          </div>
          <dl>
            {[
              {
                icon: BookOpen,
                title: "Academic administration",
                text: "Classes, sections, subjects and academic-year placement.",
              },
              {
                icon: CalendarDays,
                title: "Timetable & homework",
                text: "Class schedules, published assignments and permitted submissions.",
              },
              {
                icon: Users,
                title: "Linked-family access",
                text: "Relevant child records and updates, based on the school’s guardian links.",
              },
            ].map(({ icon: Icon, title, text }) => (
              <div key={title}>
                <dt>
                  <Icon size={20} strokeWidth={1.6} aria-hidden="true" />
                  {title}
                </dt>
                <dd>{text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="people" className="container campus-section campus-people">
        <SectionHeading
          eyebrow="YOUR SCHOOL COMMUNITY"
          title="Different responsibilities. A connected experience."
          description="The office, teachers and linked families see the information relevant to their work and granted access."
        />
        <div className="campus-roles">
          {roles.map((role, index) => (
            <article key={role.title}>
              <span className="campus-role-number">0{index + 1}</span>
              <h3>{role.title}</h3>
              <p>{role.text}</p>
              <ul>
                {role.points.map((point) => (
                  <li key={point}>
                    <Check size={15} aria-hidden="true" />
                    {point}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section id="campus-faq" className="container campus-section campus-faq">
        <div>
          <p className="eyebrow">
            <span /> BEFORE WE TALK
          </p>
          <h2>
            A few useful
            <br />
            answers.
          </h2>
          <p>
            Have a question about your school’s workflow?{" "}
            <a className="inline-link" href="#school-demo">
              Let’s discuss it.
            </a>
          </p>
        </div>
        <div>
          {faqs.map(({ question, answer }) => (
            <details key={question} name="campus-faq">
              <summary>
                {question}
                <ChevronDown size={18} aria-hidden="true" />
              </summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section id="school-demo" className="container campus-demo">
        <AmbientField />
        <div>
          <p className="eyebrow">
            <span /> LET’S LOOK AT YOUR SCHOOL’S WORKFLOW
          </p>
          <h2>
            Your school has its own way of working.{" "}
            <br />
            <span className="gold-text">Let’s start there.</span>
          </h2>
          <p>
            Tell us your school’s name, your role and the workflow you’d like to
            explore. Start a conversation with Trovix about a relevant product
            demonstration.
          </p>
          <div className="campus-actions">
            <a
              href={campusLinks.webLogin}
              className="action action-primary"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Access Web Application (opens in a new tab)"
            >
              Access Web Application{" "}
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>
            <a
              href={campusLinks.androidApp}
              className="action action-secondary"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Download Android App (opens in a new tab)"
            >
              Download Android App <Download size={17} aria-hidden="true" />
            </a>
            <a
              href={demoEmail}
              className="action action-secondary"
              aria-label="Request a Demo by email"
            >
              <Mail size={17} aria-hidden="true" /> Request a Demo
            </a>
          </div>
          <p className="campus-contact-note">
            Email opens your mail application. Send your message to contact us.
            A demo is confirmed directly with Trovix.
          </p>
          <div className="campus-contact-links">
            {/* WhatsApp contact is disabled at the owner's request.
            <a
              href={site.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle size={15} aria-hidden="true" /> Talk on WhatsApp
            </a>
            */}
            <a href={`mailto:${site.email}`}>{site.email}</a>
            <Link to="/contact">
              Other ways to contact us{" "}
              <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
