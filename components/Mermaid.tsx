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

  useEffect(() => {
    if (ref.current) {
      mermaid.contentLoaded();
      // Force re-render for dynamic content
      ref.current.removeAttribute("data-processed");
      mermaid.init(undefined, ref.current);
    }
  }, [chart]);

  return (
    <div className="mermaid bg-[#1F1F1F] p-6 rounded-[4px] border border-[#333333]/50 overflow-hidden" ref={ref}>
      {chart}
    </div>
  );
}
