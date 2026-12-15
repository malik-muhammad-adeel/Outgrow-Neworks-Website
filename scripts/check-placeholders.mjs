import { readdirSync, readFileSync } from "node:fs";
import { join, relative } from "node:path";

const root = process.cwd();
const srcDir = join(root, "src");
const demoPath = join(srcDir, "content", "demo.ts");
const marker = "[PLACEHOLDER";

function sourceFiles(directory) {
  const files = [];

  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    const fullPath = join(directory, entry.name);

    if (entry.isDirectory()) {
      files.push(...sourceFiles(fullPath));
    } else if (entry.isFile()) {
      files.push(fullPath);
    }
  }

  return files;
}

function displayPath(file) {
  return relative(root, file).replaceAll("\\", "/");
}

const files = sourceFiles(srcDir);
const placeholders = [];

for (const file of files) {
  const lines = readFileSync(file, "utf8").split(/\r?\n/);

  lines.forEach((line, index) => {
    if (line.trimStart().startsWith("// DEMO")) {
      return;
    }

    if (line.includes(marker)) {
      placeholders.push(`${displayPath(file)}:${index + 1}`);
    }
  });
}

const demoEntries = [];
const demoLines = readFileSync(demoPath, "utf8").split(/\r?\n/);

for (let index = 0; index < demoLines.length; index += 1) {
  const comment = demoLines[index].match(/^\s*\/\/\s*DEMO\s*(.*)$/);
  if (!comment) {
    continue;
  }

  const declaration = demoLines.slice(index + 1).find((line) => line.trim() !== "");
  const match = declaration?.match(/^\s*export const (\w+)\s*=\s*(.+);?\s*$/);
  if (!match) {
    continue;
  }

  demoEntries.push({
    name: match[1],
    value: match[2].replace(/;\s*$/, "").trim(),
    note: comment[1].trim(),
  });
}

const demoInUse = [];

for (const entry of demoEntries) {
  const namePattern = new RegExp(`\\b${entry.name}\\b`);
  const usedIn = files
    .filter((file) => file !== demoPath && namePattern.test(readFileSync(file, "utf8")))
    .map(displayPath);

  if (usedIn.length > 0) {
    demoInUse.push({ ...entry, usedIn });
  }
}

let failed = false;

if (placeholders.length > 0) {
  console.error("Placeholder strings found:");
  for (const match of placeholders) {
    console.error(`  ${match}`);
  }
  failed = true;
}

if (demoInUse.length > 0) {
  console.error("DEMO values still in use:");
  for (const entry of demoInUse) {
    console.error(`  ${entry.name} = ${entry.value} (${entry.note}) — ${entry.usedIn.join(", ")}`);
  }
  failed = true;
}

if (failed) {
  process.exit(1);
}

console.log("No placeholder strings found under src/.");
console.log(`No DEMO values in use (${demoEntries.length} defined in src/content/demo.ts).`);
