import { spawnSync } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";

import { convertToJson } from "../src/app/ui/lib/convertTemplateData";

/**
 * This is a helper script to run convertToJson() and write its console.info
 * output to the locale files in src/app/ui/locales/wiki-software-template/.
 *
 * Run with: npm run convert:template-data
 */

const templateDir = path.resolve(
  import.meta.dirname,
  "../src/app/ui/locales/wiki-software-template",
);

/*
 * Catalog supported language code -> osm.wiki language code
 * used for generation the files in /src/app/ui/locales/wiki-software-template 
 * and do not match 1:1.
 */
const fileNames: Record<string, string> = {
  no: "nb-NO",
  "zh-hans": "zh_Hans",
  "zh-hant": "zh-Hant",
  "yue-hant": "yue",
};

function captureConvertToJsonOutput(): string {
  let output = "";
  const originalInfo = console.info;
  console.info = (message: unknown) => {
    output = String(message);
  };

  try {
    convertToJson();
  } finally {
    console.info = originalInfo;
  }

  return output;
}

function formatWithOxfmt(files: string[]) {
  const require = createRequire(import.meta.url);
  const oxfmtBin = path.join(
    path.dirname(require.resolve("oxfmt/package.json")),
    "bin/oxfmt",
  );

  const result = spawnSync(process.execPath, [oxfmtBin, "--write", ...files], {
    stdio: "inherit",
  });

  if (result.status !== 0) {
    throw new Error(`oxfmt exited with code ${result.status}`);
  }
}

function main() {
  const output = captureConvertToJsonOutput();

  if (!output) {
    throw new Error("convertToJson() did not print anything to console.info");
  }

  const files = JSON.parse(output) as Record<
    string,
    Record<string, { label?: string; description?: string }>
  >;

  mkdirSync(templateDir, { recursive: true });

  const written: string[] = [];

  for (const [lang, content] of Object.entries(files)) {
    const fileName = `${fileNames[lang] ?? lang}.json`;
    const filePath = path.join(templateDir, fileName);

    // Write compact JSON and let oxfmt apply the repo formatting, so short
    // objects are collapsed onto one line as in the existing locale files.
    writeFileSync(filePath, JSON.stringify(content));
    written.push(filePath);

    console.info(`Written ${path.relative(process.cwd(), filePath)}`);
  }

  formatWithOxfmt(written);
}

main();
