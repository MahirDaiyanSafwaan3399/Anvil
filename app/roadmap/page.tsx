"use client";

import { useState, useEffect } from "react";
import RoadmapSection from "@/components/RoadmapSection";
import MiniNotion from "@/components/MiniNotion";
import { ChevronLeft, FileText, Layout } from "lucide-react";
import Link from "next/link";

export default function RoadmapPage() {
  const [roadmap, setRoadmap] = useState<any>(null);
  const [brief, setBrief] = useState<any>(null);

  useEffect(() => {
    const savedRoadmap = localStorage.getItem("anvil_last_roadmap");
    const savedBrief = localStorage.getItem("anvil_last_brief");
    if (savedRoadmap) setRoadmap(JSON.parse(savedRoadmap));
    if (savedBrief) setBrief(JSON.parse(savedBrief));
  }, []);

  if (!roadmap) {
    return (
      <div className="flex flex-col items-center justify-center h-[70vh] space-y-6 text-center animate-in fade-in duration-700">
        <div className="w-16 h-16 bg-notion-hover rounded-full flex items-center justify-center">
          <FileText className="w-8 h-8 text-text-subtle" />
        </div>
        <div className="space-y-2">
          <h2 className="text-[20px] font-bold mono-doc">No Active Roadmap</h2>
          <p className="text-[14px] text-text-secondary mono-doc max-w-[320px]">
            You haven't completed a validation round yet. Start a new session to generate your strategy.
          </p>
        </div>
        <Link 
          href="/validate" 
          className="px-6 py-2 bg-amber-500 text-notion-bg text-[14px] font-bold inter-ui rounded-[4px] hover:bg-amber-600 transition-all"
        >
          Begin Validation →
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-12 animate-in fade-in duration-1000">
      <header className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/validate" className="p-2 hover:bg-notion-hover rounded-full text-text-subtle transition-colors">
            <ChevronLeft className="w-5 h-5" />
          </Link>
          <div className="space-y-1">
            <h1 className="text-[24px] font-bold mono-doc">
              {brief?.product?.split(' ').slice(0, 3).join(' ')} Strategy
            </h1>
            <p className="text-[11px] font-bold text-amber-500 inter-ui uppercase tracking-widest">
              ACTIVE ROADMAP
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-3 py-1.5 hover:bg-notion-hover rounded-[4px] text-[13px] mono-doc text-text-secondary transition-colors border border-notion-border/30">
            <Layout className="w-4 h-4" /> Export
          </button>
        </div>
      </header>

      <div className="space-y-20">
        <RoadmapSection data={roadmap} onPublish={() => alert("Already published to the Arena!")} />
        <hr className="border-t border-notion-border" />
        <div className="space-y-4">
          <h2 className="text-[20px] font-bold mono-doc flex items-center gap-2">
            🗒 Founder Notes
          </h2>
          <MiniNotion />
        </div>
      </div>
    </div>
  );
}
