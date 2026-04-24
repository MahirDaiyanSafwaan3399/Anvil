import { NextResponse } from "next/server";
import { model } from "@/lib/gemini";

export async function POST(req: Request) {
  try {
    const { brief } = await req.json();

    const prompt = `You are a high-level startup validator. A founder has submitted their brief:
Product: ${brief.product}
Target Audience: ${brief.audience}
Problem: ${brief.problem}

Generate 8 tailored, sector-specific validation questions divided into three rounds. 
These questions should be BRUTALLY specific to their industry. No generic questions like "who is your customer". 
Instead, if it's a medical app, ask about HIPPA or clinical trials. If it's a D2C brand, ask about CAC and supply chain.

Respond ONLY with a JSON object in this format:
{
  "market": [
    "Specific question 1 about market reality",
    "Specific question 2 about market reality",
    "Specific question 3 about market reality"
  ],
  "business": [
    "Specific question 1 about business viability",
    "Specific question 2 about business viability",
    "Specific question 3 about business viability"
  ],
  "founder": [
    "Specific question 1 about founder fit",
    "Specific question 2 about founder fit"
  ]
}

Make the questions difficult. Force the founder to think deeply about their specific sector.`;

    const result = await model.generateContent(prompt);
    let text = result.response.text().trim();
    text = text.replace(/```json/g, "").replace(/```/g, "").trim();

    return NextResponse.json(JSON.parse(text));
  } catch (error) {
    console.error("Question generation error:", error);
    return NextResponse.json({ error: "Failed to generate tailored questions" }, { status: 500 });
  }
}
