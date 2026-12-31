import fs from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";

const ALLOWED_FOLDERS = new Set([
  "blogs",
  "banners",
  "gallery",
  "services",
  "seo",
]);
const SAFE_FILENAME_REGEX = /^[a-zA-Z0-9._-]+$/;

const MIME_BY_EXT: Record<string, string> = {
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".gif": "image/gif",
};

export const dynamic = "force-dynamic";

export async function GET(
  _request: Request,
  context: { params: Promise<{ folder: string; filename: string }> }
) {
  const { folder, filename } = await context.params;
  const cleanFolder = (folder || "").toLowerCase();

  if (
    !ALLOWED_FOLDERS.has(cleanFolder) ||
    !filename ||
    filename.includes("..") ||
    !SAFE_FILENAME_REGEX.test(filename)
  ) {
    return NextResponse.json({ success: false, message: "Not found." }, { status: 404 });
  }

  const ext = path.extname(filename).toLowerCase();
  const contentType = MIME_BY_EXT[ext];
  if (!contentType) {
    return NextResponse.json({ success: false, message: "Not found." }, { status: 404 });
  }

  const uploadsRoot = path.resolve(
    process.cwd(),
    "public",
    "assets",
    "images",
    cleanFolder,
    "uploads"
  );
  const filePath = path.resolve(uploadsRoot, filename);

  if (!filePath.startsWith(uploadsRoot + path.sep)) {
    return NextResponse.json({ success: false, message: "Not found." }, { status: 404 });
  }

  try {
    const fileBuffer = await fs.readFile(filePath);
    return new NextResponse(fileBuffer, {
      status: 200,
      headers: {
        "Content-Type": contentType,
        "Content-Length": String(fileBuffer.byteLength),
        "Cache-Control": "public, max-age=31536000, immutable",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch {
    return NextResponse.json({ success: false, message: "Not found." }, { status: 404 });
  }
}
