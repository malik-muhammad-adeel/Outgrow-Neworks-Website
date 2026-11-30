import { readdirSync, readFileSync } from "node:fs";
import { join, relative } from "node:path";

const root = process.cwd();
const srcDir = join(root, "src");
const marker = "[PLACEHOLDER";
const matches = [];

function walk(directory) {
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    const fullPath = join(directory, entry.name);

    if (entry.isDirectory()) {
      walk(fullPath);
      continue;
    }

    if (!entry.isFile()) {
      continue;
    }

    const lines = readFileSync(fullPath, "utf8").split(/\r?\n/);
    lines.forEach((line, index) => {
      if (line.includes(marker)) {
        matches.push(`${relative(root, fullPath).replaceAll("\\", "/")}:${index + 1}`);
      }
    });
  }
}

walk(srcDir);

if (matches.length > 0) {
  console.error("Placeholder strings found:");
  for (const match of matches) {
    console.error(`  ${match}`);
  }
  process.exit(1);
}

console.log("No placeholder strings found under src/.");
