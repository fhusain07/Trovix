import { spawn } from "node:child_process";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

const cli = process.env.TROVIX_LIGHTHOUSE_CLI;
if (!cli)
  throw new Error(
    "Set TROVIX_LIGHTHOUSE_CLI to the installed Lighthouse CLI entry file.",
  );
const directory = resolve(process.argv[2] ?? ".trovix-review/performance");
const phase = process.argv[3] ?? "current";
const url =
  process.env.TROVIX_PERFORMANCE_URL ?? "http://127.0.0.1:4175/case-studies";
await mkdir(directory, { recursive: true });
const measurements = [];
for (const mode of ["desktop", "mobile"]) {
  for (let run = 1; run <= 3; run++) {
    const output = resolve(directory, `${phase}-${mode}-${run}.json`);
    const args = [
      cli,
      url,
      "--only-categories=performance,accessibility,best-practices,seo",
      "--output=json",
      `--output-path=${output}`,
      `--chrome-path=${process.env.TROVIX_CHROME_PATH ?? "C:/Program Files/Google/Chrome/Application/chrome.exe"}`,
      "--chrome-flags=--headless --no-sandbox --disable-extensions",
      "--quiet",
    ];
    if (mode === "desktop") args.push("--preset=desktop");
    if (run === 1) args.push("--save-assets");
    await new Promise((done, reject) => {
      const child = spawn(process.execPath, args, {
        windowsHide: true,
        stdio: "inherit",
      });
      child.on("error", reject);
      child.on("exit", (code) =>
        code === 0 ? done() : reject(new Error(`Lighthouse exited ${code}`)),
      );
    });
    const report = JSON.parse(await readFile(output, "utf8"));
    if (report.runtimeError)
      throw new Error(JSON.stringify(report.runtimeError));
    const result = {
      mode,
      run,
      performance: report.categories.performance.score * 100,
      fcp: report.audits["first-contentful-paint"].numericValue,
      lcp: report.audits["largest-contentful-paint"].numericValue,
      tbt: report.audits["total-blocking-time"].numericValue,
      cls: report.audits["cumulative-layout-shift"].numericValue,
      environment: report.environment,
      config: report.configSettings,
      warnings: report.runWarnings,
    };
    measurements.push(result);
    await writeFile(
      resolve(directory, `${phase}-summary.json`),
      JSON.stringify(measurements, null, 2),
    );
    console.log(
      `${phase} ${mode} ${run}: performance ${result.performance}, LCP ${Math.round(result.lcp)}ms, TBT ${Math.round(result.tbt)}ms`,
    );
  }
}
