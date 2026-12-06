import test from "node:test";
import assert from "node:assert/strict";
import { readFile, readdir, access } from "node:fs/promises";
import { resolve } from "node:path";
import { createHash } from "node:crypto";
import { campusMobileScreens } from "../src/data/campusMobile.ts";
import { projects } from "../src/data/portfolio.ts";

test("every sitemap route has meaningful prerendered content and unique metadata", async () => {
  const sitemap = await readFile("dist/sitemap.xml", "utf8");
  const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(
    (match) => match[1],
  );
  assert.equal(new Set(urls).size, urls.length);
  assert.ok(urls.length >= 19);
  const titles = new Set();
  for (const url of urls) {
    const path = new URL(url).pathname;
    const html = await readFile(
      path === "/" ? "dist/index.html" : "dist" + path + "/index.html",
      "utf8",
    );
    const title = html.match(/<title>(.*?)<\/title>/)?.[1];
    assert.ok(title && !titles.has(title), "Unique title: " + path);
    titles.add(title);
    assert.equal(
      [...html.matchAll(/<h1[\s>]/g)].length,
      1,
      "Exactly one h1: " + path,
    );
    assert.ok(
      html.includes('data-prerendered="true"') &&
        !html.includes("Loading page"),
      "Rendered content: " + path,
    );
    assert.ok(
      html.includes('<link rel="canonical" href="' + url + '"'),
      "Canonical: " + path,
    );
    assert.ok(
      html.includes('property="og:title"') &&
        html.includes('name="twitter:title"'),
    );
    for (const match of html.matchAll(
      /<a\b[^>]*href="(\/[^"#]*)(?:#[^"]*)?"/g,
    )) {
      const targetPath =
        new URL(
          match[1].replaceAll("&amp;", "&"),
          "https://www.trovixtech.com",
        ).pathname.replace(/\/+$/, "") || "/";
      await access(
        /\.(?:webp|png|jpe?g|svg|avif)$/.test(targetPath)
          ? "dist" + targetPath
          : targetPath === "/"
            ? "dist/index.html"
            : "dist" + targetPath + "/index.html",
      );
    }
    const schema = JSON.parse(
      html.match(/id="page-schema">(.*?)<\/script>/s)[1],
    );
    assert.equal(schema["@graph"][0]["@type"], "Organization");
    if (path.startsWith("/services/"))
      assert.ok(schema["@graph"].some((item) => item["@type"] === "Service"));
    for (const match of html.matchAll(/<img[^>]+src="([^"?]+)"/g))
      if (match[1].startsWith("/"))
        await access(resolve("dist", "." + decodeURIComponent(match[1])));
  }
});

