"use client";

import { useState, useEffect } from "react";
import { clsx } from "clsx";
import QuestionBlock from "@/components/QuestionBlock";
import RoadmapSection from "@/components/RoadmapSection";
import MiniNotion from "@/components/MiniNotion";
import { db } from "@/lib/firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

type Stage = "brief" | "market" | "business" | "founder" | "roadmap";

export default function ValidatePage() {
  const [currentStage, setCurrentStage] = useState<Stage>("brief");
  const [title, setTitle] = useState("");
  const [brief, setBrief] = useState({
    product: "",
    audience: "",
    problem: "",
    name: ""
  });
  
  const [validated, setValidated] = useState<Record<string, boolean>>({});
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [questions, setQuestions] = useState<{
    market: string[];
    business: string[];
    founder: string[];
  } | null>(null);
  const [isGeneratingQuestions, setIsGeneratingQuestions] = useState(false);
  const [roadmap, setRoadmap] = useState<any>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isPublishing, setIsPublishing] = useState(false);

  const isBriefComplete = 
    brief.product.length >= 40 && 
    brief.audience.length >= 40 && 
    brief.problem.length >= 40 && 
    brief.name.length >= 2;

  const handleBriefChange = (field: keyof typeof brief, value: string) => {
    setBrief(prev => ({ ...prev, [field]: value }));
  };

  const onQuestionValidate = async (id: string, answer: string, question: string) => {
    const res = await fetch("/api/evaluate", {
      method: "POST",
      body: JSON.stringify({
        question,
        answer,
        ideaContext: `Product: ${brief.product}, Audience: ${brief.audience}, Problem: ${brief.problem}`
      })
    });
    const data = await res.json();
    if (data.status === "VALIDATED") {
      setValidated(prev => ({ ...prev, [id]: true }));
      setAnswers(prev => ({ ...prev, [id]: answer }));
    }
    return data;
  };

  const handleBriefSubmit = async () => {
    setIsGeneratingQuestions(true);
    try {
      const res = await fetch("/api/generate-questions", {
        method: "POST",
        body: JSON.stringify({ brief })
      });
      const data = await res.json();
      
      // Validate structure before setting
      if (data && data.market && data.business && data.founder) {
        setQuestions(data);
        setValidated(prev => ({ ...prev, brief: true }));
        setCurrentStage("market");
      } else {
        throw new Error("Invalid question structure received from AI");
      }
    } catch (error) {
      console.error(error);
      alert("Failed to generate tailored questions. Please try again.");
    } finally {
      setIsGeneratingQuestions(false);
    }
  };

  const generateRoadmap = async () => {
    setIsGenerating(true);
    try {
      const res = await fetch("/api/roadmap", {
        method: "POST",
        body: JSON.stringify({ brief, answers })
      });
      const data = await res.json();
      setRoadmap(data);
    } catch (error) {
      console.error(error);
    } finally {
      setIsGenerating(false);
    }
  };

  const publishToArena = async () => {
    if (!roadmap || isPublishing) return;
    setIsPublishing(true);
    try {
      await addDoc(collection(db, "ideas"), {
        title: title || "Untitled Idea",
        brief,
        answers,
        roadmap,
        author: brief.name,
        score: roadmap.overallScore,
        createdAt: serverTimestamp(),
        upvotes: 0,
        challengesCount: 0
      });
      alert("Published to The Arena!");
      window.location.href = "/arena";
    } catch (error) {
      console.error(error);
    } finally {
      setIsPublishing(false);
    }
  };

  return (
    <div className="space-y-20 pb-40">
      {/* Progress Breadcrumbs */}
      <div className="flex items-center gap-4 text-[13px] inter-ui font-medium text-text-placeholder">
        <span className={clsx(currentStage === "brief" ? "text-amber-500" : "text-success")}>
          {validated["brief"] ? "✓ " : ""}The Brief
        </span>
        <span className="text-text-subtle">→</span>
        <span className={clsx(
          currentStage === "market" ? "text-amber-500" : 
          Object.keys(validated).filter(k => k.startsWith("market")).length === 3 ? "text-success" : 
          "text-text-placeholder"
        )}>
          {Object.keys(validated).filter(k => k.startsWith("market")).length === 3 ? "✓ " : ""}Market Reality
        </span>
        <span className="text-text-subtle">→</span>
        <span className={clsx(currentStage === "business" ? "text-amber-500" : "text-text-placeholder")}>Business Viability</span>
        <span className="text-text-subtle">→</span>
        <span className={clsx(currentStage === "founder" ? "text-amber-500" : "text-text-placeholder")}>Founder Fit</span>
        <span className="text-text-subtle">→</span>
        <span className={clsx(currentStage === "roadmap" ? "text-amber-500" : "text-text-placeholder")}>Roadmap</span>
      </div>

      {/* Page Title */}
      <div className="group relative">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Untitled Idea"
          className="w-full text-[40px] font-bold mono-doc placeholder:text-text-subtle bg-transparent border-none outline-none focus:ring-0 p-0"
        />
      </div>

      {/* Section 0: The Brief */}
      <section className="space-y-8">
        <header className="space-y-2">
          <h2 className="text-[20px] font-bold mono-doc flex items-center gap-2">
            📋 The Brief
          </h2>
          <p className="text-[14px] text-text-secondary mono-doc leading-relaxed">
            Answer three questions to begin. Write clearly.<br />
            Vague answers produce vague roadmaps.
          </p>
        </header>

        <div className="space-y-10">
          <div className="space-y-2">
            <p className="text-[11px] font-semibold text-text-secondary uppercase tracking-widest inter-ui">
              What does your product do?
            </p>
            <textarea
              placeholder="One sentence. No jargon. If your grandmother can't understand it, rewrite it."
              className="w-full min-h-[60px] py-2 text-[15px] mono-doc border-b border-notion-border focus:border-amber-500/50 transition-all resize-none"
              value={brief.product}
              onChange={(e) => handleBriefChange("product", e.target.value)}
              disabled={currentStage !== "brief"}
            />
            <p className={clsx("text-[10px] mono-doc", brief.product.length >= 40 ? "text-success" : "text-text-placeholder")}>
              {brief.product.length} / 40 characters minimum
            </p>
          </div>

          <div className="space-y-2">
            <p className="text-[11px] font-semibold text-text-secondary uppercase tracking-widest inter-ui">
              Who is it for?
            </p>
            <textarea
              placeholder="Be specific. 'Everyone' is not an answer."
              className="w-full min-h-[60px] py-2 text-[15px] mono-doc border-b border-notion-border focus:border-amber-500/50 transition-all resize-none"
              value={brief.audience}
              onChange={(e) => handleBriefChange("audience", e.target.value)}
              disabled={currentStage !== "brief"}
            />
            <p className={clsx("text-[10px] mono-doc", brief.audience.length >= 40 ? "text-success" : "text-text-placeholder")}>
              {brief.audience.length} / 40 characters minimum
            </p>
          </div>

          <div className="space-y-2">
            <p className="text-[11px] font-semibold text-text-secondary uppercase tracking-widest inter-ui">
              What problem does it solve?
            </p>
            <textarea
              placeholder="Describe the pain, not the solution."
              className="w-full min-h-[60px] py-2 text-[15px] mono-doc border-b border-notion-border focus:border-amber-500/50 transition-all resize-none"
              value={brief.problem}
              onChange={(e) => handleBriefChange("problem", e.target.value)}
              disabled={currentStage !== "brief"}
            />
            <p className={clsx("text-[10px] mono-doc", brief.problem.length >= 40 ? "text-success" : "text-text-placeholder")}>
              {brief.problem.length} / 40 characters minimum
            </p>
          </div>

          <div className="space-y-2">
            <p className="text-[11px] font-semibold text-text-secondary uppercase tracking-widest inter-ui">
              What should we call you?
            </p>
            <input
              placeholder="Your name or handle"
              className="w-full py-2 text-[15px] mono-doc border-b border-notion-border focus:border-amber-500/50 transition-all"
              value={brief.name}
              onChange={(e) => handleBriefChange("name", e.target.value)}
              disabled={currentStage !== "brief"}
            />
          </div>

          {isBriefComplete && currentStage === "brief" && (
            <button
              onClick={handleBriefSubmit}
              disabled={isGeneratingQuestions}
              className="w-full py-3 bg-amber-500 text-notion-bg text-[14px] font-bold inter-ui rounded-[4px] hover:bg-amber-600 transition-all animate-in fade-in slide-in-from-bottom-4 disabled:opacity-50"
            >
              {isGeneratingQuestions ? "Analyzing sector & tailoring questions..." : "Begin Validation →"}
            </button>
          )}
        </div>
      </section>

      {/* Section 1: Market Reality */}
      <section className={clsx(
        "space-y-12 transition-opacity duration-700",
        currentStage === "brief" || !questions ? "opacity-30 pointer-events-none" : "opacity-100"
      )}>
        <header className="space-y-4">
          <div className="space-y-1">
            <h2 className="text-[20px] font-bold mono-doc flex items-center gap-2">
              🏪 Market Reality
            </h2>
            <p className="text-[11px] font-bold text-amber-500 inter-ui uppercase tracking-widest">
              ROUND 01 OF 03
            </p>
          </div>
          <p className="text-[14px] text-text-secondary mono-doc leading-relaxed">
            These questions have no right answer. They have<br />
            shallow answers and specific answers. We only<br />
            accept specific.
          </p>
          
          <div className="pl-4 border-l-2 border-amber-500/50 italic text-text-secondary mono-doc text-[14px] py-1">
            &quot;{brief.product || "Your idea here..."}&quot;
          </div>
        </header>

        {questions && (
          <div className="space-y-16">
            <QuestionBlock
              label="Question 1 of 3"
              question={questions?.market?.[0] || "Describe your target market in detail."}
              placeholder="Write at least 60 words..."
              minWords={60}
              onValidate={(ans) => onQuestionValidate("market1", ans, questions?.market?.[0] || "Market question 1")}
              disabled={currentStage !== "market"}
            />

            {validated["market1"] && (
              <QuestionBlock
                label="Question 2 of 3"
                question={questions?.market?.[1] || "What is the primary competition today?"}
                placeholder="Write at least 60 words..."
                minWords={60}
                onValidate={(ans) => onQuestionValidate("market2", ans, questions?.market?.[1] || "Market question 2")}
                disabled={currentStage !== "market"}
              />
            )}

            {validated["market2"] && (
              <QuestionBlock
                label="Question 3 of 3"
                question={questions?.market?.[2] || "How do you plan to reach these users?"}
                placeholder="Write at least 60 words..."
                minWords={60}
                onValidate={(ans) => onQuestionValidate("market3", ans, questions?.market?.[2] || "Market question 3")}
                disabled={currentStage !== "market"}
                active={true}
              />
            )}

            {validated["market3"] && currentStage === "market" && (
              <button
                onClick={() => setCurrentStage("business")}
                className="w-full py-3 bg-amber-500 text-notion-bg text-[14px] font-bold inter-ui rounded-[4px] hover:bg-amber-600 transition-all animate-in fade-in"
              >
                Continue to Business Viability →
              </button>
            )}
          </div>
        )}
      </section>

      {/* Section 2: Business Viability */}
      <section className={clsx(
        "space-y-12 transition-opacity duration-700",
        currentStage !== "business" && currentStage !== "founder" && currentStage !== "roadmap" ? "opacity-30 pointer-events-none" : "opacity-100"
      )}>
        <header className="space-y-4">
          <div className="space-y-1">
            <h2 className="text-[20px] font-bold mono-doc flex items-center gap-2">
              💰 Business Viability
            </h2>
            <p className="text-[11px] font-bold text-amber-500 inter-ui uppercase tracking-widest">
              ROUND 02 OF 03
            </p>
          </div>
        </header>

        {questions && (
          <div className="space-y-16">
            <QuestionBlock
              label="Question 1 of 3"
              question={questions?.business?.[0] || "How will this business generate revenue?"}
              placeholder="Describe the economic engine..."
              minWords={60}
              onValidate={(ans) => onQuestionValidate("business1", ans, questions?.business?.[0] || "Business question 1")}
              disabled={currentStage !== "business"}
            />

            {validated["business1"] && (
              <QuestionBlock
                label="Question 2 of 3"
                question={questions?.business?.[1] || "What is your pricing strategy?"}
                placeholder="Who is the early adopter?"
                minWords={60}
                onValidate={(ans) => onQuestionValidate("business2", ans, questions?.business?.[1] || "Business question 2")}
                disabled={currentStage !== "business"}
              />
            )}

            {validated["business2"] && (
              <QuestionBlock
                label="Question 3 of 3"
                question={questions?.business?.[2] || "What is your cost of customer acquisition?"}
                placeholder="Your secret weapon..."
                minWords={60}
                onValidate={(ans) => onQuestionValidate("business3", ans, questions?.business?.[2] || "Business question 3")}
                disabled={currentStage !== "business"}
              />
            )}

            {validated["business3"] && currentStage === "business" && (
              <button
                onClick={() => setCurrentStage("founder")}
                className="w-full py-3 bg-amber-500 text-notion-bg text-[14px] font-bold inter-ui rounded-[4px] hover:bg-amber-600 transition-all animate-in fade-in"
              >
                Continue to Founder Fit →
              </button>
            )}
          </div>
        )}
      </section>

      {/* Section 3: Founder Fit */}
      <section className={clsx(
        "space-y-12 transition-opacity duration-700",
        currentStage !== "founder" && currentStage !== "roadmap" ? "opacity-30 pointer-events-none" : "opacity-100"
      )}>
        <header className="space-y-4">
          <div className="space-y-1">
            <h2 className="text-[20px] font-bold mono-doc flex items-center gap-2">
              🧠 Founder Fit
            </h2>
            <p className="text-[11px] font-bold text-amber-500 inter-ui uppercase tracking-widest">
              ROUND 03 OF 03
            </p>
          </div>
        </header>

        {questions && (
          <div className="space-y-16">
            <QuestionBlock
              label="Question 1 of 2"
              question={questions?.founder?.[0] || "Why are you uniquely qualified to build this?"}
              placeholder="Write at least 80 words..."
              minWords={80}
              onValidate={(ans) => onQuestionValidate("founder1", ans, questions?.founder?.[0] || "Founder question 1")}
              disabled={currentStage !== "founder"}
            />

            {validated["founder1"] && (
              <QuestionBlock
                label="Question 2 of 2"
                question={questions?.founder?.[1] || "What is your plan for the first 30 days?"}
                placeholder="Be specific. Names, places, or numbers."
                minWords={80}
                onValidate={(ans) => onQuestionValidate("founder2", ans, questions?.founder?.[1] || "Founder question 2")}
                disabled={currentStage !== "founder"}
              />
            )}

          {validated["founder2"] && currentStage === "founder" && (
            <button
              onClick={() => {
                setCurrentStage("roadmap");
                generateRoadmap();
              }}
              disabled={isGenerating}
              className="w-full py-4 bg-amber-500 text-notion-bg text-[16px] font-bold inter-ui rounded-[4px] hover:bg-amber-600 transition-all animate-in fade-in"
            >
              {isGenerating ? "Building your roadmap..." : "Generate My Roadmap →"}
            </button>
          )}
        </div>
      )}
    </section>

      {/* Roadmap Section */}
      {currentStage === "roadmap" && (
        <section className="pt-20">
          {isGenerating ? (
            <div className="text-center space-y-6">
              <p className="mono-doc text-amber-500 animate-pulse text-[18px]">
                ⚙ Building your roadmap<span className="animate-blink">|</span>
              </p>
              <div className="space-y-2">
                <p className="text-[12px] mono-doc text-text-subtle animate-in fade-in slide-in-from-bottom-2">Analyzing market positioning...</p>
              </div>
            </div>
          ) : roadmap ? (
            <div className="space-y-20">
              <RoadmapSection data={roadmap} onPublish={publishToArena} />
              <hr className="border-t border-notion-border" />
              <MiniNotion />
            </div>
          ) : null}
        </section>
      )}
    </div>
  );
}
