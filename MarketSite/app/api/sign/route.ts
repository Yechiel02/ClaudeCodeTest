import { NextRequest, NextResponse } from "next/server";
import { createServiceClient } from "@/lib/supabase-server";

export async function POST(request: NextRequest) {
  try {
    const { proposalId, signatureData } = await request.json();

    if (!proposalId || !signatureData) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const supabase = await createServiceClient();

    const { error } = await supabase
      .from("proposals")
      .update({
        signature: signatureData,
        status: "signed",
      })
      .eq("id", proposalId);

    if (error) throw error;

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Sign error:", error);
    return NextResponse.json({ error: "Failed to save signature" }, { status: 500 });
  }
}
