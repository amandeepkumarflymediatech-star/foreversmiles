import fs from "node:fs";
import Module, { createRequire } from "node:module";
import path from "node:path";

const require = createRequire(import.meta.url);
const ROOT = process.cwd();

function loadEnvFile(filePath) {
  if (!fs.existsSync(filePath)) return;
  const content = fs.readFileSync(filePath, "utf8");
  for (const rawLine of content.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith("#")) continue;
    const eqIdx = line.indexOf("=");
    if (eqIdx === -1) continue;
    const key = line.slice(0, eqIdx).trim();
    let value = line.slice(eqIdx + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    if (!(key in process.env)) {
      process.env[key] = value;
    }
  }
}

loadEnvFile(path.join(ROOT, ".env.local"));
loadEnvFile(path.join(ROOT, ".env"));

const ts = require("typescript");

// Resolve `@/*` path alias to `<ROOT>/src/*` and compile `.ts` modules on the fly
const origResolveFilename = Module._resolveFilename;
Module._resolveFilename = function (request, parent, isMain, options) {
  if (request.startsWith("@/")) {
    const target = path.join(ROOT, "src", request.slice(2));
    return origResolveFilename.call(this, target, parent, isMain, options);
  }
  return origResolveFilename.call(this, request, parent, isMain, options);
};

require.extensions[".ts"] = function (mod, filename) {
  const source = fs.readFileSync(filename, "utf8");
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2020,
      esModuleInterop: true,
      skipLibCheck: true,
    },
    fileName: filename,
  });
  return mod._compile(outputText, filename);
};

async function main() {
  const { isDatabaseConfigured } = require(path.join(ROOT, "src/lib/db.ts"));
  if (!isDatabaseConfigured()) {
    console.error(
      "MySQL is not configured. Please set DATABASE_URL or MYSQL_USER & MYSQL_DATABASE in .env.local."
    );
    process.exitCode = 1;
    return;
  }

  const syncAudit = process.argv.includes("--sync-audit");
  const { seedLiveDatabase, closePool } = require(path.join(ROOT, "src/lib/cms.ts"));
  console.log(
    syncAudit
      ? "Connecting to MySQL and syncing Forever Smiles audit updates..."
      : "Connecting to MySQL and seeding Forever Smiles CMS tables..."
  );
  try {
    const counts = await seedLiveDatabase({ syncAudit });
    console.log("Live seed completed successfully:");
    console.log(`  blogs:         ${counts.blogs}`);
    console.log(`  seo_pages:     ${counts.seoPages}`);
    console.log(`  pages_content: ${counts.pages}`);
    console.log(`  site_settings: ${counts.siteSettings}`);
    console.log(`  inquiries:     ${counts.inquiries}`);
  } finally {
    await closePool();
  }
}

main().catch((err) => {
  console.error("Live seed failed:", err instanceof Error ? err.message : err);
  process.exitCode = 1;
});
