import fs from "node:fs/promises";
import path from "node:path";
import type {
  BlogListEntry,
  GlobalScriptsConfig,
  ManagedPageRecord,
  SeoFilesConfig,
  SeoPageRecord,
} from "@/lib/cms";
import type { InquiryRow } from "@/lib/db";

export interface LocalCmsData {
  blogs: BlogListEntry[];
  seoPages: SeoPageRecord[];
  pages: ManagedPageRecord[];
  scripts: GlobalScriptsConfig;
  seoFiles: SeoFilesConfig;
  inquiries: InquiryRow[];
}

const STORE_PATH = path.join(process.cwd(), "site-data", "cms-store.json");

export async function readLocalCmsStore(
  createDefaults: () => LocalCmsData
): Promise<LocalCmsData> {
  try {
    const raw = await fs.readFile(STORE_PATH, "utf8");
    const parsed = JSON.parse(raw) as Partial<LocalCmsData>;
    const defaults = createDefaults();
    return {
      blogs: Array.isArray(parsed.blogs) ? parsed.blogs : defaults.blogs,
      seoPages: Array.isArray(parsed.seoPages) ? parsed.seoPages : defaults.seoPages,
      pages: Array.isArray(parsed.pages) ? parsed.pages : defaults.pages,
      scripts: parsed.scripts || defaults.scripts,
      seoFiles: parsed.seoFiles || defaults.seoFiles,
      inquiries: Array.isArray(parsed.inquiries) ? parsed.inquiries : [],
    };
  } catch {
    const defaults = createDefaults();
    await writeLocalCmsStore(defaults).catch(() => undefined);
    return defaults;
  }
}

export async function writeLocalCmsStore(data: LocalCmsData): Promise<void> {
  await fs.mkdir(path.dirname(STORE_PATH), { recursive: true });
  await fs.writeFile(STORE_PATH, JSON.stringify(data, null, 2), "utf8");
}
