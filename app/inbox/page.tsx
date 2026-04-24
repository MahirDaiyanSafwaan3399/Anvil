"use client";

import { useState } from "react";
import { Mail, Bell, CheckCircle, MessageSquare, ArrowUpRight, Inbox as InboxIcon, Settings } from "lucide-react";
import Link from "next/link";
import { clsx } from "clsx";

interface Notification {
  id: string;
  type: 'challenge' | 'upvote' | 'system';
  title: string;
  description: string;
  time: string;
  read: boolean;
  actionUrl?: string;
}

export default function InboxPage() {
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: "1",
      type: 'challenge',
      title: "New Challenge on 'SaaS for SMBs'",
      description: "Someone challenged your distribution strategy. View their argument.",
      time: "2h ago",
      read: false,
      actionUrl: "/arena"
    },
    {
      id: "2",
      type: 'upvote',
      title: "10 Upvotes Milestone",
      description: "Your validation strategy for 'HealthTech AI' is trending.",
      time: "5h ago",
      read: true
    },
    {
      id: "3",
      type: 'system',
      title: "Gemini 3 Flash Enabled",
      description: "Your workspace is now powered by the latest intelligence model.",
      time: "1d ago",
      read: true
    }
  ]);

  const markAllRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
  };

  return (
    <div className="max-w-[720px] mx-auto space-y-12 animate-in fade-in duration-1000">
      <header className="flex items-center justify-between">
        <div className="space-y-1">
          <h1 className="text-[24px] font-bold mono-doc flex items-center gap-3">
            <InboxIcon className="w-6 h-6 text-amber-500" /> Inbox
          </h1>
          <p className="text-[13px] text-text-secondary mono-doc">
            All activity related to your validated ideas.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button 
            onClick={markAllRead}
            className="p-2 hover:bg-notion-hover rounded-[4px] text-text-subtle hover:text-text-primary transition-colors"
            title="Mark all as read"
          >
            <CheckCircle className="w-5 h-5" />
          </button>
          <button className="p-2 hover:bg-notion-hover rounded-[4px] text-text-subtle transition-colors">
            <Settings className="w-5 h-5" />
          </button>
        </div>
      </header>

      <div className="space-y-1 divide-y divide-notion-border/30">
        {notifications.length > 0 ? (
          notifications.map((notif) => (
            <div 
              key={notif.id}
              className={clsx(
                "group relative flex items-start gap-4 p-4 transition-colors rounded-[4px] hover:bg-notion-hover",
                !notif.read && "bg-amber-500/5"
              )}
            >
              {!notif.read && (
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-amber-500 rounded-r-full" />
              )}
              
              <div className="mt-1">
                {notif.type === 'challenge' && <MessageSquare className="w-5 h-5 text-danger" />}
                {notif.type === 'upvote' && <ArrowUpRight className="w-5 h-5 text-success" />}
                {notif.type === 'system' && <Sparkles className="w-5 h-5 text-amber-500" />}
              </div>

              <div className="flex-1 space-y-1">
                <div className="flex items-center justify-between">
                  <h3 className={clsx("text-[14px] mono-doc font-bold", !notif.read ? "text-text-primary" : "text-text-secondary")}>
                    {notif.title}
                  </h3>
                  <span className="text-[11px] text-text-subtle mono-doc">{notif.time}</span>
                </div>
                <p className="text-[13px] text-text-secondary mono-doc leading-relaxed">
                  {notif.description}
                </p>
                {notif.actionUrl && (
                  <Link 
                    href={notif.actionUrl}
                    className="inline-block pt-2 text-[12px] text-amber-500 hover:underline mono-doc"
                  >
                    Take Action →
                  </Link>
                )}
              </div>
            </div>
          ))
        ) : (
          <div className="py-20 text-center space-y-4">
            <Mail className="w-12 h-12 text-notion-border mx-auto" />
            <p className="mono-doc text-[14px] text-text-subtle">Your inbox is clear.</p>
          </div>
        )}
      </div>

      <footer className="pt-20 text-center border-t border-notion-border/30">
        <p className="text-[12px] text-text-subtle mono-doc">
          You are receiving notifications because you published ideas to the Arena.
        </p>
      </footer>
    </div>
  );
}

function Sparkles({ className }: { className?: string }) {
  return (
    <svg 
      className={className} 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round"
    >
      <path d="M12 3l1.912 5.813a2 2 0 001.275 1.275L21 12l-5.813 1.912a2 2 0 00-1.275 1.275L12 21l-1.912-5.813a2 2 0 00-1.275-1.275L3 12l5.813-1.912a2 2 0 001.275-1.275L12 3z" />
      <path d="M5 3l1 1" />
      <path d="M19 3l-1 1" />
      <path d="M5 21l1-1" />
      <path d="M19 21l-1-1" />
    </svg>
  );
}
