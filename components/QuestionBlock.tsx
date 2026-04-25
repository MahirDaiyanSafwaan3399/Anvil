"use client";

import { useState, useEffect } from "react";
import { clsx } from "clsx";
import MarginComment from "./MarginComment";

interface QuestionBlockProps {
  label: string;
  question: string;
  placeholder: string;
  minWords?: number;
  onValidate: (answer: string) => Promise<{ status: "VALIDATED" | "INSUFFICIENT"; feedback: string }>;
  disabled?: boolean;
  active?: boolean;
}

export default function QuestionBlock({
  label,
  question,
  placeholder,
  minWords = 0,
  onValidate,
  disabled = false,
  active = true
}: QuestionBlockProps) {
  const [answer, setAnswer] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [result, setResult] = useState<{ status: "VALIDATED" | "INSUFFICIENT"; feedback: string } | null>(null);

  const wordCount = answer.trim().split(/\s+/).filter(Boolean).length;
  const isMinMet = wordCount >= minWords;

  const handleSubmit = async () => {
    if (!isMinMet || isSubmitting) return;
    setIsSubmitting(true);
    try {
      const res = await onValidate(answer);
      setResult(res);
    } catch (error) {
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className={clsx(
      "relative space-y-6 transition-opacity duration-500",
      disabled ? "opacity-30 pointer-events-none" : "opacity-100"
    )}>
      <div className="space-y-4">
        <p className="text-[15px] font-semibold text-text-secondary uppercase tracking-widest inter-ui">
          {label}
        </p>
        <p className="text-[22px] font-bold mono-doc leading-relaxed">
          {question}
        </p>
      </div>

      <div className="group relative">
        <textarea
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
          placeholder={placeholder}
          disabled={result?.status === "VALIDATED" || isSubmitting}
          className={clsx(
            "w-full min-h-[160px] py-2 text-[18px] mono-doc resize-none border-b-2 border-black transition-all bg-transparent",
            "focus:bg-amber-500/5 placeholder:text-text-placeholder",
            result?.status === "VALIDATED" && "text-text-secondary cursor-default bg-notion-hover/5 border-dashed"
          )}
        />
        
        {result?.status !== "VALIDATED" && (
          <div className="flex items-center justify-between mt-4">
            <span className={clsx(
              "text-[12px] mono-doc font-bold",
              wordCount === 0 ? "text-text-placeholder" : 
              wordCount < minWords ? "text-amber-500" : "text-success"
            )}>
              {wordCount} / {minWords} words minimum
            </span>

            {isMinMet && !isSubmitting && (
              <button
                onClick={handleSubmit}
                className="px-6 py-2 bg-amber-500 text-black text-[14px] font-black inter-ui brutal-btn uppercase tracking-tight animate-in fade-in slide-in-from-bottom-2"
              >
                SUBMIT ANSWER
              </button>
            )}

            {isSubmitting && (
              <span className="text-[14px] text-black font-black mono-doc animate-pulse">
                EVALUATING...
              </span>
            )}
          </div>
        )}
      </div>

      <MarginComment 
        status={result?.status || null} 
        feedback={result?.feedback || ""} 
      />
    </div>
  );
}
