// Imports every built entry (dist/<entry>.js) in Node, where there's no DOM, and fails if one throws: nothing in
// @rangex/editor may touch the DOM when it's imported, so every entry (e.g. createLinkSchema from
// @rangex/editor/link) can be imported on a server. Run it after the build.
import { readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const packageDir = join(dirname(fileURLToPath(import.meta.url)), "..");

const featureNames = readdirSync(join(packageDir, "src/Exports"), { withFileTypes: true })
  .filter((dirent) => dirent.isDirectory())
  .map((dirent) => dirent.name);

const entryNames = ["index", ...featureNames];

const failures = [];

for (const entryName of entryNames) {
  const entryURL = pathToFileURL(join(packageDir, "dist", `${entryName}.js`));

  try {
    await import(entryURL.href);
  } catch (error) {
    failures.push(`${entryName}: ${error instanceof Error ? error.message : String(error)}`);
  }
}

if (failures.length) {
  console.error(`These entries can't be imported without a DOM:\n${failures.join("\n")}`);
  process.exit(1);
}

console.log(`All ${entryNames.length} entries can be imported without a DOM.`);
