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

The build renders 44 HTML pages: 27 indexable pages, eight legacy aliases, seven case-study removal pages, the thank-you page and 404. Three public case studies share centralized typed content. The Campus engineering case study uses `/case-studies/school-management-platform`; `/campus` remains the product page. `/portfolio`, legacy portfolio detail URLs and `/projects` permanently redirect to `/case-studies` and the corresponding detail URL in Vercel and local preview. Seven retired studies return 410 with a helpful removal page. Retired entries are absent from the sitemap and navigation. Existing legal aliases retain canonical/noindex behavior.

## Content and approval

- `src/data/site.ts`: company contact details, eleven service definitions, grouped technology capabilities and process.
- `src/data/portfolio.ts`: approved public project data, engagement classification, showcase grouping, related services and case-study sections.
- `src/data/routePolicy.ts`: retired project paths, shared by metadata and local preview.
- `src/data/metadata.ts`: route metadata, canonical URLs, sitemap scope and schema.
- `docs/archive/portfolio-2026-10.json`: previous public summaries, retained for source history and excluded from runtime imports.
- `/__review/portfolio`: the existing development-only review; excluded from production.

Navigation separates Products (`/products`) from Case Studies (the canonical `/case-studies` URL). The public showcase separates Trovix-owned products from previous engineering experience. Campus is the only owned product; its product overview links to the existing `/campus` page and engineering study. The case-study library leads with business requirements and implemented solutions, with two previously approved API studies kept secondary. Category and technology filters remain available. Third-party case studies requiring new disclosure permission are prepared outside this repository and are never imported, served as review routes or copied into public assets. Their names, content, architecture and visuals require explicit approval, including any anonymized version. Empty experience sections stay hidden. The existing School Product Website variant is retired without assuming it belongs to Campus.

Historical product test counts remain outside public content pending disclosure approval. Release/feature availability is qualified; no customer, revenue, production capacity or compliance outcomes are inferred from source review. See [portfolio workflow](docs/portfolio-workflow.md).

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

The legacy browser script expects the development server at `127.0.0.1:5173`. The focused production showcase verification uses installed Chrome and the same isolated QA dependencies:

```sh
npm run preview -- --port 4175
node scripts/portfolio-browser-check.mjs <local-artifact-directory>
```

It checks thirteen routes at 1440, 1024, 768, 390 and 320 px; captures actual desktop/mobile images; tests filters, contact context, keyboard/menu behavior, 301/410/404 policies, JavaScript-free content, runtime errors and representative axe WCAG A/AA rules in both themes. `TROVIX_PREVIEW_URL` overrides its default `http://127.0.0.1:4175`.

Case-study contact links pass only an allowlisted public project slug. Recognized slugs prefill editable inquiry text and service selection; unknown values are ignored. The existing email draft/optional endpoint contract is unchanged.

`scripts/form-check.mjs` expects production preview on port 4173 and a second local Vite process on port 5174 with the process-local test endpoint `VITE_INQUIRY_ENDPOINT=/api/inquiry-test`. It intercepts every inquiry request and verifies accepted responses, error states, HTML fallbacks, negative acknowledgements, and spam handling. It also checks production navigation, hydration, and content with JavaScript disabled. Set `TROVIX_PREVIEW_URL` if preview uses a port other than 4173. No test inquiries are sent externally.

Original draft illustrations can be regenerated with `node scripts/create-visuals.mjs`. Phase reports and verification limits are recorded in [upgrade progress](docs/upgrade-progress.md).

The December 2026 showcase upgrade is local review work. No commit, push or deployment is authorized for this change. The existing GitHub main branch remains connected to Vercel production; hosting route changes are prepared locally for a later approved deployment. Public portfolio: `https://www.trovixtech.com/case-studies`. `/__review/portfolio` remains development-only.

## Corporate refinement and visual assets

The homepage presents product engineering, enterprise applications, business systems, AI integration and technical collaboration without invented scale or customer claims. About distinguishes leadership experience from the company's history. Dedicated AI integration, enterprise application and microservices/backend service pages provide requirements, scope, approach and FAQs; related links select only approved case studies.

`public/images/editorial/campus-ecosystem-{400,800,1600}.webp` and its social crop are original AI-generated conceptual visuals, visibly identified as illustrations. The source screenshots on `/campus` and its engineering study remain available with their synthetic-data captions. Four other case-study visuals and deterministic diagrams are private and excluded from the public repository/build. Original public API covers remain typographic engineering-study covers. No third-party logo, branded screenshot, domain or client identity is introduced.

Inter and Space Grotesk are self-hosted in `public/fonts/` with SIL Open Font License files. Existing family names, weights and branding remain in place. Preloaded WOFF2 assets remove the external Google Fonts stylesheet request. Editorial routes use visible static content instead of scroll-reveal measurements. Browser theme-color synchronization follows the hydration layout effect without a synchronous body-style read there.

Compatible security maintenance updates React Router DOM within v6, Vite within v7 and ESLint within v9. Selected transitive lock entries were regenerated within the existing parent ranges. The sole package-manager lockfile remains `yarn.lock`; frozen-lock installation is part of validation. No forced major upgrade was made. Remaining advisories and exposure analysis are kept in the private verification report. `src/data/routePolicy.ts` bounds browser path length before route matching; excessively long paths receive an accessible noindex error page. This reduces the long-path attack surface without claiming the underlying router advisory is patched.

For repeatable local Lighthouse checks, use the cached/installed Lighthouse CLI and production preview, then run `scripts/performance-check.mjs <private-output-directory> <phase>` with `TROVIX_LIGHTHOUSE_CLI` set to its CLI entry path. The script collects three sequential runs per mode with identical configuration. `TROVIX_BUNDLE_REPORT` can point to a private JSON file during a build to record the actual browser dependency inventory. Neither report is emitted into public output by default.

The route migration to `/case-studies` is prepared locally for review. Public navigation, detail links, metadata, structured data and sitemap use the new prefix. Legacy `/portfolio` listing/detail URLs and `/projects` have permanent redirects; approved alias HTML is noindex. The migration does not grant disclosure approval to private third-party studies. No new commit, push or deployment is included.
