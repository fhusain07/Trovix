import { createRequire } from "node:module";
import { mkdir, writeFile, readFile } from "node:fs/promises";
import assert from "node:assert/strict";
import { resolve } from "node:path";
import { retiredPaths } from "../src/data/routePolicy.ts";
import { primaryCaseStudies, projects } from "../src/data/portfolio.ts";

const require = createRequire(import.meta.url);
const {
  chromium,
} = require("../node_modules/.cache/trovix-qa/node_modules/playwright");
const AxeBuilder =
  require("../node_modules/.cache/trovix-qa/node_modules/@axe-core/playwright").default;
const base = process.env.TROVIX_PREVIEW_URL ?? "http://127.0.0.1:4175";
const directory = resolve(process.argv[2] ?? ".trovix-review/engineering-qa");
await mkdir(directory, { recursive: true });
const browser = await chromium.launch({ channel: "chrome", headless: true });
const context = await browser.newContext({ reducedMotion: "reduce" });
const page = await context.newPage();
const errors = [];
const results = [];
const accessibility = [];
page.on("pageerror", (error) => errors.push(page.url() + ": " + error.message));
page.on("console", (message) => {
  if (message.type() === "error")
    errors.push(page.url() + ": " + message.text());
});
const routes = [
  "/",
  "/products",
  "/case-studies",
  "/case-studies/school-management-platform",
  ...primaryCaseStudies
    .filter((project) => project.section === "experience")
    .map((project) => `/case-studies/${project.slug}`),
  "/case-studies/product-catalogue-backend",
  "/case-studies/membership-workout-backend",
  "/technologies",
  "/services/saas-development",
  "/services/ai-integration",
  "/services/microservices-development",
  "/services/enterprise-application-development",
  "/about",
  "/contact?project=school-management-platform",
];
try {
  for (const width of [1440, 1024, 768, 390, 320]) {
    await page.setViewportSize({ width, height: width < 600 ? 844 : 1000 });
    for (const path of routes) {
      const response = await page.goto(base + path, {
        waitUntil: "networkidle",
      });
      assert.equal(response.status(), 200, path);
      await page.locator("h1").waitFor();
      assert.equal(await page.locator("h1").count(), 1, path);
      assert.equal(await page.locator("main").count(), 1, path);
      for (const image of await page.locator("img").all()) {
        await image.scrollIntoViewIfNeeded();
        await image.evaluate((element) => element.decode());
      }
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > innerWidth,
      );
      assert.equal(overflow, false, `${path} at ${width}`);
      results.push({ path, width, status: response.status(), overflow });
      await page.evaluate(() => scrollTo(0, 0));
      if (
        [1440, 390].includes(width) &&
        [
          "/products",
          "/case-studies",
          "/case-studies/school-management-platform",
          ...primaryCaseStudies.map(
            (project) => `/case-studies/${project.slug}`,
          ),
          "/",
        ].includes(path)
      ) {
        const name =
          path === "/products"
            ? "products"
            : path === "/"
              ? "home"
              : path === "/case-studies"
                ? "case-studies"
                : path.split("/").at(-1);
        await page.screenshot({
          path: resolve(
            directory,
            `${name}-${width === 1440 ? "desktop" : "mobile"}.png`,
          ),
          fullPage: true,
        });
      }
    }
    console.log(`Layout checks passed at ${width}px`);
  }
  await page.setViewportSize({ width: 1440, height: 1000 });
  for (const theme of ["dark", "light"]) {
    await page.addInitScript(
      (value) => localStorage.setItem("theme", value),
      theme,
    );
    for (const path of [
      "/products",
      "/case-studies",
      "/case-studies/school-management-platform",
      ...primaryCaseStudies
        .filter((project) => project.section === "experience")
        .map((project) => `/case-studies/${project.slug}`),
      "/technologies",
      "/contact?project=school-management-platform",
    ]) {
      await page.goto(base + path, { waitUntil: "networkidle" });
      const report = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
        .analyze();
      accessibility.push({
        path,
        theme,
        violations: report.violations.map((item) => ({
          id: item.id,
          impact: item.impact,
          nodes: item.nodes.map((node) => ({
            target: node.target,
            summary: node.failureSummary,
          })),
        })),
      });
      if (theme === "light" && path === "/case-studies")
        await page.screenshot({
          path: resolve(directory, "case-studies-light-desktop.png"),
          fullPage: true,
        });
    }
  }
  await page.goto(base + "/case-studies");
  assert.equal(await page.locator(".project-card:visible").count(), 5);
  assert.equal(
    await page.getByRole("status").innerText(),
    "5 projects to explore",
  );
  for (const project of primaryCaseStudies)
    assert.ok(
      await page
        .getByRole("heading", { name: project.title, exact: true })
        .isVisible(),
    );
  for (const category of new Set(
    primaryCaseStudies.map((project) => project.category),
  )) {
    await page.getByRole("button", { name: category, exact: true }).click();
    assert.equal(
      await page.locator(".project-card:visible").count(),
      primaryCaseStudies.filter((project) => project.category === category)
        .length,
    );
  }
  await page.getByRole("button", { name: "All projects", exact: true }).click();
  for (const technology of ["React", "SQL Server", "RabbitMQ", "PostgreSQL"]) {
    await page
      .getByLabel("Technology", { exact: true })
      .selectOption(technology);
    assert.equal(
      await page.locator(".project-card:visible").count(),
      primaryCaseStudies.filter((project) => project.stack.includes(technology))
        .length,
    );
  }
  await page
    .getByRole("button", { name: "CRM & Cloud Telephony", exact: true })
    .click();
  await page.getByLabel("Technology", { exact: true }).selectOption("RabbitMQ");
  await page
    .getByRole("heading", { name: "No projects match these filters." })
    .waitFor();
  await page.getByRole("button", { name: "Clear filters" }).click();
  assert.equal(await page.locator(".project-card:visible").count(), 5);
  await page.locator(".additional-work-disclosure summary").click();
  assert.equal(
    await page
      .locator(".additional-work-disclosure .project-card:visible")
      .count(),
    2,
  );
  assert.equal(
    await page.getByRole("status").innerText(),
    "5 projects to explore",
  );
  await page.locator(".additional-work-disclosure summary").click();
  for (const project of primaryCaseStudies) {
    await page.goto(base + `/case-studies/${project.slug}`);
    assert.ok(await page.locator(".architecture-svg").isVisible());
    await page
      .getByRole("link", { name: "Discuss a Similar Project", exact: true })
      .last()
      .click();
    await page.waitForURL(`**/contact?project=${project.slug}`);
    assert.ok(
      (await page.getByLabel("Project description *").inputValue()).includes(
        project.title,
      ),
    );
  }
  await page.goto(base + "/case-studies");
  await page.reload();
  await page.keyboard.press("Tab");
  assert.ok(
    await page.locator(":focus").isVisible(),
    "Visible keyboard target",
  );
  await page.keyboard.press("Enter");
  assert.equal(
    await page.evaluate(() => document.activeElement.id),
    "main-content",
    "Skip navigation",
  );
  await page.setViewportSize({ width: 390, height: 844 });
  await page.getByRole("button", { name: "Open navigation" }).click();
  await page.keyboard.press("Escape");
  assert.equal(
    await page
      .getByRole("button", { name: "Open navigation" })
      .getAttribute("aria-expanded"),
    "false",
  );
  await page.goto(base + "/products");
  await page.getByRole("link", { name: "Request a Demo", exact: true }).click();
  await page.waitForURL("**/contact?project=school-management-platform");
  assert.ok(
    (await page.getByLabel("Project description *").inputValue()).includes(
      "Trovix Campus",
    ),
  );
  assert.equal(
    await page.getByLabel("Service required *").inputValue(),
    "Custom Software Development",
  );
  await page.getByLabel("Full name *").fill("Alex Example");
  await page.getByLabel("Business email *").fill("alex@example.com");
  await page
    .getByLabel("Project description *")
    .fill("Please arrange a Trovix Campus demonstration for our school.");
  await page.getByRole("button", { name: "Prepare Email Draft" }).click();
  await page
    .getByText("Your email draft is ready.", { exact: false })
    .waitFor();
  const mail = await page
    .getByRole("link", { name: "Open inquiry in your email app" })
    .getAttribute("href");
  assert.ok(mail.startsWith("mailto:info@trovixtech.com"));
  assert.ok(decodeURIComponent(mail).includes("Trovix Campus"));
  assert.equal(await page.getByText("Your inquiry was accepted.").count(), 0);
  await page.goto(base + "/contact?project=unrecognized-input");
  assert.equal(await page.getByLabel("Project description *").inputValue(), "");
  const redirect = await context.request.get(base + "/projects", {
    maxRedirects: 0,
  });
  assert.equal(redirect.status(), 301);
  assert.equal(redirect.headers().location, "/case-studies");
  for (const suffix of [
    "",
    "/school-management-platform",
    "/product-catalogue-backend",
    "/membership-workout-backend",
    ...primaryCaseStudies
      .filter((project) => project.section === "experience")
      .map((project) => "/" + project.slug),
  ]) {
    const legacy = await context.request.get(
      base + "/portfolio" + suffix + "?source=legacy",
      { maxRedirects: 0 },
    );
    assert.equal(legacy.status(), 301);
    assert.equal(
      legacy.headers().location,
      "/case-studies" + suffix + "?source=legacy",
    );
  }
  await page.goto(
    base + "/portfolio/school-management-platform?source=legacy#architecture",
  );
  await page.waitForURL(
    "**/case-studies/school-management-platform?source=legacy#architecture",
  );
  // Verify the client redirect too, for SPA hosts that return alias HTML with 200.
  const aliasHtml = await readFile(
    "dist/portfolio/school-management-platform/index.html",
    "utf8",
  );
  const clientAlias = base + "/portfolio/school-management-platform?client=1";
  await page.route(clientAlias, (route) =>
    route.fulfill({ contentType: "text/html", body: aliasHtml }),
  );
  await page.goto(clientAlias + "#architecture");
  await page.waitForURL(
    "**/case-studies/school-management-platform?client=1#architecture",
  );
  await page.unroute(clientAlias);
  await page.goto(base + "/");
  await page.evaluate(() => {
    history.pushState({}, "", "/route/" + "/".repeat(3000) + "tail");
    dispatchEvent(new PopStateEvent("popstate"));
  });
  await page
    .getByRole("heading", { name: "This address is too long." })
    .waitFor();
  assert.equal(
    await page.locator('meta[name="robots"]').getAttribute("content"),
    "noindex, follow",
  );
  await page.getByRole("link", { name: "Return to Trovix" }).click();
  await page.waitForURL(base + "/");
  for (const path of retiredPaths)
    assert.equal((await context.request.get(base + path)).status(), 410, path);
  for (const path of ["/__review/portfolio"])
    assert.equal((await context.request.get(base + path)).status(), 404, path);
  const noJs = await browser.newContext({ javaScriptEnabled: false });
  const staticPage = await noJs.newPage();
  for (const path of [
    "/products",
    "/case-studies",
    "/case-studies/school-management-platform",
    ...primaryCaseStudies
      .filter((project) => project.section === "experience")
      .map((project) => `/case-studies/${project.slug}`),
  ]) {
    await staticPage.goto(base + path);
    assert.equal(await staticPage.locator("h1").count(), 1);
    const project = projects.find((item) => path.endsWith("/" + item.slug));
    assert.ok(
      (await staticPage.locator("body").innerText()).includes(
        project?.title ?? "Trovix Campus",
      ),
    );
  }
  await noJs.close();
  assert.equal(errors.length, 0, errors.join("\n"));
  assert.equal(
    accessibility.flatMap((item) => item.violations).length,
    0,
    "Accessibility violations: see report",
  );
  console.log(
    "Passed production layouts, screenshots, accessibility, keyboard/menu, inquiry context/email draft, redirects, removals, private route exclusion and JavaScript-free content.",
  );
} finally {
  await writeFile(
    resolve(directory, "browser-report.json"),
    JSON.stringify({ results, accessibility, errors }, null, 2),
  );
  await browser.close();
}
