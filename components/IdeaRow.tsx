"use client";

import { useState } from "react";
import { clsx } from "clsx";
import { ChevronDown, ChevronUp, Swords, ArrowBigUp } from "lucide-react";
import { db } from "@/lib/firebase";
import { doc, updateDoc, increment, collection, addDoc, serverTimestamp } from "firebase/firestore";

interface IdeaRowProps {
  idea: {
    id: string;
    title: string;
    author: string;
    createdAt: any;
    score: number;
    brief: { product: string };
    answers: Record<string, string>;
    upvotes: number;
    challengesCount: number;
  };
}

export default function IdeaRow({ idea }: IdeaRowProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isChallenging, setIsChallenging] = useState(false);
  const [challengeText, setChallengeText] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ status: string, text: string } | null>(null);

  const getTimeAgo = (timestamp: any) => {
    if (!timestamp) return "just now";
    const date = timestamp.toDate();
    const seconds = Math.floor((new Date().getTime() - date.getTime()) / 1000);
    if (seconds < 60) return `${seconds}s ago`;
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h ago`;
    return date.toLocaleDateString();
  };

  const handleChallengeSubmit = async () => {
    const wordCount = challengeText.trim().split(/\s+/).filter(Boolean).length;
    if (wordCount < 100 || isSubmitting) return;

    setIsSubmitting(true);
    setFeedback(null);

    try {
      const res = await fetch("/api/evaluate-challenge", {
        method: "POST",
        body: JSON.stringify({
          challenge: challengeText,
          ideaContext: `Title: ${idea.title}, Product: ${idea.brief.product}`
        })
      });
      const data = await res.json();

      if (data.status === "APPROVED") {
        // Post to Firestore
        await addDoc(collection(db, "challenges"), {
          ideaId: idea.id,
          text: challengeText,
          author: "Anonymous", // Could be dynamic
          createdAt: serverTimestamp(),
          feedback: data.feedback
        });

        await updateDoc(doc(db, "ideas", idea.id), {
          challengesCount: increment(1)
        });

        setFeedback({ status: "APPROVED", text: data.feedback });
        setChallengeText("");
        // Close after a delay or show success
      } else {
        setFeedback({ status: "INSUFFICIENT", text: data.feedback });
      }
    } catch (error) {
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const scoreColor = idea.score >= 80 ? "bg-success/10 text-success" : 
                     idea.score >= 60 ? "bg-warning/10 text-warning" : "bg-danger/10 text-danger";

  return (
    <div className="border border-notion-border rounded-[4px] bg-notion-bg overflow-hidden transition-all hover:border-notion-border/60">
      <div className="p-4 flex gap-4">
        <div className="flex flex-col items-center gap-1 pt-1">
          <button className="text-text-placeholder hover:text-amber-500 transition-colors">
            <ArrowBigUp className="w-6 h-6" />
          </button>
          <span className="text-[13px] mono-doc font-bold">{idea.upvotes}</span>
        </div>

        <div className="flex-1 space-y-2">
          <div className="flex items-center justify-between">
            <h3 className="text-[15px] font-bold mono-doc">📄 {idea.title}</h3>
            <span className={clsx("px-2 py-0.5 rounded-[4px] text-[10px] font-bold inter-ui uppercase tracking-widest", scoreColor)}>
              SCORE: {idea.score}
            </span>
          </div>

          <div className="flex items-center gap-2 text-[11px] text-text-placeholder inter-ui">
            <span className="text-text-secondary">@{idea.author}</span>
            <span>·</span>
            <span>{getTimeAgo(idea.createdAt)}</span>
          </div>

          <p className="text-[14px] text-text-secondary mono-doc line-clamp-1">
            {idea.brief.product}
          </p>

          <div className="flex items-center gap-6 pt-2">
            <button 
              onClick={() => setIsExpanded(!isExpanded)}
              className="flex items-center gap-1.5 text-[11px] font-bold text-text-secondary hover:text-text-primary transition-colors inter-ui uppercase tracking-wider"
            >
              {isExpanded ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
              {isExpanded ? "Hide Answers" : "View Answers"}
            </button>

            <button 
              onClick={() => setIsChallenging(!isChallenging)}
              className="flex items-center gap-1.5 text-[11px] font-bold text-text-secondary hover:text-amber-500 transition-colors inter-ui uppercase tracking-wider"
            >
              <Swords className="w-3 h-3" />
              Challenge ({idea.challengesCount})
            </button>
          </div>
        </div>
      </div>

      {isExpanded && (
        <div className="px-12 pb-6 pt-2 space-y-6 animate-in slide-in-from-top-2 duration-300">
          {Object.entries(idea.answers).map(([key, value], i) => (
            <div key={i} className="space-y-1">
              <p className="text-[10px] font-bold text-text-subtle uppercase inter-ui tracking-widest">
                {key.replace(/([A-Z])/g, ' $1').trim()}
              </p>
              <p className="text-[14px] text-text-secondary mono-doc leading-relaxed whitespace-pre-wrap">
                {value}
              </p>
            </div>
          ))}
        </div>
      )}

      {isChallenging && (
        <div className="px-12 pb-6 pt-2 border-t border-notion-border/30 bg-notion-hover/30 animate-in slide-in-from-bottom-2 duration-300">
          <div className="space-y-4">
            <header className="space-y-1">
              <p className="text-[15px] font-bold mono-doc">Challenge this idea</p>
              <p className="text-[12px] text-text-secondary mono-doc leading-relaxed">
                State your challenge. Be specific — what assumption is wrong and why? Generic criticism will be rejected.
              </p>
            </header>

            <textarea 
              value={challengeText}
              onChange={(e) => setChallengeText(e.target.value)}
              placeholder="Your specific counter-argument..."
              className="w-full min-h-[100px] py-2 text-[14px] mono-doc border-b border-notion-border focus:border-amber-500/50 bg-transparent resize-none"
            />

            <div className="flex items-center justify-between">
              <span className={clsx(
                "text-[11px] mono-doc",
                challengeText.trim().split(/\s+/).filter(Boolean).length < 100 ? "text-amber-500" : "text-success"
              )}>
                {challengeText.trim().split(/\s+/).filter(Boolean).length} / 100 words minimum
              </span>
              <button 
                onClick={handleChallengeSubmit}
                disabled={isSubmitting || challengeText.trim().split(/\s+/).filter(Boolean).length < 100}
                className="px-3 py-1 bg-amber-500/10 text-amber-500 text-[11px] font-bold inter-ui rounded-[4px] hover:bg-amber-500 hover:text-notion-bg transition-all disabled:opacity-50"
              >
                {isSubmitting ? "EVALUATING..." : "SUBMIT CHALLENGE"}
              </button>
            </div>

            {feedback && (
              <div className={clsx(
                "p-3 rounded-[4px] text-[12px] mono-doc border-l-2 animate-in fade-in slide-in-from-top-2",
                feedback.status === "APPROVED" ? "bg-success/5 border-success text-text-primary" : "bg-amber-500/5 border-amber-500 text-text-secondary"
              )}>
                <span className={clsx(
                  "font-bold text-[10px] uppercase inter-ui block mb-1",
                  feedback.status === "APPROVED" ? "text-success" : "text-amber-500"
                )}>
                  {feedback.status === "APPROVED" ? "✓ Approved" : "Insufficient"}
                </span>
                {feedback.text}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
