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
      const q = query(
        collection(db, "ideas"),
        limit(20)
      );
      const snapshot = await getDocs(q);
      const items = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() as any }));
      
      const filtered = items.filter((item: any) => 
        item.brief?.product?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.brief?.problem?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.title?.toLowerCase().includes(searchTerm.toLowerCase())
      );
      
      setResults(filtered);
    } catch (error) {
      console.error(error);
    } finally {
      setIsSearching(false);
    }
  };

  return (
    <div className="max-w-[800px] mx-auto space-y-16 animate-in fade-in duration-1000 pb-40">
      <header className="space-y-8">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 bg-black border-2 border-black flex items-center justify-center brutal-shadow-sm">
            <SearchIcon className="w-8 h-8 text-amber-500" />
          </div>
          <div>
            <h1 className="text-[32px] font-black mono-doc tracking-tighter uppercase text-black">Intelligence</h1>
            <p className="text-[12px] font-bold text-black/60 inter-ui uppercase tracking-widest">Cross-Arena Search Protocol</p>
          </div>
        </div>
        
        <form onSubmit={handleSearch} className="relative group">
          <SearchIcon className="absolute left-6 top-1/2 -translate-y-1/2 w-6 h-6 text-black/40 group-focus-within:text-amber-500 transition-colors" />
          <input
            type="text"
            placeholder="Search ideas, industries, or specific problems..."
            className="w-full h-16 pl-16 pr-6 bg-white border-4 border-black brutal-shadow-sm mono-doc text-[18px] font-bold outline-none focus:translate-x-[-2px] focus:translate-y-[-2px] focus:shadow-[8px_8px_0_0_#000] transition-all placeholder:text-black/10"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </form>

        <div className="flex items-center gap-3 overflow-x-auto pb-4 no-scrollbar">
          {['SaaS', 'Fintech', 'Health', 'AI', 'Consumer', 'B2B'].map((tag) => (
            <button 
              key={tag}
              onClick={() => setSearchTerm(tag)}
              className="px-4 py-1.5 bg-white border-2 border-black text-[12px] font-black mono-doc text-black hover:bg-amber-500 hover:brutal-shadow-sm transition-all whitespace-nowrap uppercase"
            >
              {tag}
            </button>
          ))}
          <button className="flex items-center gap-1.5 px-4 py-1.5 bg-black text-white text-[12px] font-black mono-doc ml-auto uppercase tracking-widest hover:bg-amber-500 hover:text-black transition-all">
            <Filter className="w-3.5 h-3.5" /> Filters
          </button>
        </div>
      </header>

      <section className="space-y-8">
        {isSearching ? (
          <div className="flex flex-col items-center py-24 space-y-6">
            <div className="w-10 h-10 border-4 border-amber-500 border-t-black rounded-none animate-spin" />
            <p className="mono-doc text-[14px] font-black text-black uppercase tracking-widest animate-pulse">Scanning the Arena...</p>
          </div>
        ) : results.length > 0 ? (
          <div className="space-y-6">
            {results.map((idea) => (
              <div key={idea.id} className="p-2 bg-white border-2 border-black brutal-shadow-sm hover:brutal-shadow transition-all">
                <IdeaRow idea={idea} />
              </div>
            ))}
          </div>
        ) : searchTerm && (
          <div className="text-center py-24 bg-white border-4 border-dashed border-black/10">
            <p className="mono-doc text-[20px] font-black text-black uppercase">No results found for &quot;{searchTerm}&quot;</p>
            <p className="mono-doc text-[13px] font-bold text-black/40 mt-2 uppercase tracking-widest">Try broader keywords or browse the <Link href="/arena" className="text-amber-500 underline decoration-2 underline-offset-4">Arena</Link>.</p>
          </div>
        )}

        {!searchTerm && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-12">
            <div className="p-8 bg-white border-4 border-black brutal-shadow hover:translate-x-[-4px] hover:translate-y-[-4px] hover:shadow-[12px_12px_0_0_#000] transition-all group">
              <div className="w-12 h-12 bg-amber-500 border-2 border-black flex items-center justify-center group-hover:rotate-12 transition-transform">
                <TrendingUp className="w-6 h-6 text-black" />
              </div>
              <h3 className="font-black mono-doc text-[20px] mt-6 uppercase tracking-tight text-black">Trending Problems</h3>
              <p className="text-[14px] text-black/60 font-bold inter-ui mt-3 leading-relaxed">
                See which industries are currently undergoing the most disruption in the Anvil ecosystem.
              </p>
            </div>
            <div className="p-8 bg-white border-4 border-black brutal-shadow hover:translate-x-[-4px] hover:translate-y-[-4px] hover:shadow-[12px_12px_0_0_#000] transition-all group">
              <div className="w-12 h-12 bg-black border-2 border-black flex items-center justify-center group-hover:-rotate-12 transition-transform">
                <Users className="w-6 h-6 text-amber-500" />
              </div>
              <h3 className="font-black mono-doc text-[20px] mt-6 uppercase tracking-tight text-black">Founder Network</h3>
              <p className="text-[14px] text-black/60 font-bold inter-ui mt-3 leading-relaxed">
                Connect with founders solving problems similar to yours and challenge their assumptions.
              </p>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}

