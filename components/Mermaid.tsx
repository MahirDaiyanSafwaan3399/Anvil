"use client";

import React, { useEffect, useRef } from "react";
import mermaid from "mermaid";

mermaid.initialize({
  startOnLoad: true,
  theme: "dark",
  themeVariables: {
    primaryColor: "#F97316",
    primaryTextColor: "#E8E8E8",
    primaryBorderColor: "#333333",
    lineColor: "#A8A8A8",
    secondaryColor: "#252525",
    tertiaryColor: "#1F1F1F",
  },
  flowchart: {
    useMaxWidth: true,
    htmlLabels: true,
    curve: "basis",
  },
});

export default function Mermaid({ chart }: { chart: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const cleanChart = chart.replace(/```mermaid/g, "").replace(/```/g, "").trim();

  useEffect(() => {
    if (ref.current && cleanChart) {
      try {
        mermaid.contentLoaded();
        // Force re-render for dynamic content
        ref.current.removeAttribute("data-processed");
        mermaid.init(undefined, ref.current);
      } catch (e) {
        console.error("Mermaid rendering failed:", e);
      }
    }
  }, [cleanChart]);

  return (
    <div 
      key={cleanChart}
      className="mermaid bg-[#1F1F1F] p-6 rounded-[4px] border border-[#333333]/50 overflow-hidden min-h-[100px] flex items-center justify-center" 
      ref={ref}
    >
      {cleanChart}
    </div>
  );
}
