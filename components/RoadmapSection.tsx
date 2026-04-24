"use client";

import { useState, useEffect } from "react";
import ScoreBar from "./ScoreBar";
import { clsx } from "clsx";

interface RoadmapData {
  scores: {
    marketClarity: number;
    competitiveAwareness: number;
    businessViability: number;
    founderReadiness: number;
  };
  overallScore: number;
  summary: string;
  phases: Array<{
    title: string;
    headline: string;
    tasks: string[];
    metric: string;
    warning: string;
  }>;
  acquisition: {
    channel: string;
    reasoning: string;
    firstAction: string;
    target: string;
  };
  blindSpots: string[];
}

export default function RoadmapSection({ data, onPublish }: { data: RoadmapData, onPublish: () => void }) {
  const [completedTasks, setCompletedTasks] = useState<Record<string, boolean>>({});

  const toggleTask = (phase: number, index: number) => {
    const key = `${phase}-${index}`;
    setCompletedTasks(prev => {
      const newState = { ...prev, [key]: !prev[key] };
      localStorage.setItem("anvil_tasks", JSON.stringify(newState));
      return newState;
    });
  };

  useEffect(() => {
    const saved = localStorage.getItem("anvil_tasks");
    if (saved) setCompletedTasks(JSON.parse(saved));
  }, []);

  return (
    <div className="space-y-16 animate-in fade-in slide-in-from-bottom-8 duration-1000">
      <header className="space-y-8">
        <h2 className="text-[32px] font-bold mono-doc flex items-center gap-3">
          <span className="text-[40px]">🗺</span> Your Roadmap
        </h2>
        
        <hr className="border-t border-notion-border" />

        <div className="space-y-6">
          <p className="text-[11px] font-semibold text-text-secondary uppercase tracking-widest inter-ui">
            VALIDATION SCORE
          </p>
          
          <div className="space-y-1">
            <ScoreBar label="Market Clarity" score={data.scores.marketClarity} />
            <ScoreBar label="Competitive Awareness" score={data.scores.competitiveAwareness} />
            <ScoreBar label="Business Viability" score={data.scores.businessViability} />
            <ScoreBar label="Founder Readiness" score={data.scores.founderReadiness} />
          </div>

          <div className="pt-4 space-y-4">
            <div className="flex items-baseline gap-4">
              <span className="text-[11px] font-semibold text-text-secondary uppercase tracking-widest inter-ui">Overall:</span>
              <span className="text-[24px] font-bold text-amber-500 mono-doc">{data.overallScore} / 100</span>
            </div>
            <p className="text-[15px] italic text-text-secondary mono-doc leading-relaxed max-w-[600px]">
              &quot;{data.summary}&quot;
            </p>
          </div>
        </div>
      </header>

      <hr className="border-t border-notion-border" />

      {data.phases.map((phase, pIdx) => (
        <div key={pIdx} className="space-y-8">
          <div className="space-y-4">
            <p className="text-[11px] font-bold text-amber-500 inter-ui uppercase tracking-widest">
              {phase.title}
            </p>
            <h3 className="text-[20px] font-bold mono-doc leading-tight">
              {phase.headline}
            </h3>
          </div>

          <div className="space-y-3">
            {phase.tasks.map((task, tIdx) => (
              <div 
                key={tIdx} 
                onClick={() => toggleTask(pIdx, tIdx)}
                className="flex items-start gap-3 cursor-pointer group"
              >
                <div className={clsx(
                  "w-4 h-4 border mt-1 flex items-center justify-center transition-colors rounded-[2px]",
                  completedTasks[`${pIdx}-${tIdx}`] 
                    ? "bg-amber-500 border-amber-500" 
                    : "border-notion-border group-hover:border-text-placeholder"
                )}>
                  {completedTasks[`${pIdx}-${tIdx}`] && (
                    <svg className="w-3 h-3 text-notion-bg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={4} d="M5 13l4 4L19 7" />
                    </svg>
                  )}
                </div>
                <span className={clsx(
                  "text-[15px] mono-doc leading-relaxed",
                  completedTasks[`${pIdx}-${tIdx}`] ? "text-text-placeholder line-through decoration-text-subtle" : "text-text-primary"
                )}>
                  {task}
                </span>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
            <div className="space-y-1">
              <p className="text-[11px] font-semibold text-text-secondary uppercase tracking-widest inter-ui">Primary Metric</p>
              <p className="text-[15px] mono-doc">{phase.metric}</p>
            </div>
            <div className="pl-4 border-l-2 border-amber-500 bg-amber-500/5 py-2">
              <p className="text-[11px] font-semibold text-amber-500 uppercase tracking-widest inter-ui">⚠ Warning Sign</p>
              <p className="text-[14px] mono-doc text-text-secondary">{phase.warning}</p>
            </div>
          </div>
          
          {pIdx < data.phases.length - 1 && <hr className="border-t border-notion-border/50" />}
        </div>
      ))}

      <hr className="border-t border-notion-border" />

      <section className="space-y-8">
        <p className="text-[11px] font-semibold text-text-secondary uppercase tracking-widest inter-ui">CUSTOMER ACQUISITION</p>
        
        <div className="space-y-4">
          <div className="grid grid-cols-3 py-1 border-b border-notion-border/30">
            <span className="text-[13px] text-text-secondary inter-ui">Primary Channel</span>
            <span className="col-span-2 text-[15px] mono-doc">{data.acquisition.channel}</span>
          </div>
          <div className="grid grid-cols-3 py-1 border-b border-notion-border/30">
            <span className="text-[13px] text-text-secondary inter-ui">Why</span>
            <span className="col-span-2 text-[15px] mono-doc">{data.acquisition.reasoning}</span>
          </div>
          <div className="grid grid-cols-3 py-1 border-b border-notion-border/30">
            <span className="text-[13px] text-text-secondary inter-ui">First Action</span>
            <span className="col-span-2 text-[15px] mono-doc">{data.acquisition.firstAction}</span>
          </div>
          <div className="grid grid-cols-3 py-1 border-b border-notion-border/30">
            <span className="text-[13px] text-text-secondary inter-ui">Week One Target</span>
            <span className="col-span-2 text-[15px] mono-doc">{data.acquisition.target}</span>
          </div>
        </div>
      </section>

      <hr className="border-t border-notion-border" />

      <section className="space-y-8">
        <p className="text-[11px] font-semibold text-text-secondary uppercase tracking-widest inter-ui">BLIND SPOTS</p>
        <div className="space-y-4">
          {data.blindSpots.map((spot, i) => (
            <div key={i} className="flex items-center gap-3">
              <span className="text-amber-500">⚠</span>
              <p className="text-[15px] mono-doc">{spot}</p>
            </div>
          ))}
        </div>
      </section>

      <hr className="border-t border-notion-border" />

      <div className="flex items-center gap-4 py-12">
        <button 
          onClick={onPublish}
          className="px-6 py-3 bg-amber-500 text-notion-bg text-[14px] font-bold inter-ui rounded-[4px] hover:bg-amber-600 transition-all"
        >
          Publish to The Arena →
        </button>
        <button className="px-6 py-3 bg-transparent text-text-primary text-[14px] font-bold inter-ui rounded-[4px] border border-notion-border hover:bg-notion-hover transition-all">
          Download PDF
        </button>
      </div>
    </div>
  );
}
