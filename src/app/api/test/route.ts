// app/api/check-db/route.ts
import { NextRequest, NextResponse } from "next/server";
import { db } from "../../lib/db";

export async function GET(req: NextRequest) {
  try {
    await db.query("SELECT 1");
    return NextResponse.json({ status: "MySQL server connected ✅" });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ status: "MySQL server not connected ❌" }, { status: 500 });
  }
}
