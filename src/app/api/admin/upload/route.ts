import fs from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/adminAuth";

const ALLOWED_EXT = new Set([".png", ".jpg", ".jpeg", ".webp", ".gif"]);
const ALLOWED_FOLDERS = new Set(["blogs", "banners", "gallery", "services", "seo"]);
const MAX_BYTES = 5 * 1024 * 1024;

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
  }

  try {
    const formData = await request.formData();
    const file = formData.get("file");
    const folderRaw = String(formData.get("folder") || "blogs").toLowerCase();
    const folder = ALLOWED_FOLDERS.has(folderRaw) ? folderRaw : "blogs";

    if (!(file instanceof File)) {
      return NextResponse.json(
        { success: false, message: "No image file provided." },
        { status: 400 }
      );
    }

    if (file.size > MAX_BYTES) {
      return NextResponse.json(
        { success: false, message: "Image must be 5MB or smaller." },
        { status: 400 }
      );
    }

    const ext = path.extname(file.name).toLowerCase();
    if (!ALLOWED_EXT.has(ext)) {
      return NextResponse.json(
        { success: false, message: "Allowed formats: PNG, JPG, JPEG, WEBP, GIF." },
        { status: 400 }
      );
    }

    const safeBase = path
      .basename(file.name, ext)
      .toLowerCase()
      .replace(/[^a-z0-9-_]/g, "-")
      .replace(/-+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 60);
    const filename = `${safeBase || "image"}-${Date.now()}${ext}`;

    const uploadDir = path.join(
      process.cwd(),
      "public",
      "assets",
      "images",
      folder,
      "uploads"
    );
    await fs.mkdir(uploadDir, { recursive: true });
    const buf = Buffer.from(await file.arrayBuffer());
    await fs.writeFile(path.join(uploadDir, filename), buf);

    return NextResponse.json({
      success: true,
      url: `/assets/images/${folder}/uploads/${filename}`,
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Image upload failed.";
    return NextResponse.json({ success: false, message }, { status: 500 });
  }
}
