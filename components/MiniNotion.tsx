"use client";

import { useState, useRef } from "react";
import { clsx } from "clsx";
import { 
  Plus, 
  Trash2, 
  Sparkles, 
  GripVertical, 
  CheckSquare, 
  Type, 
  Table as TableIcon, 
  AlertCircle,
  Heading2,
  ListTodo,
  Square,
  MoreVertical,
  Cpu,
  Zap,
  PenLine
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

type BlockType = "text" | "h2" | "todo" | "table" | "callout";

interface Block {
  id: string;
  type: BlockType;
  content: any;
  checked?: boolean;
}

export default function MiniNotion() {
  const [blocks, setBlocks] = useState<Block[]>([
    { id: "1", type: "h2", content: "EXECUTIVE STRATEGY SCRATCHPAD" },
    { id: "2", type: "text", content: "Use this space to refine your plans. Type '/' for commands or use the tactical toolbar below." },
    { id: "3", type: "callout", content: "STRATEGIC FORGE: Every word written here should increase your conviction or expose a weakness." },
  ]);

  const addBlock = (type: BlockType = "text") => {
    const newBlock: Block = {
      id: Math.random().toString(36).substr(2, 9),
      type,
      content: type === "table" ? [["PHASE", "ACTION ITEM"], ["", ""]] : "",
      checked: false
    };
    setBlocks([...blocks, newBlock]);
  };

  const updateBlock = (id: string, content: any) => {
    setBlocks(blocks.map(b => b.id === id ? { ...b, content } : b));
  };

  const toggleTodo = (id: string) => {
    setBlocks(blocks.map(b => b.id === id ? { ...b, checked: !b.checked } : b));
  };

  const deleteBlock = (id: string) => {
    setBlocks(blocks.filter(b => b.id !== id));
  };

  const aiExpand = async (id: string) => {
    const block = blocks.find(b => b.id === id);
    if (!block || !block.content || block.type === "table") return;

    const originalContent = block.content;
    updateBlock(id, originalContent + " [ANALYSE...]");
    
    try {
      const res = await fetch("/api/evaluate", {
        method: "POST",
        body: JSON.stringify({
          question: "Expand this strategic thought into a deeper, more analytical perspective:",
          answer: originalContent,
          ideaContext: "Founder strategy session"
        })
      });
      const data = await res.json();
      updateBlock(id, data.feedback);
    } catch (e) {
      console.error(e);
      updateBlock(id, originalContent);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-16 pt-20 pb-40 animate-in fade-in duration-1000">
      {/* Tactical Header */}
      <header className="space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-black border-2 border-black flex items-center justify-center brutal-shadow-sm rotate-[-2deg]">
              <Cpu className="w-8 h-8 text-amber-500" />
            </div>
            <div>
              <h2 className="text-[28px] font-black mono-doc tracking-tighter uppercase text-black">
                Strategic Workspace
              </h2>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 bg-success rounded-full animate-pulse" />
                <p className="text-[12px] font-bold text-black/60 inter-ui uppercase tracking-widest">Protocol Active: Session 001</p>
              </div>
            </div>
          </div>
          <button 
            onClick={() => addBlock("text")}
            className="flex items-center gap-2 px-6 py-3 bg-amber-500 text-black text-[14px] font-black inter-ui brutal-btn uppercase tracking-tight"
          >
            <Plus className="w-5 h-5" />
            <span>NEW BLOCK</span>
          </button>
        </div>
        <hr className="border-t-4 border-black" />
      </header>

      {/* Editor Surface */}
      <div className="space-y-4 min-h-[600px] relative">
        <AnimatePresence initial={false}>
          {blocks.map((block) => (
            <motion.div 
              key={block.id}
              layout
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="group relative flex items-start gap-6 px-4 py-3 hover:bg-black/5 transition-all duration-300 border-l-4 border-transparent hover:border-black"
            >
              {/* Tactical Handles */}
              <div className="absolute -left-10 top-4 opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1">
                <button className="cursor-grab p-1 text-black/20 hover:text-black transition-colors">
                  <GripVertical className="w-5 h-5" />
                </button>
                <button 
                  onClick={() => deleteBlock(block.id)}
                  className="p-1 text-black/20 hover:text-danger transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              {/* Content Area */}
              <div className="flex-1 min-w-0">
                {block.type === "h2" && (
                  <input
                    value={block.content}
                    onChange={(e) => updateBlock(block.id, e.target.value)}
                    placeholder="HEADING 02"
                    className="w-full text-[28px] font-black mono-doc bg-transparent border-none outline-none focus:ring-0 p-0 placeholder:text-black/10 uppercase tracking-tight text-black"
                  />
                )}

                {block.type === "text" && (
                  <textarea
                    value={block.content}
                    onChange={(e) => updateBlock(block.id, e.target.value)}
                    placeholder="ENTER STRATEGIC DATA..."
                    className="w-full min-h-[32px] text-[17px] font-bold mono-doc bg-transparent border-none outline-none focus:ring-0 p-0 resize-none leading-relaxed placeholder:text-black/10 text-black"
                    rows={Math.max(1, block.content.split('\n').length)}
                  />
                )}

                {block.type === "todo" && (
                  <div className="flex items-start gap-4 py-1">
                    <button 
                      onClick={() => toggleTodo(block.id)}
                      className="mt-1 flex-shrink-0"
                    >
                      {block.checked ? (
                        <div className="w-6 h-6 bg-amber-500 border-2 border-black brutal-shadow-sm flex items-center justify-center">
                          <CheckSquare className="w-4 h-4 text-black" />
                        </div>
                      ) : (
                        <div className="w-6 h-6 bg-white border-2 border-black brutal-shadow-sm hover:bg-amber-500/20 transition-all" />
                      )}
                    </button>
                    <textarea
                      value={block.content}
                      onChange={(e) => updateBlock(block.id, e.target.value)}
                      placeholder="ACTION ITEM"
                      className={clsx(
                        "w-full min-h-[28px] text-[17px] font-bold mono-doc bg-transparent border-none outline-none focus:ring-0 p-0 resize-none leading-relaxed transition-all",
                        block.checked ? "text-black/30 line-through decoration-amber-500 decoration-2" : "text-black"
                      )}
                      rows={Math.max(1, block.content.split('\n').length)}
                    />
                  </div>
                )}

                {block.type === "callout" && (
                  <div className="flex items-start gap-6 p-8 bg-white border-4 border-black brutal-shadow transition-all group-hover:translate-x-[-2px] group-hover:translate-y-[-2px] group-hover:shadow-[8px_8px_0_0_#000]">
                    <div className="w-10 h-10 bg-amber-500 border-2 border-black flex items-center justify-center shrink-0">
                      <Zap className="w-6 h-6 text-black" />
                    </div>
                    <textarea
                      value={block.content}
                      onChange={(e) => updateBlock(block.id, e.target.value)}
                      placeholder="TACTICAL INSIGHT..."
                      className="w-full text-[16px] font-black uppercase mono-doc bg-transparent border-none outline-none focus:ring-0 p-0 resize-none leading-relaxed text-black"
                      rows={Math.max(1, block.content.split('\n').length)}
                    />
                  </div>
                )}

                {block.type === "table" && (
                  <div className="my-4 overflow-hidden border-4 border-black brutal-shadow bg-white">
                    <table className="w-full border-collapse">
                      <thead>
                        <tr className="bg-black">
                          {Array.isArray(block.content[0]) && block.content[0].map((header: string, hIdx: number) => (
                            <th key={hIdx} className="border-r-2 border-white/20 last:border-0 p-0">
                              <input
                                value={header}
                                onChange={(e) => {
                                  const newContent = [...block.content];
                                  newContent[0][hIdx] = e.target.value;
                                  updateBlock(block.id, newContent);
                                }}
                                className="w-full px-6 py-4 text-[12px] font-black uppercase tracking-widest mono-doc bg-transparent border-none outline-none focus:bg-amber-500/10 text-white placeholder:text-white/30"
                                placeholder="COL HEADER"
                              />
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {Array.isArray(block.content) && block.content.slice(1).map((row: any, rIdx: number) => (
                          <tr key={rIdx} className="border-t-2 border-black hover:bg-amber-500/5 transition-colors">
                            {Array.isArray(row) && row.map((cell: string, cIdx: number) => (
                              <td key={cIdx} className="border-r-2 border-black last:border-0 p-0">
                                <input
                                  value={cell}
                                  onChange={(e) => {
                                    const newContent = [...block.content];
                                    newContent[rIdx + 1][cIdx] = e.target.value;
                                    updateBlock(block.id, newContent);
                                  }}
                                  className="w-full px-6 py-4 text-[15px] font-bold mono-doc bg-transparent border-none outline-none focus:bg-amber-500/10 text-black"
                                />
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                    <button 
                      onClick={() => {
                        const newContent = [...block.content];
                        newContent.push(new Array(block.content[0].length).fill(""));
                        updateBlock(block.id, newContent);
                      }}
                      className="w-full py-4 text-[12px] font-black text-black hover:bg-amber-500 transition-all uppercase tracking-widest border-t-2 border-black"
                    >
                      + ADD ROW
                    </button>
                  </div>
                )}
              </div>

              {/* Tactical AI Intel */}
              {block.type !== "table" && (
                <button 
                  onClick={() => aiExpand(block.id)}
                  className="mt-1 opacity-0 group-hover:opacity-100 transition-all p-3 bg-white border-2 border-black brutal-shadow-sm hover:bg-amber-500 text-black"
                  title="ANALYSE DEPTH"
                >
                  <PenLine className="w-5 h-5" />
                </button>
              )}
            </motion.div>
          ))}
        </AnimatePresence>

        {/* Floating Tactical Bar */}
        <div className="fixed bottom-12 left-1/2 -translate-x-1/2 z-50">
          <div className="flex items-center gap-2 p-3 bg-white border-4 border-black brutal-shadow rounded-none">
            <ToolbarButton icon={Type} label="TEXT" onClick={() => addBlock("text")} />
            <ToolbarButton icon={Heading2} label="HEAD" onClick={() => addBlock("h2")} />
            <ToolbarButton icon={ListTodo} label="TODO" onClick={() => addBlock("todo")} />
            <ToolbarButton icon={TableIcon} label="DATA" onClick={() => addBlock("table")} />
            <ToolbarButton icon={AlertCircle} label="NOTE" onClick={() => addBlock("callout")} />
            <div className="w-[3px] h-8 bg-black mx-2" />
            <button className="p-2.5 hover:bg-black hover:text-white transition-all border-2 border-transparent hover:border-black">
              <MoreVertical className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function ToolbarButton({ icon: Icon, label, onClick }: { icon: any; label: string; onClick: () => void }) {
  return (
    <button 
      onClick={onClick}
      className="group relative p-3 hover:bg-amber-500 border-2 border-transparent hover:border-black transition-all flex flex-col items-center gap-1"
    >
      <Icon className="w-6 h-6 text-black transition-colors" />
      <span className="absolute -top-14 scale-0 group-hover:scale-100 px-4 py-2 bg-black text-white text-[12px] font-black transition-all brutal-shadow-sm whitespace-nowrap uppercase tracking-widest">
        {label}
      </span>
    </button>
  );
}
