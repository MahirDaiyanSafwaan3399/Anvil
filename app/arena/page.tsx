"use client";

import { useEffect, useState } from "react";
import { db } from "@/lib/firebase";
import { collection, query, orderBy, getDocs } from "firebase/firestore";
import IdeaRow from "@/components/IdeaRow";
import Link from "next/link";

export default function ArenaPage() {
  const [ideas, setIdeas] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("recent");

  useEffect(() => {
    const fetchIdeas = async () => {
      try {
        const q = query(collection(db, "ideas"), orderBy("createdAt", "desc"));
        const snapshot = await getDocs(q);
        const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setIdeas(data);
      } catch (error) {
        console.error("Fetch error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchIdeas();
  }, []);

  return (
    <div className="space-y-12">
      <header className="space-y-4">
        <h1 className="text-[40px] font-bold mono-doc">⚔️ The Arena</h1>
        <p className="text-[14px] text-text-secondary mono-doc leading-relaxed">
          Ideas that survived validation.<br />
          Argue, defend, challenge.
        </p>
      </header>

      <hr className="border-t border-notion-border" />

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setFilter("recent")}
            className={`text-[13px] inter-ui font-medium pb-1 border-b-2 transition-all ${
              filter === "recent" ? "text-amber-500 border-amber-500" : "text-text-placeholder border-transparent hover:text-text-primary"
            }`}
          >
            Recent
          </button>
          <button 
            onClick={() => setFilter("challenged")}
            className={`text-[13px] inter-ui font-medium pb-1 border-b-2 transition-all ${
              filter === "challenged" ? "text-amber-500 border-amber-500" : "text-text-placeholder border-transparent hover:text-text-primary"
            }`}
          >
            Most Challenged
          </button>
        </div>

        <Link 
          href="/validate"
          className="px-4 py-2 bg-amber-500 text-notion-bg text-[13px] font-bold inter-ui rounded-[4px] hover:bg-amber-600 transition-all"
        >
          Publish Your Idea
        </Link>
      </div>

      <div className="space-y-6">
        {loading ? (
          <div className="py-20 text-center">
            <p className="mono-doc text-text-placeholder animate-pulse">Loading the arena...</p>
          </div>
        ) : ideas.length > 0 ? (
          ideas.map((idea) => (
            <IdeaRow key={idea.id} idea={idea} />
          ))
        ) : (
          <div className="py-20 text-center border border-dashed border-notion-border rounded-[4px]">
            <p className="mono-doc text-text-placeholder">No ideas have survived validation yet.</p>
            <Link href="/validate" className="text-amber-500 text-[13px] inter-ui font-bold mt-4 inline-block hover:underline">
              Be the first →
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
