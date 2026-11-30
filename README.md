# Trovix website

React 19 + TypeScript + Vite + React Router, retaining the existing Tailwind theme and Trovix gold/charcoal branding.

## Campus product page

`/campus` uses the same client/server route maps, theme, metadata and prerender pipeline as the company pages. Its page and route-scoped styles live in `src/pages/Campus.tsx` and `src/styles/campus.css`. It presents student/admission records, class administration, attendance, fees, published homework/timetables and linked-family views. It makes no pricing, customer, certification, guaranteed-service or prototype-module claims.

`public/images/campus/{dashboard,fees}-{light,dark}.webp` are captures of unchanged `sms` UI components at `b3886e1`, rendered with synthetic props in an isolated local harness. Dashboard captures use `DashboardWorkspace`/`DashboardGreeting`; family fee captures use `GuardianPaymentMetrics`/`GuardianOutstandingLedger`. The harness blocked all external and API requests and used no school accounts. These are component previews, not screenshots of a live school deployment or evidence of backend acceptance. The page labels the demo data and offers full-size images. Keep future replacements synthetic and source-accurate; never publish operational school captures.

Campus destinations are centralized in `campusLinks` in `src/data/site.ts`: web access uses `https://campus.trovixtech.com/` and Android downloads use `https://play.google.com/store/apps/details?id=com.trovix.sms`. Only the Campus page body contains these links: its hero actions, mobile showcase download button and final contact-section actions open the destinations in a new tab with `noopener noreferrer`. There are no automatic redirects. The shared company header, mobile navigation and footer retain their existing company links.

The hero's demo link opens the page's existing contact section. Request a Demo prepares a Campus-specific email in the visitor's mail application; WhatsApp uses the existing company contact. The visitor must send the message, and a demo is confirmed directly. No additional form, lead backend or tracking was introduced.

The mobile showcase is implemented in `src/components/campus/CampusMobileShowcase.tsx`, with its reviewed asset inventory in `src/data/campusMobile.ts`. Fourteen 720×1600 lossless PNGs in `public/images/campus/mobile/` cover eight views across Dashboard, Attendance, Fees, Homework, Timetable and Student Profile. Twelve captures are identifiable family views, one is staff attendance, and the profile capture does not identify a specific signed-in role. Only supplied light/dark captures are offered; missing themes are never synthesized. The genuine unpublished timetable and existing attendance/homework states remain unchanged. Captures represent different moments, not one synchronized session.

The supplied originals were moved intact from `public/images/campus/demo screen shorts/` to the ignored, private `.trovix-review/campus-mobile/originals/demo screen shorts/` folder so Vite cannot copy real-data images into a public build. SHA-256 checks verify all fourteen originals are unchanged. Built-in image editing provided fictional replacement text; only approved text/status-bar regions were composited back onto the originals, retaining original pixels elsewhere. Private edit plans, source mappings, OCR reviews and pixel-comparison results stay in `.trovix-review/campus-mobile/`. Do not move these originals or audit files into `public`, imports or tracked source.

The demo family uses Maya Anika Shah, Arjun Shah, Aarav Shah and Anika Shah; staff attendance also uses Nila Anika Mehta and Kabir Rao. Admission identifiers, personal dates, school identity, parent contact details, initials, financial figures and personal status-bar notifications were sanitized. The phone number is deliberately non-working. Related fee captures use ₹9,600 due, ₹6,400 overdue, ₹8,000 recorded paid, ₹800 per visible item and ₹4,000 for five selected items. Only the `V2` suffix was removed from timetable headings; no lessons or successful payments were invented. OCR is a supplemental check; every published capture also requires visual review. Future screenshots must pass the same privacy review before being added to the public inventory.

The `/campus` title/description/canonical, social card and application/breadcrumb schema use the existing metadata builder. Its URL is included in the generated sitemap; robots rules already allow public content. Software schema deliberately omits prices, offers and reviews; no rich-result eligibility or ranking is claimed.

