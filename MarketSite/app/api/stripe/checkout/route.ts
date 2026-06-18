import { NextRequest, NextResponse } from "next/server";
import { stripe } from "@/lib/stripe";
import { createServiceClient } from "@/lib/supabase-server";

export async function POST(request: NextRequest) {
  try {
    const { proposalId } = await request.json();

    if (!proposalId) {
      return NextResponse.json({ error: "Missing proposalId" }, { status: 400 });
    }

    const supabase = await createServiceClient();
    const { data: proposal } = await supabase
      .from("proposals")
      .select("title, client")
      .eq("id", proposalId)
      .single();

    if (!proposal) {
      return NextResponse.json({ error: "Proposal not found" }, { status: 404 });
    }

    const appUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: [
        {
          price_data: {
            currency: "ils",
            product_data: {
              name: proposal.title,
              description: `Web App Development Proposal for ${proposal.client?.company || "Client"}`,
            },
            unit_amount: 5000,
          },
          quantity: 1,
        },
      ],
      mode: "payment",
      success_url: `${appUrl}/proposal/${proposalId}?success=1`,
      cancel_url: `${appUrl}/proposal/${proposalId}`,
      metadata: { proposalId },
    });

    await supabase
      .from("proposals")
      .update({ stripe_session_id: session.id })
      .eq("id", proposalId);

    return NextResponse.json({ url: session.url });
  } catch (error) {
    console.error("Stripe checkout error:", error);
    return NextResponse.json({ error: "Failed to create checkout session" }, { status: 500 });
  }
}