test("Campus is an indexable, prerendered product page with honest metadata and contact links", async () => {
  const html = await readFile("dist/campus/index.html", "utf8");
  const sitemap = await readFile("dist/sitemap.xml", "utf8");
  assert.ok(sitemap.includes("https://www.trovixtech.com/campus</loc>"));
  assert.ok(
    html.includes("<title>School Management Software | Trovix Campus</title>"),
  );
  assert.ok(html.includes('name="robots" content="index, follow"'));
  assert.ok(
    html.includes(
      'name="description" content="Explore Trovix Campus for student records, attendance, school fees and linked family access. See the workflows and request a school-focused demo."',
    ),
  );
  assert.ok(
    html.includes(
      'property="og:title" content="School Management Software | Trovix Campus"',
    ),
  );
  assert.ok(
    html.includes(
      'name="twitter:title" content="School Management Software | Trovix Campus"',
    ),
  );
  assert.ok(
    html.includes('rel="canonical" href="https://www.trovixtech.com/campus"'),
  );
  assert.ok(
    html.includes(
      'property="og:image" content="https://www.trovixtech.com/images/campus/social-card.png"',
    ),
  );
  assert.ok(html.includes('href="#school-demo"'));
  assert.ok(html.includes("mailto:info@trovixtech.com?subject="));
  assert.ok(html.includes("Synthetic demo data"));
  assert.ok(!html.includes("Watch Walkthrough"));
  const styles = await Promise.all(
    [...html.matchAll(/<link[^>]*rel="stylesheet"[^>]*href="([^"]+)"/g)].map(
      ([, href]) => readFile("dist" + href, "utf8"),
    ),
  );
  assert.ok(
    styles.some((css) => css.includes(".campus-hero-grid")),
    "Campus is styled without JavaScript",
  );
  const graph = JSON.parse(html.match(/id="page-schema">(.*?)<\/script>/s)[1])[
    "@graph"
  ];
  const software = graph.find(
    (item) => item["@type"] === "SoftwareApplication",
  );
  assert.equal(software.name, "Trovix Campus");
  for (const field of ["offers", "review", "aggregateRating"])
    assert.equal(software[field], undefined);
  for (const theme of ["light", "dark"])
    for (const view of ["dashboard", "fees"])
      await access(`dist/images/campus/${view}-${theme}.webp`);
  const card = await readFile("dist/images/campus/social-card.png");
  assert.equal(card.readUInt32BE(16), 1200);
  assert.equal(card.readUInt32BE(20), 630);
});
test("Campus mobile showcase ships only the reviewed screen set and no private originals", async () => {
  const html = await readFile("dist/campus/index.html", "utf8");
  assert.ok(html.includes('id="mobile-app"'));
  assert.ok(html.includes("fictional demo data"));
  assert.ok(html.includes("family-home-dark.png"));
  assert.equal(campusMobileScreens.length, 8);
  assert.equal(
    new Set(campusMobileScreens.map((screen) => screen.category)).size,
    6,
  );
  const captures = campusMobileScreens.flatMap((screen) =>
    Object.values(screen.captures),
  );
  assert.equal(captures.length, 14);
  assert.equal(new Set(captures).size, 14);
  for (const name of captures) {
    const image = await readFile("dist/images/campus/mobile/" + name);
    const reviewed = await readFile("public/images/campus/mobile/" + name);
    assert.deepEqual(
      image,
      reviewed,
      "Built image differs from reviewed copy: " + name,
    );
    assert.equal(image.subarray(1, 4).toString(), "PNG");
    assert.equal(image.readUInt32BE(16), 720);
    assert.equal(image.readUInt32BE(20), 1600);
  }
  assert.deepEqual(
    (await readdir("dist/images/campus/mobile")).sort(),
    captures.sort(),
  );
  await assert.rejects(access("dist/images/campus/demo screen shorts"));
  await assert.rejects(access("public/images/campus/demo screen shorts"));
  const privateIndex = await readFile(
    ".trovix-review/campus-mobile/source-index.json",
    "utf8",
  )
    .then(JSON.parse)
    .catch(() => null);
  if (privateIndex) {
    const originalHashes = new Set(
      privateIndex.sources.map((item) => item.sha256.toLowerCase()),
    );
    for (const name of await readdir("dist/images/campus")) {
      if (name === "mobile") continue;
      const bytes = await readFile("dist/images/campus/" + name);
      assert.ok(
        !originalHashes.has(createHash("sha256").update(bytes).digest("hex")),
        "Private original copied into the build",
      );
    }
  }
});

test("legacy aliases canonicalize to the primary pages and are not indexed", async () => {
  for (const [alias, canonical] of [
    ["projects", "case-studies"],
    ["portfolio", "case-studies"],
    ["terms-of-service", "terms"],
    ["data-deletion", "account-deletion"],
    ["data-deletion-instructions", "account-deletion"],
  ]) {
    const html = await readFile("dist/" + alias + "/index.html", "utf8");
    assert.ok(
      html.includes('href="https://www.trovixtech.com/' + canonical + '"'),
    );
    assert.ok(html.includes('name="robots" content="noindex, follow"'));
  }
});
test("unapproved portfolio drafts, private inventory, and tracking placeholders stay out of production", async () => {
  const inventory = await readFile(".trovix-review/portfolio.json", "utf8")
    .then(JSON.parse)
    .catch(() => ({ projects: [] }));
  const privateSlugs = [
    ...inventory.projects,
    ...(inventory.groupedDrafts ?? []),
  ]
    .filter(
      (project) =>
        project.publication !== "approved" &&
        !projects.some((published) => published.slug === project.slug),
    )
    .map((project) => project.slug);
  for (const file of await readdir("dist/assets")) {
    if (!file.endsWith(".js")) continue;
    const source = await readFile("dist/assets/" + file, "utf8");
    for (const marker of [
      "sales-workspace-concept",
      "school-workspace-concept",
      "automation-workspace-concept",
      ".trovix-review",
      "LOCAL DRAFT REVIEW",
      ...privateSlugs,
      ...Object.keys(inventory.draftAliases ?? {}),
    ])
      assert.ok(!source.includes(marker), "Draft leak: " + file);
  }
  await assert.rejects(access("dist/.trovix-review"));
  const home = await readFile("dist/index.html", "utf8");
  for (const placeholder of [
    "G-XXXXXXXXXX",
    "YOUR_CLARITY_ID",
    "REPLACE_WITH",
    "10+ Projects",
  ])
    assert.ok(!home.includes(placeholder));
  const card = await readFile("dist/og-image.png");
  assert.equal(card.readUInt32BE(16), 1200);
  assert.equal(card.readUInt32BE(20), 630);
});
