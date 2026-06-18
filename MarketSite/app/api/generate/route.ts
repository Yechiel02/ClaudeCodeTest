import { NextRequest, NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";
import { createClient } from "@/lib/supabase-server";

const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

function fixJson(raw: string): string {
  // Escape literal newlines/carriage returns inside JSON string values
  let result = "";
  let inString = false;
  let escaped = false;
  for (let i = 0; i < raw.length; i++) {
    const ch = raw[i];
    if (escaped) { result += ch; escaped = false; continue; }
    if (ch === "\\" && inString) { result += ch; escaped = true; continue; }
    if (ch === '"') { inString = !inString; result += ch; continue; }
    if (inString && ch === "\n") { result += "\\n"; continue; }
    if (inString && ch === "\r") { result += "\\r"; continue; }
    result += ch;
  }
  // Remove trailing commas before } or ]
  return result.replace(/,(\s*[}\]])/g, "$1");
}

const SYSTEM_PROMPT = `You are a professional proposal writer. Generate a complete Web App Development Proposal based on the user's description.

Return ONLY a valid JSON object with this exact structure (no markdown, no explanation, just JSON):

{
  "coverLetter": "Full cover letter text addressed to the client",
  "about": "About the sender's company paragraph",
  "portfolio": "Brief portfolio mention sentence",
  "coreFeatures": ["Feature 1", "Feature 2", "Feature 3"],
  "integrations": [
    {"name": "Integration name", "description": "What it does"}
  ],
  "websiteStructure": ["Homepage", "About Us", "Products/Services", "Checkout", "Dashboard", "Contact Us"],
  "appStructure": ["Home Screen", "Product Listing", "Cart", "Checkout", "Profile", "Settings"],
  "approach": {
    "planning": ["Step one", "Step two", "Step three"],
    "design": ["Step one", "Step two", "Step three"],
    "build": ["Step one", "Step two", "Step three"],
    "testTrain": ["Step one", "Step two", "Step three"],
    "launch": ["Step one", "Step two", "Step three"],
    "support": ["Ongoing monitoring", "Bug fixes", "Monthly optimization reports"]
  },
  "timeline": [
    {"phase": "Planning", "date": "Week 1-2"},
    {"phase": "Design", "date": "Week 3-4"},
    {"phase": "Build", "date": "Week 5-10"},
    {"phase": "Test & Train", "date": "Week 11-12"},
    {"phase": "Launch", "date": "Week 13"},
    {"phase": "Support", "date": "Ongoing"}
  ],
  "costItems": [
    {"name": "Item description", "price": 5000, "qty": 1}
  ],
  "totalCost": 15000,
  "paymentTerms": "50% deposit upon project start, 25% at design completion, 25% at launch",
  "terms": "Full terms and conditions paragraph"
}

Make all content professional, specific to the project described, and compelling. Adapt the structure sections based on the project type.`;

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const { description, clientFirstName, clientLastName, clientCompany, clientAddress, clientCity, clientState, clientPostalCode, senderName, senderCompany } = body;

    if (!description || !clientFirstName || !clientCompany || !senderName || !senderCompany) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const userMessage = `
Project Description: ${description}

Sender: ${senderName} from ${senderCompany}
Client: ${clientFirstName} ${clientLastName} from ${clientCompany}
Client Address: ${clientAddress}, ${clientCity}, ${clientState} ${clientPostalCode}

Generate a complete, professional proposal for this project. Make it specific and compelling.
`;

    const message = await anthropic.messages.create({
      model: "claude-sonnet-4-6",
      max_tokens: 4096,
      system: SYSTEM_PROMPT,
      messages: [{ role: "user", content: userMessage }],
    });

    const rawText = message.content[0].type === "text" ? message.content[0].text : "";
    const jsonMatch = rawText.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      throw new Error("Claude did not return valid JSON");
    }
    const fixedJson = fixJson(jsonMatch[0]);
    let content;
    try {
      content = JSON.parse(fixedJson);
    } catch (parseErr) {
      // Log the area around the error for debugging
      if (parseErr instanceof SyntaxError) {
        const match = parseErr.message.match(/position (\d+)/);
        if (match) {
          const pos = parseInt(match[1]);
          console.error("JSON error context:", JSON.stringify(fixedJson.slice(Math.max(0, pos - 50), pos + 50)));
        }
      }
      throw parseErr;
    }

    const title = `${clientCompany} — Web App Development Proposal`;

    const { data: proposal, error: dbError } = await supabase
      .from("proposals")
      .insert({
        user_id: user.id,
        title,
        status: "draft",
        client: {
          firstName: clientFirstName,
          lastName: clientLastName,
          company: clientCompany,
          address: clientAddress || "",
          city: clientCity || "",
          state: clientState || "",
          postalCode: clientPostalCode || "",
        },
        content,
        sender: { name: senderName, company: senderCompany },
      })
      .select("id")
      .single();

    if (dbError) throw dbError;

    return NextResponse.json({ id: proposal.id });
  } catch (error) {
    console.error("Generate error:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Generation failed" },
      { status: 500 }
    );
  }
}
