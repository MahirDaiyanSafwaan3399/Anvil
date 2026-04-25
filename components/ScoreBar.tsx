"use client";

interface ScoreBarProps {
  label: string;
  score: number; // 0 to 100
}

export default function ScoreBar({ label, score }: ScoreBarProps) {
  const bars = 10;
  const activeBars = Math.round((score / 100) * bars);

  return (
    <div className="flex items-center justify-between group py-1.5 hover:bg-notion-hover transition-colors px-2 -mx-2 rounded-[4px]">
      <span className="text-[14px] mono-doc text-text-secondary w-48">{label}</span>
      <div className="flex-1 flex items-center gap-0.5 max-w-[200px]">
        {Array.from({ length: bars }).map((_, i) => (
          <div
            key={i}
            className={`h-5 flex-1 border-2 border-black ${
              i < activeBars ? "bg-amber-500" : "bg-white"
            }`}
          />
        ))}
      </div>
      <span className="text-[14px] mono-doc text-text-primary w-8 text-right ml-4">
        {score}
      </span>
    </div>
  );
}
