import test from "node:test";
import assert from "node:assert/strict";
import { readFile, readdir, access } from "node:fs/promises";
import {
  projects,
  featuredProjects,
  relatedProjects,
  isPublicProject,
  primaryCaseStudies,
  engineeringExperience,
  additionalWork,
} from "../src/data/portfolio.ts";
import {
  retiredPaths,
  isSupportedPathname,
  MAX_PATHNAME_LENGTH,
  legacyCaseStudyRedirect,
} from "../src/data/routePolicy.ts";
import { services } from "../src/data/site.ts";

test("public project records have unique routes, approved content and valid service relationships", () => {
  assert.equal(
    isSupportedPathname("/" + "/".repeat(MAX_PATHNAME_LENGTH) + "x"),
    false,
  );
  assert.equal(
    isSupportedPathname("/case-studies/school-management-platform"),
    true,
  );
  for (const publication of ["draft", "anonymized-pending-approval"])
    assert.equal(isPublicProject({ ...projects[0], publication }), false);
  assert.equal(
    isPublicProject({
      ...projects[0],
      approval: { ...projects[0].approval, publicContentApproved: false },
    }),
    false,
  );
  assert.equal(
    new Set(projects.map((project) => project.slug)).size,
    projects.length,
  );
  for (const project of projects) {
    assert.match(project.slug, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    assert.equal(project.publication, "approved");
    assert.equal(project.approval.publicContentApproved, true);
    for (const field of [
      "title",
      "description",
      "challenge",
      "solution",
      "architecture",
      "validation",
      "engagementType",
      "section",
    ])
      assert.ok(project[field]?.trim(), `${project.slug}: ${field}`);
    if (project.liveUrl)
      assert.equal(new URL(project.liveUrl).protocol, "https:");
    assert.ok(project.features.length >= 3 && project.stack.length >= 3);
    for (const slug of project.relatedServices)
      assert.ok(
        services.some((service) => service.slug === slug),
        `Missing service: ${slug}`,
      );
  }
  assert.deepEqual(
    featuredProjects.map((project) => project.title),
    ["Trovix Campus — AI-Powered School Management Platform"],
  );
  assert.equal(
    relatedProjects("saas-development")[0].slug,
    "school-management-platform",
  );
  assert.equal(
    relatedProjects("meta-lead-ads")[0].slug,
    "ai-business-communication",
  );
});

test("the primary showcase contains the five approved major studies with honest engagement context", async () => {
  assert.deepEqual(
    primaryCaseStudies.map((project) => project.slug),
    [
      "school-management-platform",
      "crm-marketing-automation",
      "ai-business-communication",
      "crm-cloud-telephony",
      "enterprise-hr-management",
    ],
  );
  assert.equal(engineeringExperience.length, 4);
  assert.equal(additionalWork.length, 2);
  const library = await readFile("dist/case-studies/index.html", "utf8");
  const home = await readFile("dist/index.html", "utf8");
  const sitemap = await readFile("dist/sitemap.xml", "utf8");
  assert.ok(
    library.replace(/<!--.*?-->/gs, "").includes("5 projects to explore"),
  );
  const collection = JSON.parse(
    library.match(/id="page-schema">(.*?)<\/script>/s)[1],
  );
  const items = collection["@graph"].find(
    (item) => item["@type"] === "CollectionPage",
  ).mainEntity.itemListElement;
  assert.equal(items.length, 5);
  assert.ok(library.includes('<details class="additional-work-disclosure">'));
  for (const project of primaryCaseStudies) {
    const path = `/case-studies/${project.slug}`;
    for (const html of [library, home])
      assert.ok(html.includes(`href="${path}"`), path);
    assert.ok(sitemap.includes(`${path}</loc>`), path);
    const study = await readFile(`dist${path}/index.html`, "utf8");
    assert.ok(
      study.includes(
        'rel="canonical" href="https://www.trovixtech.com' + path + '"',
      ),
    );
    assert.ok(!study.includes('name="robots" content="noindex'));
    assert.ok(
      project.businessContext && project.implementedOutcomes.length >= 3,
    );
    for (const heading of [
      "Industry and business context",
      "The Challenge",
      "The Solution",
      "Implemented Capabilities",
      "Engineering Approach",
      "Technology Stack",
      "Implemented outcomes",
      "Related Trovix services",
      "Discuss a Similar Project",
    ])
      assert.ok(study.includes(heading), `${path}: ${heading}`);
    await access("dist" + project.diagram.src);
    assert.ok(study.includes(project.diagram.src));
    assert.ok(
      project.conceptualImage.caption.includes("conceptual illustration"),
    );
    for (const slug of project.relatedServices) {
      const serviceHtml = await readFile(
        `dist/services/${slug}/index.html`,
        "utf8",
      );
      assert.ok(serviceHtml.includes(`href="${path}"`), `${slug}: ${path}`);
    }
    if (project.section === "experience") {
      assert.ok(
        study.includes("not a direct Trovix LLP client contract") ||
          study.includes(
            "does not represent a direct Trovix LLP client contract",
          ),
      );
      assert.equal(project.liveUrl, undefined);
      assert.equal(project.repositoryUrl, undefined);
    }
  }
  for (const project of additionalWork)
    await access(`dist/case-studies/${project.slug}/index.html`);
});

test("showcase and related services use approved products, with scoped contact context", async () => {
  const home = await readFile("dist/index.html", "utf8");
  const library = await readFile("dist/case-studies/index.html", "utf8");
  assert.ok(home.includes('href="/case-studies/school-management-platform"'));
  assert.ok(
    home.includes('href="/contact?project=school-management-platform"'),
  );
  assert.ok(library.includes("<h1>Case Studies</h1>"));
  assert.ok(library.includes("Additional Engineering Work"));
  assert.ok(!library.includes("Screenshot not supplied"));
  assert.ok(
    library.includes("Selected Engineering Experience</h2>"),
    "Approved experience should be visible",
  );
  for (const path of retiredPaths) {
    assert.ok(!home.includes(`href="${path}"`));
    assert.ok(!library.includes(`href="${path}"`));
  }
  const study = await readFile(
    "dist/case-studies/school-management-platform/index.html",
    "utf8",
  );
  for (const text of [
    "The Challenge",
    "The Solution",
    "Engineering Approach",
    "Technology Stack",
    "White-label",
    "read-only",
    "Logical architecture illustration",
    "Engineering validation",
  ])
    assert.ok(study.includes(text), text);
  assert.ok(study.includes("does not cancel receipts"));
  for (const slug of projects[0].relatedServices) {
    const html = await readFile(`dist/services/${slug}/index.html`, "utf8");
    assert.ok(html.includes('href="/case-studies/school-management-platform"'));
  }
  const schema = JSON.parse(
    study.match(/id="page-schema">(.*?)<\/script>/s)[1],
  );
  assert.ok(
    schema["@graph"].find((item) => item["@type"] === "CreativeWork").about,
  );
});

test("retired routes return removal content and stay out of the sitemap; host policy preserves URLs", async () => {
  const sitemap = await readFile("dist/sitemap.xml", "utf8");
  const config = JSON.parse(await readFile("vercel.json", "utf8"));
  assert.ok(
    config.routes.some(
      (route) =>
        route.status === 301 && route.headers?.Location === "/case-studies",
    ),
  );
  for (const path of retiredPaths) {
    const html = await readFile(`dist${path}/index.html`, "utf8");
    assert.ok(html.includes("This case study is no longer available."));
    assert.ok(html.includes('name="robots" content="noindex, follow"'));
    assert.ok(!sitemap.includes(path));
    assert.ok(
      config.routes.some(
        (route) =>
          route.status === 410 && new RegExp(`^${route.src}$`).test(path),
      ),
    );
  }
});

test("restricted identities, private evidence and drafts never enter public assets or generated HTML", async () => {
  const texts = [];
  const privateMarkers = process.env.TROVIX_DISCLOSURE_MARKERS
    ? JSON.parse(await readFile(process.env.TROVIX_DISCLOSURE_MARKERS, "utf8"))
    : [];
  async function inspect(directory) {
    for (const file of await readdir(directory, { withFileTypes: true })) {
      const path = `${directory}/${file.name}`;
      if (file.isDirectory()) await inspect(path);
      else if (/\.(html|js|json|xml|svg|txt|map)$/.test(file.name))
        texts.push([path, await readFile(path, "utf8")]);
    }
  }
  await inspect("dist");
  for (const [path, content] of texts)
    for (const marker of [
      /MASTER_ENGINEERING_EVIDENCE/,
      /career-evidence/i,
      /trovix-private-review/i,
      /2857|2,857/,
      /PRIVATE DRAFT/,
      /(?:C:\\sms|C:\/sms)/i,
    ])
      assert.ok(!marker.test(content), `${path}: ${marker}`);
  for (const [path, content] of texts)
    for (const marker of privateMarkers)
      assert.ok(
        !(path + content)
          .toLowerCase()
          .replace(/[^a-z0-9]/g, "")
          .includes(marker.toLowerCase().replace(/[^a-z0-9]/g, "")),
        `${path}: restricted identifier found`,
      );
  await assert.rejects(access("dist/__review/portfolio"));
});

test("Products and Case Studies have separate purposes and shared navigation", async () => {
  const productsHtml = await readFile("dist/products/index.html", "utf8");
  const caseHtml = await readFile("dist/case-studies/index.html", "utf8");
  const home = await readFile("dist/index.html", "utf8");
  for (const html of [productsHtml, caseHtml, home]) {
    for (const [label, path] of [
      ["Home", "/"],
      ["Services", "/services"],
      ["Products", "/products"],
      ["Case Studies", "/case-studies"],
      ["Technologies", "/technologies"],
      ["About Us", "/about"],
      ["Contact", "/contact"],
    ]) {
      assert.ok(html.includes(`href="${path}"`), label + ": " + path);
    }
    assert.ok(!html.includes(">Our Work</a>"));
  }
  assert.ok(productsHtml.includes("<h1>Our Products</h1>"));
  assert.ok(productsHtml.includes("AI-Powered School Management Software"));
  assert.ok(productsHtml.includes("Discuss White-Label Requirements"));
  assert.ok(productsHtml.includes("https://campus.trovixtech.com/"));
  assert.ok(
    productsHtml.includes("Conceptual illustration") ||
      productsHtml.includes("conceptual illustration"),
  );
  assert.ok(!productsHtml.includes("Product Catalogue API"));
  assert.ok(!caseHtml.includes('<h2 id="our-products">Our Products</h2>'));
  assert.ok(
    caseHtml.includes("previous professional and independent engagements"),
  );
  assert.ok(
    home.includes("Software product engineering for business operations"),
  );
  assert.ok(!home.includes('class="product-window'));
  const productCanonical = productsHtml.match(
    /rel="canonical" href="([^"]+)"/,
  )[1];
  const caseCanonical = caseHtml.match(/rel="canonical" href="([^"]+)"/)[1];
  assert.notEqual(productCanonical, caseCanonical);
  const sitemap = await readFile("dist/sitemap.xml", "utf8");
  assert.ok(sitemap.includes("https://www.trovixtech.com/products</loc>"));
});