Search Console ownership cannot be inferred from source. The analytics helper still has its existing placeholder ID; no GA4/GTM/Ads account or ID was added. After a separately authorized deployment, the owner should open the existing Search Console property, or add a Domain property for `trovixtech.com` and verify the Google-provided DNS record through the domain provider. Then submit `https://www.trovixtech.com/sitemap.xml` and inspect `https://www.trovixtech.com/campus` using URL Inspection. See [Google's ownership verification instructions](https://support.google.com/webmasters/answer/9008080?hl=en). No Google account settings were changed.

## Local development

Use Node.js 22.18+ (Node 24 was used for verification) and the existing Yarn lockfile. Dependencies are already installed in this checkout.

```sh
npm run dev
npm run lint
npm run typecheck
npm run build
npm test
npm run preview
```

The development and build scripts explicitly select the existing `vite.config.ts` because an ignored, older `vite.config.js` may exist locally. No hosting configuration or production environment was changed.

The build renders 35 HTML pages, including ten approved portfolio case studies, using the existing React routes, then adds page metadata, JSON-LD, and a sitemap. Existing URLs remain available; legacy aliases canonicalize to the primary route. The local preview serves each generated route directly. Hosting should serve generated files before the existing SPA fallback. Unknown-path HTTP status behavior depends on the unchanged hosting configuration.

## Content and approval

- `src/data/site.ts`: company contact details, eight services, technologies, and process.
- `src/data/portfolio.ts`: typed portfolio schema and explicitly approved public entries.
- `src/data/metadata.ts`: route metadata, canonical URLs, sitemap scope, and schema.
- `/__review/portfolio`: development-only draft review, excluded from production.
- `.trovix-review/`: ignored local repository inventory, private drafts, illustrations, and QA evidence.

The website owner approved ten sanitized public portfolio summaries on 2026-10-17. The original source audits and review records remain private. Entries stay brief: summary, key features, core stack, and team contribution. The academic queue screenshot is public; the operational school screenshot remains private. Missing images show a text placeholder. Concept/demo studies are hidden. Team participation is user-confirmed across authorized repositories, independently of commit identities. Direct Trovix delivery, client IP ownership, confidentiality, and publication permission remain separate.

The original eleven repository reviews are supplemented by nine local repositories grouped into four additional drafts. Related components share one project; duplicate checkouts, libraries, and tests do not add portfolio entries. Eligible source inventories and detailed evidence remain in the private audit. Authenticated GitHub discovery is still unavailable, so this is not a complete account-wide inventory. See [portfolio workflow](docs/portfolio-workflow.md).

## Inquiry forms

No working form backend was configured in the original project. By default, both forms validate input and prepare an email draft; the visitor must open and send it from their email application. Nothing is silently submitted or reported as delivered.

`.env.example` documents the optional public `VITE_INQUIRY_ENDPOINT`. Use an approved Formspree URL or a same-origin `/api/` handler. A configured handler must validate fields, enforce rate limits/spam protection, restrict request size, handle personal information appropriately, and return JSON `{"ok":true}` or `{"success":true}` only after acceptance. A 200 HTML fallback or negative acknowledgement is treated as an error. Client validation and the honeypot are not substitutes for server protections.

No API key is required or stored in the client. Never put credentials in `VITE_` variables. No production endpoint or environment secret was modified.

## Browser verification

Browser checks use an isolated, ignored QA installation, without adding runtime dependencies:

```sh
npm install --prefix node_modules/.cache/trovix-qa --no-save --package-lock=false playwright @axe-core/playwright
node scripts/browser-check.mjs
```

The browser script expects the development server at `127.0.0.1:5173` and installed Chrome. It checks 11 routes across five viewport sizes, navigation, keyboard behavior, draft filters, email fallback, runtime errors, and WCAG A/AA rules through axe. It also exports the original SVG social card as `public/og-image.png`.

`scripts/form-check.mjs` expects production preview on port 4173 and a second local Vite process on port 5174 with the process-local test endpoint `VITE_INQUIRY_ENDPOINT=/api/inquiry-test`. It intercepts every inquiry request and verifies accepted responses, error states, HTML fallbacks, negative acknowledgements, and spam handling. It also checks production navigation, hydration, and content with JavaScript disabled. No test inquiries are sent externally.

Original draft illustrations can be regenerated with `node scripts/create-visuals.mjs`. Phase reports and verification limits are recorded in [upgrade progress](docs/upgrade-progress.md).

Publication and push were explicitly authorized on 2026-10-17. The existing GitHub main branch is connected to Vercel production. Public portfolio: `https://www.trovixtech.com/portfolio`. `/__review/portfolio` is development-only.
