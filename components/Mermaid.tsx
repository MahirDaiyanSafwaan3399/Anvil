"use client";

import React, { useEffect, useRef, useState } from "react";
import mermaid from "mermaid";

mermaid.initialize({
  startOnLoad: false,
  theme: "base",
  securityLevel: "loose",
  themeVariables: {
    primaryColor: "#FF6B00",
    primaryTextColor: "#000000",
    primaryBorderColor: "#000000",
    lineColor: "#000000",
    secondaryColor: "#ffffffff",
    tertiaryColor: "#F5F2ED",
    mainBkg: "#FFFFFF",
    nodeBorder: "#000000",
    fontFamily: "var(--font-space-mono)",
    fontSize: "14px",
    textColor: "#000000",
    edgeLabelBackground: "#000000ff",
    nodeTextColor: "#000000",
    labelTextColor: "#000000",
  },
  flowchart: {
    useMaxWidth: true,
    htmlLabels: true,
    curve: "basis",
  },
});

export default function Mermaid({ chart }: { chart: string }) {
  const [svg, setSvg] = useState<string>("");
  const [error, setError] = useState<string | null>(null);
  const isInitialMount = useRef(true);

  const cleanChart = chart
    .replace(/```mermaid/g, "")
    .replace(/```/g, "")
    .trim();

  useEffect(() => {
    let isCancelled = false;

    async function renderChart() {
      if (!cleanChart) return;

      try {
        setError(null);
        // Generate a unique ID for each render to avoid conflicts
        const id = `mermaid-${Math.random().toString(36).substr(2, 9)}`;
        
        // mermaid.render returns an object with svg and bindFunctions
        const { svg: renderedSvg } = await mermaid.render(id, cleanChart);
        
        if (!isCancelled) {
          setSvg(renderedSvg);
        }
      } catch (err) {
        console.error("Mermaid rendering failed:", err);
        if (!isCancelled) {
          setError("Failed to render roadmap diagram");
        }
      }
    }

    renderChart();

    return () => {
      isCancelled = true;
    };
  }, [cleanChart]);

  if (error) {
    return (
      <div className="p-6 bg-danger/5 border-2 border-black brutal-shadow-sm text-danger mono-doc text-[13px]">
        {error}
        <pre className="mt-2 text-[11px] overflow-auto max-h-[100px]">{cleanChart}</pre>
      </div>
    );
  }

  return (
    <div 
      className="mermaid-container w-full bg-white p-6 border-2 border-black brutal-shadow-sm overflow-hidden min-h-[200px] flex items-center justify-center"
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}
