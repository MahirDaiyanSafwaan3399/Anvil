import { NextResponse } from "next/server";
import { model } from "@/lib/gemini";

export async function POST(req: Request) {
  try {
    const { brief, answers } = await req.json();

    const prompt = `You are a senior startup strategist and VC. Based on the founder's answers, generate a sophisticated, visually-mappable 90-day strategic roadmap.

FOUNDER'S BRIEF:
Product: ${brief.product}
Audience: ${brief.audience}
Problem: ${brief.problem}

ANSWERS:
${JSON.stringify(answers, null, 2)}

Respond ONLY with a JSON object in the following format:
{
  "scores": {
    "marketClarity": number, 
    "competitiveAwareness": number,
    "businessViability": number,
    "founderReadiness": number
  },
  "overallScore": number,
  "summary": "string (2 sentences)",
  "mermaidFlow": "string (Valid Mermaid.js flowchart syntax: graph TD; A[Start] --> B[...])",
  "marketInsights": {
    "competitorStrategies": "string (brutal analysis of what incumbents do to win)",
    "marketGap": "string (the specific opening the founder can exploit)"
  },
  "phases": [
    {
      "title": "DAYS 1—30",
      "headline": "string",
      "tasks": ["string", "string", "string", "string", "string"],
      "metric": "string",
      "warning": "string"
    },
    {
      "title": "DAYS 31—60",
      "headline": "string",
      "tasks": ["string", "string", "string", "string", "string"],
      "metric": "string",
      "warning": "string"
    },
    {
      "title": "DAYS 61—90",
      "headline": "string",
      "tasks": ["string", "string", "string", "string", "string"],
      "metric": "string",
      "warning": "string"
    }
  ],
  "contentPlan": {
    "coreNarrative": "string",
    "channels": ["string", "string"],
    "firstCampaign": "string"
  },
  "futureStrategy": "string (how this scales from 0 to 1 and beyond)",
  "acquisition": {
    "channel": "string",
    "reasoning": "string",
    "firstAction": "string",
    "target": "string"
  },
  "blindSpots": ["string", "string", "string"]
}

The mermaidFlow should represent the 'Path to Traction'. 
Rules for Mermaid:
1. Start with 'graph TD;'.
2. Use ONLY simple alphanumeric IDs (e.g., A, B, C).
3. YOU MUST use double quotes for EVERY label: A["Label Here"] --> B["Next Step"].
4. Avoid any special characters like &, #, (, ) inside labels.
5. Do not use Markdown backticks.
Ensure the strategic advice is advanced and actionable.`;

    const result = await model.generateContent(prompt);
    let text = result.response.text().trim();
    text = text.replace(/```json/g, "").replace(/```/g, "").trim();

    return NextResponse.json(JSON.parse(text));
  } catch (error) {
    console.error("Roadmap error:", error);
    return NextResponse.json({ error: "Failed to generate roadmap" }, { status: 500 });
  }
}
