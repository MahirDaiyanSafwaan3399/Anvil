"use client";

import { useState, useEffect } from "react";
import ScoreBar from "./ScoreBar";
import Mermaid from "./Mermaid";
import { clsx } from "clsx";
import { TrendingUp, Target, ShieldAlert, Zap, Globe, FileText } from "lucide-react";

interface RoadmapData {
  scores: {
    marketClarity: number;
    competitiveAwareness: number;
    businessViability: number;
    founderReadiness: number;
  };
  overallScore: number;
  summary: string;
  mermaidFlow: string;
  marketInsights: {
    competitorStrategies: string;
    marketGap: string;
  };
  phases: Array<{
    title: string;
    headline: string;
    tasks: string[];
    metric: string;
    warning: string;
  }>;
  contentPlan: {
    coreNarrative: string;
    channels: string[];
    firstCampaign: string;
  };
  futureStrategy: string;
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
    <div className="space-y-16 animate-in fade-in slide-in-from-bottom-8 duration-1000 pb-20">
      <header className="space-y-8">
        <h2 className="text-[32px] font-bold mono-doc flex items-center gap-3">
          <span className="text-[40px]">🗺</span> Strategic Command
        </h2>
        
        <hr className="border-t border-notion-border" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="space-y-6">
            <p className="text-[11px] font-semibold text-text-secondary uppercase tracking-widest inter-ui flex items-center gap-2">
              <TrendingUp className="w-3 h-3" /> VALIDATION SCORE
            </p>
            <div className="space-y-1">
              <ScoreBar label="Market Clarity" score={data.scores.marketClarity} />
              <ScoreBar label="Competitive Awareness" score={data.scores.competitiveAwareness} />
              <ScoreBar label="Business Viability" score={data.scores.businessViability} />
              <ScoreBar label="Founder Readiness" score={data.scores.founderReadiness} />
            </div>
            <div className="pt-2">
              <span className="text-[24px] font-bold text-amber-500 mono-doc">{data.overallScore} / 100</span>
              <p className="text-[14px] italic text-text-secondary mono-doc mt-2 leading-relaxed">
                &quot;{data.summary}&quot;
              </p>
            </div>
          </div>

          <div className="space-y-6">
            <p className="text-[11px] font-semibold text-text-secondary uppercase tracking-widest inter-ui flex items-center gap-2">
              <Zap className="w-3 h-3 text-amber-500" /> PATH TO TRACTION
            </p>
            <Mermaid chart={data.mermaidFlow} />
          </div>
        </div>
      </header>

      <hr className="border-t border-notion-border" />

      {/* Market Insights Block */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="space-y-4">
          <p className="text-[11px] font-semibold text-text-secondary uppercase tracking-widest inter-ui flex items-center gap-2">
            <Target className="w-3 h-3 text-danger" /> COMPETITOR COUNTER-STRATEGY
          </p>
          <div className="p-4 bg-notion-hover/50 rounded-[4px] border-l-2 border-danger/30">
            <p className="text-[14px] mono-doc text-text-secondary leading-relaxed">
              {data.marketInsights.competitorStrategies}
            </p>
          </div>
        </div>
        <div className="space-y-4">
          <p className="text-[11px] font-semibold text-text-secondary uppercase tracking-widest inter-ui flex items-center gap-2">
            <Globe className="w-3 h-3 text-success" /> UNEXPLOITED MARKET GAP
          </p>
          <div className="p-4 bg-notion-hover/50 rounded-[4px] border-l-2 border-success/30">
            <p className="text-[14px] mono-doc text-text-secondary leading-relaxed">
              {data.marketInsights.marketGap}
            </p>
          </div>
        </div>
      </section>

      <hr className="border-t border-notion-border" />

      {/* Phases */}
      <div className="space-y-20">
        {data.phases.map((phase, pIdx) => (
          <div key={pIdx} className="space-y-8">
            <div className="space-y-4">
              <p className="text-[11px] font-bold text-amber-500 inter-ui uppercase tracking-widest">
                {phase.title}
              </p>
              <h3 className="text-[24px] font-bold mono-doc leading-tight">
                {phase.headline}
              </h3>
            </div>

            <div className="space-y-4">
              {phase.tasks.map((task, tIdx) => (
                <div 
                  key={tIdx} 
                  onClick={() => toggleTask(pIdx, tIdx)}
                  className="flex items-start gap-3 cursor-pointer group"
                >
                  <div className={clsx(
                    "w-5 h-5 border mt-0.5 flex items-center justify-center transition-colors rounded-[2px]",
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
                <p className="text-[11px] font-semibold text-text-secondary uppercase tracking-widest inter-ui">Critical Metric</p>
                <p className="text-[15px] mono-doc text-amber-500">{phase.metric}</p>
              </div>
              <div className="pl-4 border-l-2 border-danger bg-danger/5 py-2">
                <p className="text-[11px] font-semibold text-danger uppercase tracking-widest inter-ui">⚠ EJECTION CRITERIA</p>
                <p className="text-[14px] mono-doc text-text-secondary">{phase.warning}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <hr className="border-t border-notion-border" />

      {/* Content & Future Strategy */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="space-y-6">
          <p className="text-[11px] font-semibold text-text-secondary uppercase tracking-widest inter-ui flex items-center gap-2">
            <FileText className="w-3 h-3 text-amber-500" /> CONTENT ENGINE
          </p>
          <div className="space-y-4 text-[14px] mono-doc">
            <div className="space-y-1">
              <span className="text-text-subtle text-[11px] inter-ui uppercase">Narrative:</span>
              <p>{data.contentPlan.coreNarrative}</p>
            </div>
            <div className="space-y-1">
              <span className="text-text-subtle text-[11px] inter-ui uppercase">First Campaign:</span>
              <p>{data.contentPlan.firstCampaign}</p>
            </div>
          </div>
        </div>
        <div className="space-y-6">
          <p className="text-[11px] font-semibold text-text-secondary uppercase tracking-widest inter-ui flex items-center gap-2">
            <TrendingUp className="w-3 h-3 text-amber-500" /> FUTURE SCALING
          </p>
          <p className="text-[14px] mono-doc text-text-secondary leading-relaxed">
            {data.futureStrategy}
          </p>
        </div>
      </section>

      <hr className="border-t border-notion-border" />

      <section className="space-y-8">
        <p className="text-[11px] font-semibold text-text-secondary uppercase tracking-widest inter-ui flex items-center gap-2">
          <ShieldAlert className="w-3 h-3 text-danger" /> FATAL BLIND SPOTS
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {data.blindSpots.map((spot, i) => (
            <div key={i} className="p-4 bg-danger/5 border border-danger/20 rounded-[4px]">
              <p className="text-[13px] mono-doc text-text-secondary">{spot}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="flex items-center justify-center gap-6 py-12">
        <button 
          onClick={onPublish}
          className="px-8 py-4 bg-amber-500 text-notion-bg text-[15px] font-bold inter-ui rounded-[4px] hover:bg-amber-600 transition-all shadow-lg"
        >
          Publish to The Arena →
        </button>
        <button className="px-8 py-4 bg-transparent text-text-primary text-[15px] font-bold inter-ui rounded-[4px] border border-notion-border hover:bg-notion-hover transition-all">
          Generate Full PDF Report
        </button>
      </div>
    </div>
  );
}
