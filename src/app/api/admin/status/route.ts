import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/adminAuth";
import { getCmsStorageStatus } from "@/lib/cms";

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
  }
  const status = await getCmsStorageStatus();
  return NextResponse.json({ success: true, ...status });
}
