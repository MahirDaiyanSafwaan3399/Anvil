import { NextResponse } from "next/server";
import { model } from "@/lib/gemini";

export async function POST(req: Request) {
  try {
    const { brief, answers } = await req.json();

    const prompt = `You are a senior startup strategist. Based on the founder's answers, generate a brutal, realistic 90-day validation roadmap.

FOUNDER'S BRIEF:
Product: ${brief.product}
Audience: ${brief.audience}
Problem: ${brief.problem}

ANSWERS:
${JSON.stringify(answers, null, 2)}

Respond ONLY with a JSON object in the following format:
{
  "scores": {
    "marketClarity": number, // 0-100
    "competitiveAwareness": number,
    "businessViability": number,
    "founderReadiness": number
  },
  "overallScore": number,
  "summary": "string (2 sentences)",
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
  "acquisition": {
    "channel": "string",
    "reasoning": "string",
    "firstAction": "string",
    "target": "string"
  },
  "blindSpots": ["string", "string", "string"]
}

Ensure the roadmap is highly specific to their answers. No generic advice.`;

    const result = await model.generateContent(prompt);
    let text = result.response.text().trim();
    
    // Remove markdown code blocks if present
    text = text.replace(/```json/g, "").replace(/```/g, "").trim();

    return NextResponse.json(JSON.parse(text));
  } catch (error) {
    console.error("Roadmap error:", error);
    return NextResponse.json({ error: "Failed to generate roadmap" }, { status: 500 });
  }
}
