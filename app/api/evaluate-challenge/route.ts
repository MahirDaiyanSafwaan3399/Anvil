import { NextResponse } from "next/server";
import { model } from "@/lib/gemini";

export async function POST(req: Request) {
  try {
    const { challenge, ideaContext } = await req.json();

    const prompt = `A founder posted a startup idea to a public community. Another person is challenging it. 
Evaluate whether the challenge is specific and substantive — it must identify a specific flawed assumption with reasoning. 

Idea Context: ${ideaContext}
Challenge: ${challenge}

If the challenge is generic, vague, or just simple criticism without reasoning: 
respond EXACTLY: INSUFFICIENT — [what's missing].

If the challenge is specific, substantive, and identifies a real flaw: 
respond EXACTLY: APPROVED — [one sentence acknowledgment].

Be terse. Professional. No fluff.`;

    const result = await model.generateContent(prompt);
    const text = result.response.text().trim();

    if (text.startsWith("APPROVED")) {
      return NextResponse.json({
        status: "APPROVED",
        feedback: text.replace("APPROVED — ", "").replace("APPROVED - ", "")
      });
    } else {
      return NextResponse.json({
        status: "INSUFFICIENT",
        feedback: text.replace("INSUFFICIENT — ", "").replace("INSUFFICIENT - ", "")
      });
    }
  } catch (error) {
    console.error("Challenge evaluation error:", error);
    return NextResponse.json({ error: "Failed to evaluate challenge" }, { status: 500 });
  }
}
