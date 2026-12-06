# Portfolio content workflow

Products and Case Studies have distinct purposes: `/products` presents owned offerings, while `/case-studies` is the canonical case-study library URL. The public content model is `src/data/portfolio.ts`. Homepage features, listing groups, detailed studies, service cross-links and SEO all select from approved records. Preserve the existing Trovix brand and React/Vite route architecture.

## Editorial scope

Campus is an independent SaaS product under Trovix LLP. Its engineering study uses `/case-studies/school-management-platform`; `/campus` is the distinct school-facing product page. Qualify web/mobile parity, provider enablement, release configuration and AI scope. Use approved synthetic-data screenshots or original logical illustrations with accurate captions. Never present source checks as production outcomes.

Separate company-owned products, selected professional/independent experience and additional engineering work. Every third-party study needs its actual engagement classification and explicit disclosure approval. Employment or contract participation does not establish company delivery, IP ownership, endorsement or permission. Anonymization alone does not authorize underlying information. Do not infer proficiency, customers, revenue, performance or certifications from installed libraries, tests or marketing pages.

## Private preparation and promotion

Private evidence and new case-study drafts live outside this repository. Do not copy source reports, internal paths/URLs, source code, account details, operational captures or permission-review records into tracked content, public assets or development-server routes. Maintain private evidence-to-claim mapping and owner confirmations separately.

The website owner explicitly approved public anonymized, non-confidential engineering case studies on 6 December 2026. This covers the four major CRM, communication, telephony and enterprise HR studies, their original conceptual covers and generalized architecture illustrations. Keep original third-party identities, domains, employer/client information, proprietary implementation details and source references private. Generalize or omit a sensitive detail rather than excluding its entire case study. This approval does not establish Trovix ownership or a direct Trovix client contract.

Approved sanitized typed records belong in `approvedEntries`, with `publication: "approved"`, a classified type and `approval.publicContentApproved: true`. Add engagement type, showcase section, display order and relevant services. `primaryCaseStudies` selects owned products and major engineering experience; its five records drive primary filters, counts and listing structured data. Two smaller APIs remain in a separate collapsed Additional Engineering Work section and retain their detail routes. All approved routes enter the sitemap. Do not import private draft collections into runtime data or automatically approve new, unrelated content.

## URLs and retired content

`/case-studies` and `/case-studies/:slug` are canonical. Legacy `/portfolio`, `/portfolio/:slug` and `/projects` receive permanent 301 redirects to the corresponding canonical route. Client navigation also redirects aliases while preserving query and fragment. Legacy generated pages are noindex and canonicalize to their replacements; no legacy URL enters the sitemap. Retired academic, prototype and superseded studies receive a helpful noindex removal page and HTTP 410 in Vercel and local preview, rather than an unrelated redirect. Their former public descriptions remain in `docs/archive/portfolio-2026-10.json` without runtime imports. A distinct older school website variant remains unmerged until its relationship is established. Update `src/data/routePolicy.ts` and matching Vercel routes together when changing removal policies.

## Validation

Run `npm run typecheck`, `npm run lint`, formatting checks for changed files, `npm run build` and `npm test`. Run `scripts/portfolio-browser-check.mjs` against production preview for responsive, accessibility, filtering, inquiry and routing checks. Use isolated browser dependencies documented in README. Keep screenshots/reports in a local artifact directory. Review generated assets for draft identifiers, private references and secrets; verify the source evidence remains unchanged. Audit dependencies with the existing Yarn lockfile. Report measured results and any limits. No commit, push or deployment without explicit user approval.

## Private anonymization and visuals

Anonymized drafts use industry-focused titles and `publication: "anonymized-pending-approval"` with disclosure authorization false in the private review. Original product mappings, employers, domains, evidence links and approval records remain outside the public repository. The public `isPublicProject` predicate requires approved status, a classified record and an explicit public-content approval flag. Draft/pending records cannot pass it.

The five major studies use original, approved conceptual art. Assets for any future pending studies stay private alongside their source-independent visual prompts and logical SVGs. Generated concepts are labeled and never used as evidence of a completed interface, customer environment or deployment. Architecture illustrations describe verified logical relationships with their limitations, not inferred production topologies.