test("self-hosted fonts and public conceptual imagery are local and optimized", async () => {
  const html = await readFile("dist/products/index.html", "utf8");
  assert.ok(!html.includes("fonts.googleapis.com"));
  assert.ok(html.includes("/fonts/inter-400-600.woff2"));
  await access("dist/fonts/inter-OFL.txt");
  await access("dist/fonts/space-grotesk-OFL.txt");
  assert.ok(html.includes("srcSet=") || html.includes("srcset="));
  const assets = await readdir("dist/images/editorial");
  assert.deepEqual(
    assets.sort(),
    [
      "campus-ecosystem-400.webp",
      "campus-ecosystem-800.webp",
      "campus-ecosystem-1600.webp",
      "campus-ecosystem-social.webp",
      ...[
        "crm-automation",
        "business-communication",
        "cloud-telephony",
        "enterprise-hr",
      ].flatMap((name) =>
        [400, 800, 1600].map((width) => `${name}-${width}.webp`),
      ),
    ].sort(),
  );
});

test("case study migration preserves old URLs while indexing only the new canonicals", async () => {
  for (const [source, target] of [
    ["/portfolio", "/case-studies"],
    ["/portfolio/", "/case-studies"],
    ["/projects", "/case-studies"],
    [
      "/portfolio/school-management-platform",
      "/case-studies/school-management-platform",
    ],
  ])
    assert.equal(legacyCaseStudyRedirect(source), target);
  for (const path of [
    "/case-studies",
    "/portfolio-other",
    "/__review/portfolio",
  ])
    assert.equal(legacyCaseStudyRedirect(path), null);
  const sitemap = await readFile("dist/sitemap.xml", "utf8");
  assert.ok(sitemap.includes("https://www.trovixtech.com/case-studies</loc>"));
  assert.ok(!sitemap.includes("/portfolio"));
  const config = JSON.parse(await readFile("vercel.json", "utf8"));
  assert.ok(
    config.routes.some(
      (route) =>
        route.src === "/portfolio/?" &&
        route.status === 301 &&
        route.headers?.Location === "/case-studies",
    ),
  );
  assert.ok(
    config.routes.some(
      (route) =>
        route.src === "/portfolio/(.*)" &&
        route.status === 301 &&
        route.headers?.Location === "/case-studies/$1",
    ),
  );
  for (const suffix of ["", ...projects.map((project) => "/" + project.slug)]) {
    const alias = await readFile(`dist/portfolio${suffix}/index.html`, "utf8");
    assert.ok(
      alias.includes(
        `rel="canonical" href="https://www.trovixtech.com/case-studies${suffix}"`,
      ),
    );
    assert.ok(alias.includes('name="robots" content="noindex, follow"'));
  }
  for (const path of [
    "/",
    "/products",
    "/case-studies",
    ...projects.map((project) => "/case-studies/" + project.slug),
  ]) {
    const file = path === "/" ? "dist/index.html" : `dist${path}/index.html`;
    const html = await readFile(file, "utf8");
    assert.ok(
      !/href="\/portfolio(?:\/|"|\?)/.test(html),
      `Old navigation link: ${path}`,
    );
    assert.ok(html.includes('href="/case-studies"'));
  }
});
