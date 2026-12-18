import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/adminAuth";
import { getGlobalScripts, saveGlobalScripts } from "@/lib/cms";

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
  }
  try {
    const scripts = await getGlobalScripts();
    return NextResponse.json({ success: true, ...scripts });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to load global scripts.";
    return NextResponse.json({ success: false, message }, { status: 500 });
  }
}

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
  }
  try {
    const body = (await request.json()) as {
      headerScripts?: string;
      footerScripts?: string;
    };
    await saveGlobalScripts({
      headerScripts: body.headerScripts ?? "",
      footerScripts: body.footerScripts ?? "",
    });
    return NextResponse.json({ success: true });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to save global scripts.";
    return NextResponse.json({ success: false, message }, { status: 500 });
  }
}
