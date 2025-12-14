/**
 * Minimal reproduction script for assetgraph AVIF support issue
 * https://github.com/assetgraph/assetgraph/issues/1140
 *
 * This script uses subfont (which depends on assetgraph) to process
 * an HTML file containing <picture> elements with AVIF sources.
 *
 * Expected behavior: assetgraph should recognize .avif files
 * Actual behavior: Throws warnings because .avif is not a known image type
 */

import { execSync } from "child_process";
import { dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));

console.log("=".repeat(60));
console.log("AVIF Support Reproduction - assetgraph issue #1140");
console.log("=".repeat(60));
console.log();
console.log("Running subfont on HTML with <picture> containing AVIF source...");
console.log();

try {
  // Run subfont on the HTML file - this uses assetgraph internally
  execSync("npx subfont -d --inline-css --dry-run index.html", {
    cwd: __dirname,
    encoding: "utf-8",
    stdio: "inherit",
  });
} catch (error) {
  console.error("An error occurred during subfont execution.");
  // The error output should already be inherited, so no need to print stderr/stdout again.
}

console.log();
console.log("=".repeat(60));
console.log('If you see warnings about AVIF files or "spawn file ENOENT",');
console.log("this demonstrates the issue reported in:");
console.log("https://github.com/assetgraph/assetgraph/issues/1140");
console.log("=".repeat(60));
