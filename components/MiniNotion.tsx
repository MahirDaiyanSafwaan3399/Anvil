"use client";

import { useState } from "react";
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
  MoreVertical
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
    { id: "1", type: "h2", content: "Executive Strategy Scratchpad" },
    { id: "2", type: "text", content: "Use this space to refine your plans. Type '/' for commands or use the floating toolbar below." },
    { id: "3", type: "callout", content: "Strategic Tip: Deep clarity on your 'Unfair Advantage' is the difference between a project and a business." },
  ]);

  const addBlock = (type: BlockType = "text") => {
    const newBlock: Block = {
      id: Math.random().toString(36).substr(2, 9),
      type,
      content: type === "table" ? [["Phase", "Action Item"], ["", ""]] : "",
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

    // Call AI to expand the thought
    const originalContent = block.content;
    updateBlock(id, originalContent + "...");
    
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
    <div className="max-w-3xl mx-auto space-y-12 pt-20 pb-40 animate-in fade-in duration-1000">
      {/* Premium Header */}
      <header className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-amber-500/10 rounded-xl flex items-center justify-center border border-amber-500/20">
              <Sparkles className="w-5 h-5 text-amber-500" />
            </div>
            <div>
              <h2 className="text-[24px] font-bold mono-doc tracking-tight">
                Strategic Workspace
              </h2>
              <p className="text-[13px] text-text-subtle inter-ui">Where intuition meets execution.</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button 
              onClick={() => addBlock("text")}
              className="flex items-center gap-2 px-3 py-1.5 bg-notion-hover/50 hover:bg-notion-hover rounded-lg text-[13px] font-medium text-text-secondary hover:text-text-primary transition-all border border-notion-border/50"
            >
              <Plus className="w-4 h-4" />
              <span>New Block</span>
            </button>
          </div>
        </div>
        <hr className="border-t border-notion-border/30" />
      </header>

      {/* Editor Surface */}
      <div className="space-y-2 min-h-[500px]">
        <AnimatePresence initial={false}>
          {blocks.map((block) => (
            <motion.div 
              key={block.id}
              layout
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="group relative flex items-start gap-4 px-4 py-2 hover:bg-notion-hover/20 rounded-xl transition-colors"
            >
              {/* Drag & Action Handles */}
              <div className="absolute -left-6 top-3 opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-0.5">
                <button className="cursor-grab p-1 text-text-subtle/40 hover:text-text-primary transition-colors">
                  <GripVertical className="w-4 h-4" />
                </button>
                <div className="w-[1px] h-3 bg-notion-border/30 mx-0.5" />
                <button 
                  onClick={() => deleteBlock(block.id)}
                  className="p-1 text-text-subtle/40 hover:text-danger transition-colors"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Content Area */}
              <div className="flex-1 min-w-0">
                {block.type === "h2" && (
                  <input
                    value={block.content}
                    onChange={(e) => updateBlock(block.id, e.target.value)}
                    placeholder="Heading 2"
                    className="w-full text-[24px] font-bold mono-doc bg-transparent border-none outline-none focus:ring-0 p-0 placeholder:text-text-subtle/30"
                  />
                )}

                {block.type === "text" && (
                  <textarea
                    value={block.content}
                    onChange={(e) => updateBlock(block.id, e.target.value)}
                    placeholder="Start writing or use '/' for commands..."
                    className="w-full min-h-[28px] text-[16px] mono-doc bg-transparent border-none outline-none focus:ring-0 p-0 resize-none leading-relaxed placeholder:text-text-subtle/30"
                    rows={Math.max(1, block.content.split('\n').length)}
                  />
                )}

                {block.type === "todo" && (
                  <div className="flex items-start gap-3 py-1">
                    <button 
                      onClick={() => toggleTodo(block.id)}
                      className="mt-1 flex-shrink-0"
                    >
                      {block.checked ? (
                        <CheckSquare className="w-5 h-5 text-amber-500" />
                      ) : (
                        <Square className="w-5 h-5 text-text-subtle hover:text-text-primary transition-colors" />
                      )}
                    </button>
                    <textarea
                      value={block.content}
                      onChange={(e) => updateBlock(block.id, e.target.value)}
                      placeholder="To-do item"
                      className={clsx(
                        "w-full min-h-[24px] text-[16px] mono-doc bg-transparent border-none outline-none focus:ring-0 p-0 resize-none leading-relaxed transition-all",
                        block.checked ? "text-text-subtle line-through opacity-50" : "text-text-primary"
                      )}
                      rows={Math.max(1, block.content.split('\n').length)}
                    />
                  </div>
                )}

                {block.type === "callout" && (
                  <div className="flex items-start gap-4 p-5 bg-amber-500/[0.03] rounded-xl border border-amber-500/10 shadow-sm">
                    <AlertCircle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                    <textarea
                      value={block.content}
                      onChange={(e) => updateBlock(block.id, e.target.value)}
                      placeholder="Insight or tip..."
                      className="w-full text-[15px] italic mono-doc bg-transparent border-none outline-none focus:ring-0 p-0 resize-none leading-relaxed text-text-secondary"
                      rows={Math.max(1, block.content.split('\n').length)}
                    />
                  </div>
                )}

                {block.type === "table" && (
                  <div className="my-2 overflow-hidden border border-notion-border/50 rounded-xl shadow-sm bg-notion-bg">
                    <table className="w-full border-collapse">
                      <thead>
                        <tr className="bg-notion-hover/30">
                          {Array.isArray(block.content[0]) && block.content[0].map((header: string, hIdx: number) => (
                            <th key={hIdx} className="border-r border-notion-border/30 last:border-0 p-0">
                              <input
                                value={header}
                                onChange={(e) => {
                                  const newContent = [...block.content];
                                  newContent[0][hIdx] = e.target.value;
                                  updateBlock(block.id, newContent);
                                }}
                                className="w-full px-4 py-2.5 text-[12px] font-bold uppercase tracking-wider mono-doc bg-transparent border-none outline-none focus:bg-amber-500/5 text-text-secondary"
                              />
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {Array.isArray(block.content) && block.content.slice(1).map((row: any, rIdx: number) => (
                          <tr key={rIdx} className="border-t border-notion-border/30 hover:bg-notion-hover/10 transition-colors">
                            {Array.isArray(row) && row.map((cell: string, cIdx: number) => (
                              <td key={cIdx} className="border-r border-notion-border/30 last:border-0 p-0">
                                <input
                                  value={cell}
                                  onChange={(e) => {
                                    const newContent = [...block.content];
                                    newContent[rIdx + 1][cIdx] = e.target.value;
                                    updateBlock(block.id, newContent);
                                  }}
                                  className="w-full px-4 py-3 text-[14px] mono-doc bg-transparent border-none outline-none focus:bg-amber-500/5"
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
                      className="w-full py-2 text-[11px] font-bold text-text-subtle hover:text-text-primary bg-notion-hover/20 hover:bg-notion-hover/40 transition-all uppercase tracking-widest border-t border-notion-border/30"
                    >
                      + Add Row
                    </button>
                  </div>
                )}
              </div>

              {/* AI Sparkle */}
              {block.type !== "table" && (
                <button 
                  onClick={() => aiExpand(block.id)}
                  className="mt-1 opacity-0 group-hover:opacity-100 transition-all p-2 hover:bg-amber-500/10 rounded-lg text-amber-500/40 hover:text-amber-500 hover:shadow-[0_0_15px_rgba(245,158,11,0.2)]"
                  title="Strategic Expansion"
                >
                  <Sparkles className="w-4 h-4" />
                </button>
              )}
            </motion.div>
          ))}
        </AnimatePresence>

        {/* Floating Action Bar */}
        <div className="fixed bottom-12 left-1/2 -translate-x-1/2 z-50">
          <div className="flex items-center gap-1 p-1.5 bg-[#1F1F1F] border border-[#333333] shadow-2xl rounded-2xl backdrop-blur-xl">
            <ToolbarButton icon={Type} label="Text" onClick={() => addBlock("text")} />
            <ToolbarButton icon={Heading2} label="Heading" onClick={() => addBlock("h2")} />
            <ToolbarButton icon={ListTodo} label="To-do" onClick={() => addBlock("todo")} />
            <ToolbarButton icon={TableIcon} label="Table" onClick={() => addBlock("table")} />
            <ToolbarButton icon={AlertCircle} label="Callout" onClick={() => addBlock("callout")} />
            <div className="w-[1px] h-4 bg-white/10 mx-2" />
            <button className="p-2 hover:bg-notion-hover rounded-xl text-text-subtle transition-colors">
              <MoreVertical className="w-4 h-4" />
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
      className="group relative p-2.5 hover:bg-notion-hover rounded-xl transition-all flex flex-col items-center gap-1"
    >
      <Icon className="w-5 h-5 text-text-secondary group-hover:text-amber-500 transition-colors" />
      <span className="absolute -top-10 scale-0 group-hover:scale-100 px-2 py-1 bg-[#1F1F1F] border border-[#333333] text-[11px] font-bold text-white rounded-md transition-all">
        {label}
      </span>
    </button>
  );
}
