"use client";

import { useState } from "react";
import { clsx } from "clsx";
import { Plus, Trash2, Sparkles, GripVertical, CheckSquare, List, Type, Table, AlertCircle } from "lucide-react";

type BlockType = "text" | "h2" | "todo" | "table" | "callout";

interface Block {
  id: string;
  type: BlockType;
  content: any;
}

export default function MiniNotion() {
  const [blocks, setBlocks] = useState<Block[]>([
    { id: "1", type: "h2", content: "Executive Strategy Scratchpad" },
    { id: "2", type: "text", content: "Use this space to refine your plans. Type '/' for commands (coming soon) or use the + button." },
  ]);

  const addBlock = (type: BlockType = "text") => {
    const newBlock: Block = {
      id: Math.random().toString(36).substr(2, 9),
      type,
      content: type === "table" ? [["Item", "Value"], ["", ""]] : "",
    };
    setBlocks([...blocks, newBlock]);
  };

  const updateBlock = (id: string, content: any) => {
    setBlocks(blocks.map(b => b.id === id ? { ...b, content } : b));
  };

  const deleteBlock = (id: string) => {
    setBlocks(blocks.filter(b => b.id !== id));
  };

  const aiExpand = async (id: string) => {
    const block = blocks.find(b => b.id === id);
    if (!block || !block.content) return;

    // Call AI to expand the thought
    // For now, just a placeholder simulation
    updateBlock(id, block.content + " [AI expanding thought...]");
    
    try {
      const res = await fetch("/api/evaluate", {
        method: "POST",
        body: JSON.stringify({
          question: "Expand this strategic thought into a structured plan:",
          answer: block.content,
          ideaContext: "Founder scratchpad"
        })
      });
      const data = await res.json();
      updateBlock(id, data.feedback);
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="space-y-6 pt-20 animate-in fade-in duration-1000">
      <header className="flex items-center justify-between">
        <h2 className="text-[20px] font-bold mono-doc flex items-center gap-2">
          📔 Strategic Workspace
        </h2>
        <div className="flex items-center gap-2">
          <button 
            onClick={() => addBlock("text")}
            className="p-1.5 hover:bg-notion-hover rounded-[4px] text-text-subtle hover:text-text-primary transition-colors"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>
      </header>

      <div className="space-y-4 min-h-[400px]">
        {blocks.map((block) => (
          <div key={block.id} className="group relative flex items-start gap-2">
            <div className="absolute -left-8 top-1 opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1">
              <button className="cursor-grab text-text-subtle hover:text-text-primary">
                <GripVertical className="w-4 h-4" />
              </button>
              <button 
                onClick={() => deleteBlock(block.id)}
                className="text-text-subtle hover:text-danger"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="flex-1">
              {block.type === "h2" && (
                <input
                  value={block.content}
                  onChange={(e) => updateBlock(block.id, e.target.value)}
                  className="w-full text-[20px] font-bold mono-doc bg-transparent border-none outline-none focus:ring-0 p-0"
                />
              )}

              {block.type === "text" && (
                <textarea
                  value={block.content}
                  onChange={(e) => updateBlock(block.id, e.target.value)}
                  placeholder="Start writing..."
                  className="w-full min-h-[24px] text-[15px] mono-doc bg-transparent border-none outline-none focus:ring-0 p-0 resize-none leading-relaxed"
                  rows={Math.max(1, block.content.split('\n').length)}
                />
              )}

              {block.type === "todo" && (
                <div className="flex items-center gap-3">
                  <CheckSquare className="w-4 h-4 text-text-subtle" />
                  <input
                    value={block.content}
                    onChange={(e) => updateBlock(block.id, e.target.value)}
                    className="flex-1 text-[15px] mono-doc bg-transparent border-none outline-none focus:ring-0 p-0"
                  />
                </div>
              )}

              {block.type === "callout" && (
                <div className="flex items-start gap-3 p-4 bg-notion-hover/40 rounded-[4px] border border-notion-border/30">
                  <AlertCircle className="w-5 h-5 text-amber-500 shrink-0" />
                  <textarea
                    value={block.content}
                    onChange={(e) => updateBlock(block.id, e.target.value)}
                    className="w-full text-[14px] mono-doc bg-transparent border-none outline-none focus:ring-0 p-0 resize-none leading-relaxed"
                  />
                </div>
              )}

              {block.type === "table" && (
                <div className="overflow-x-auto border border-notion-border rounded-[4px]">
                  <table className="w-full border-collapse">
                    <tbody>
                      {block.content.map((row: string[], rIdx: number) => (
                        <tr key={rIdx} className="border-b border-notion-border last:border-0">
                          {row.map((cell: string, cIdx: number) => (
                            <td key={cIdx} className="border-r border-notion-border last:border-0 p-0">
                              <input
                                value={cell}
                                onChange={(e) => {
                                  const newContent = [...block.content];
                                  newContent[rIdx][cIdx] = e.target.value;
                                  updateBlock(block.id, newContent);
                                }}
                                className={clsx(
                                  "w-full px-3 py-2 text-[13px] mono-doc bg-transparent border-none outline-none focus:bg-notion-hover/50",
                                  rIdx === 0 && "font-bold bg-notion-hover/20"
                                )}
                              />
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            <button 
              onClick={() => aiExpand(block.id)}
              className="opacity-0 group-hover:opacity-100 transition-opacity p-1.5 hover:bg-amber-500/10 rounded-[4px] text-amber-500/50 hover:text-amber-500"
              title="AI Expand"
            >
              <Sparkles className="w-4 h-4" />
            </button>
          </div>
        ))}

        <div className="pt-4 flex items-center gap-2 opacity-0 group-hover:opacity-100 hover:opacity-100 transition-opacity">
          <button 
            onClick={() => addBlock("text")}
            className="flex items-center gap-1.5 px-2 py-1 text-[13px] text-text-subtle hover:text-text-primary hover:bg-notion-hover rounded-[4px] inter-ui"
          >
            <Type className="w-3.5 h-3.5" /> Text
          </button>
          <button 
            onClick={() => addBlock("todo")}
            className="flex items-center gap-1.5 px-2 py-1 text-[13px] text-text-subtle hover:text-text-primary hover:bg-notion-hover rounded-[4px] inter-ui"
          >
            <CheckSquare className="w-3.5 h-3.5" /> Todo
          </button>
          <button 
            onClick={() => addBlock("table")}
            className="flex items-center gap-1.5 px-2 py-1 text-[13px] text-text-subtle hover:text-text-primary hover:bg-notion-hover rounded-[4px] inter-ui"
          >
            <Table className="w-3.5 h-3.5" /> Table
          </button>
          <button 
            onClick={() => addBlock("callout")}
            className="flex items-center gap-1.5 px-2 py-1 text-[13px] text-text-subtle hover:text-text-primary hover:bg-notion-hover rounded-[4px] inter-ui"
          >
            <AlertCircle className="w-3.5 h-3.5" /> Callout
          </button>
        </div>
      </div>
    </div>
  );
}
