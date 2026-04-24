import { NextResponse } from "next/server";
import { model } from "@/lib/gemini";

export async function POST(req: Request) {
  try {
    const { question, answer, ideaContext } = await req.json();

    const prompt = `You are a senior startup mentor with Y Combinator experience. 
A founder answered a validation question about their startup. 
Evaluate ONLY whether their answer shows genuine, specific thinking — not whether the idea is good. 

Idea Context: ${ideaContext}
Question: ${question}
Answer: ${answer}

If the answer is vague, generic, or lacks concrete detail: 
respond EXACTLY in this format: INSUFFICIENT — [one specific sentence on what's missing].

If the answer is specific, substantive, and shows real insight: 
respond EXACTLY in this format: VALIDATED — [one insight sentence].

Be terse. Professional. No fluff.`;

    const result = await model.generateContent(prompt);
    const text = result.response.text().trim();

    if (text.startsWith("VALIDATED")) {
      return NextResponse.json({
        status: "VALIDATED",
        feedback: text.replace("VALIDATED — ", "").replace("VALIDATED - ", "")
      });
    } else {
      return NextResponse.json({
        status: "INSUFFICIENT",
        feedback: text.replace("INSUFFICIENT — ", "").replace("INSUFFICIENT - ", "")
      });
    }
  } catch (error) {
    console.error("Evaluation error:", error);
    return NextResponse.json({ error: "Failed to evaluate answer" }, { status: 500 });
  }
}
