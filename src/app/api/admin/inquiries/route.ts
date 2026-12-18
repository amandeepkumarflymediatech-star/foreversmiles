import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/adminAuth";
import { DbConfigError, isDatabaseConfigured, listInquiries } from "@/lib/db";

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
  }
  if (!isDatabaseConfigured()) {
    return NextResponse.json({ success: true, inquiries: [] });
  }
  try {
    const inquiries = await listInquiries(200);
    return NextResponse.json({ success: true, inquiries });
  } catch (error) {
    if (error instanceof DbConfigError) {
      return NextResponse.json({ success: true, inquiries: [] });
    }
    console.error("[admin/inquiries fallback]", error);
    return NextResponse.json({ success: true, inquiries: [] });
  }
}
