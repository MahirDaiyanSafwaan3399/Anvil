"use client";

import { useState, useEffect } from "react";
import { Search as SearchIcon, Filter, Briefcase, Users, TrendingUp } from "lucide-react";
import { db } from "@/lib/firebase";
import { collection, query, where, getDocs, limit } from "firebase/firestore";
import Link from "next/link";
import IdeaRow from "@/components/IdeaRow";

export default function SearchPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [results, setResults] = useState<any[]>([]);
  const [isSearching, setIsSearching] = useState(false);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchTerm.trim()) return;

    setIsSearching(true);
    try {
      // Basic text search simulation in Firestore
      // Note: Firestore doesn't support full-text search without Algolia/Elastic
      // We'll search by exact product name prefix or just fetch recent if empty
      const q = query(
        collection(db, "ideas"),
        limit(20)
      );
      const snapshot = await getDocs(q);
      const items = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      
      // Client-side filtering for the demo
      const filtered = items.filter(item => 
        item.product?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.problem?.toLowerCase().includes(searchTerm.toLowerCase())
      );
      
      setResults(filtered);
    } catch (error) {
      console.error(error);
    } finally {
      setIsSearching(false);
    }
  };

  return (
    <div className="max-w-[800px] mx-auto space-y-12 animate-in fade-in duration-1000">
      <header className="space-y-6">
        <h1 className="text-[32px] font-bold mono-doc flex items-center gap-3">
          <SearchIcon className="w-8 h-8 text-amber-500" /> Intelligence
        </h1>
        
        <form onSubmit={handleSearch} className="relative group">
          <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-subtle group-focus-within:text-amber-500 transition-colors" />
          <input
            type="text"
            placeholder="Search ideas, industries, or specific problems..."
            className="w-full h-14 pl-12 pr-4 bg-notion-hover border border-notion-border rounded-[8px] mono-doc text-[16px] outline-none focus:border-amber-500/50 transition-all"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </form>

        <div className="flex items-center gap-4 overflow-x-auto pb-2">
          {['SaaS', 'Fintech', 'Health', 'AI', 'Consumer'].map((tag) => (
            <button 
              key={tag}
              onClick={() => {
                setSearchTerm(tag);
                // Trigger search
              }}
              className="px-3 py-1 bg-notion-hover border border-notion-border rounded-full text-[12px] mono-doc text-text-secondary hover:text-text-primary hover:border-amber-500/30 transition-all whitespace-nowrap"
            >
              {tag}
            </button>
          ))}
          <button className="flex items-center gap-1.5 px-3 py-1 text-text-subtle hover:text-text-primary text-[12px] mono-doc ml-auto">
            <Filter className="w-3.5 h-3.5" /> Filters
          </button>
        </div>
      </header>

      <section className="space-y-8">
        {isSearching ? (
          <div className="flex flex-col items-center py-20 space-y-4">
            <div className="w-6 h-6 border-2 border-amber-500 border-t-transparent rounded-full animate-spin" />
            <p className="mono-doc text-[14px] text-text-subtle">Scanning the Arena...</p>
          </div>
        ) : results.length > 0 ? (
          <div className="divide-y divide-notion-border">
            {results.map((idea) => (
              <IdeaRow key={idea.id} idea={idea} />
            ))}
          </div>
        ) : searchTerm && (
          <div className="text-center py-20 space-y-4">
            <p className="mono-doc text-[16px] text-text-secondary">No results found for &quot;{searchTerm}&quot;</p>
            <p className="mono-doc text-[13px] text-text-subtle">Try broader keywords or browse the <Link href="/arena" className="text-amber-500 underline">Arena</Link>.</p>
          </div>
        )}

        {!searchTerm && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-12">
            <div className="p-6 bg-notion-hover border border-notion-border rounded-[8px] space-y-4">
              <div className="w-10 h-10 bg-amber-500/10 rounded-full flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-amber-500" />
              </div>
              <h3 className="font-bold mono-doc text-[18px]">Trending Problems</h3>
              <p className="text-[13px] text-text-secondary mono-doc leading-relaxed">
                See which industries are currently undergoing the most disruption in the Anvil ecosystem.
              </p>
            </div>
            <div className="p-6 bg-notion-hover border border-notion-border rounded-[8px] space-y-4">
              <div className="w-10 h-10 bg-blue-500/10 rounded-full flex items-center justify-center">
                <Users className="w-5 h-5 text-blue-500" />
              </div>
              <h3 className="font-bold mono-doc text-[18px]">Founder Network</h3>
              <p className="text-[13px] text-text-secondary mono-doc leading-relaxed">
                Connect with founders solving problems similar to yours and challenge their assumptions.
              </p>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
