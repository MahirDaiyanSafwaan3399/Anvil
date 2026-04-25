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
            "w-full min-h-[160px] py-2 text-[18px] mono-doc resize-none border-b border-transparent transition-all",
            "focus:border-amber-500/50 placeholder:text-text-placeholder",
            result?.status === "VALIDATED" && "text-text-secondary cursor-default"
          )}
        />
        
        {result?.status !== "VALIDATED" && (
          <div className="flex items-center justify-between mt-2">
            <span className={clsx(
              "text-[12px] mono-doc",
              wordCount === 0 ? "text-text-placeholder" : 
              wordCount < minWords ? "text-amber-500" : "text-success"
            )}>
              {wordCount} / {minWords} words minimum
            </span>

            {isMinMet && !isSubmitting && (
              <button
                onClick={handleSubmit}
                className="px-4 py-2 bg-amber-500/10 text-amber-500 text-[13px] font-bold inter-ui rounded-[4px] hover:bg-amber-500 hover:text-notion-bg transition-all animate-in fade-in slide-in-from-bottom-2"
              >
                SUBMIT ANSWER
              </button>
            )}

            {isSubmitting && (
              <span className="text-[13px] text-amber-500 mono-doc animate-pulse">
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
