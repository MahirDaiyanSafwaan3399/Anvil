"use client";

import { clsx } from "clsx";
import { Check } from "lucide-react";

interface MarginCommentProps {
  status: "VALIDATED" | "INSUFFICIENT" | null;
  feedback: string;
}

export default function MarginComment({ status, feedback }: MarginCommentProps) {
  if (!status) return null;

  return (
    <div className={clsx(
      "lg:absolute lg:-right-[280px] lg:top-0 w-full lg:w-[260px]",
      "mt-4 lg:mt-0 bg-notion-hover px-3 py-2 text-[12px] mono-doc rounded-[4px] border-l-2 shadow-xl animate-in slide-in-from-right-4 duration-300",
      status === "VALIDATED" ? "border-success text-text-primary" : "border-amber-500 text-text-secondary"
    )}>
      <div className="flex items-start gap-2">
        {status === "VALIDATED" && (
          <Check className="w-3 h-3 text-success mt-0.5 shrink-0" />
        )}
        <div>
          <span className={clsx(
            "font-bold text-[10px] uppercase inter-ui block mb-1",
            status === "VALIDATED" ? "text-success" : "text-amber-500"
          )}>
            {status === "VALIDATED" ? "✓ Validated" : "Insufficient"}
          </span>
          <p className="leading-relaxed">
            {feedback}
          </p>
        </div>
      </div>
    </div>
  );
}
