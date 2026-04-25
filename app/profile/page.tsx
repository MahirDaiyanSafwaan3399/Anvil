"use client";

import { 
  User, 
  MapPin, 
  Link as LinkIcon, 
  Globe, 
  Code, 
  Zap, 
  ShieldCheck, 
  Trophy,
  MoreVertical,
  Calendar
} from "lucide-react";
import { clsx } from "clsx";

const StatCard = ({ icon: Icon, label, value, color }: { icon: any, label: string, value: string, color: string }) => (
  <div className="p-6 bg-notion-hover/20 border border-notion-border/30 rounded-2xl space-y-4">
    <div className={clsx("w-10 h-10 rounded-xl flex items-center justify-center border", color)}>
      <Icon className="w-5 h-5" />
    </div>
    <div className="space-y-1">
      <p className="text-[28px] font-bold mono-doc">{value}</p>
      <p className="text-[13px] text-text-subtle uppercase tracking-widest inter-ui font-bold">{label}</p>
    </div>
  </div>
);

export default function ProfilePage() {
  return (
    <div className="max-w-[720px] mx-auto space-y-16 animate-in fade-in slide-in-from-bottom-8 duration-700 pb-40">
      {/* Profile Header */}
      <section className="flex flex-col md:flex-row items-start md:items-end gap-8">
        <div className="relative group">
          <div className="w-32 h-32 bg-amber-500 rounded-3xl flex items-center justify-center text-notion-bg text-[48px] font-bold mono-doc shadow-2xl overflow-hidden">
            M
          </div>
          <div className="absolute -bottom-2 -right-2 p-2 bg-notion-bg border border-notion-border rounded-xl shadow-lg opacity-0 group-hover:opacity-100 transition-opacity">
            <Zap className="w-4 h-4 text-amber-500 fill-amber-500" />
          </div>
        </div>

        <div className="flex-1 space-y-4">
          <div className="space-y-1">
            <div className="flex items-center gap-3">
              <h1 className="text-[32px] font-bold mono-doc tracking-tight">Mahir Daiyan</h1>
              <span className="px-2 py-0.5 bg-amber-500/10 text-amber-500 text-[11px] font-bold uppercase tracking-widest rounded-full border border-amber-500/20">
                Lvl 24 Founder
              </span>
            </div>
            <p className="text-[18px] text-text-secondary mono-doc">Strategic Designer & High-Friction Builder</p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-[14px] text-text-subtle inter-ui">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              <span>Rajshahi, Bangladesh</span>
            </div>
            <div className="flex items-center gap-2">
              <LinkIcon className="w-4 h-4" />
              <a href="#" className="hover:text-amber-500 transition-colors">mahir.xyz</a>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              <span>Joined March 2026</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button className="px-6 py-2.5 bg-amber-500 text-notion-bg text-[14px] font-bold inter-ui rounded-xl hover:bg-amber-600 transition-all shadow-lg">
            Edit Profile
          </button>
          <button className="p-2.5 bg-notion-hover/50 hover:bg-notion-hover border border-notion-border/50 rounded-xl text-text-secondary transition-all">
            <Globe className="w-4 h-4" />
          </button>
          <button className="p-2.5 bg-notion-hover/50 hover:bg-notion-hover border border-notion-border/50 rounded-xl text-text-secondary transition-all">
            <Code className="w-4 h-4" />
          </button>
        </div>
      </section>

      <hr className="border-t border-notion-border/30" />

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard 
          icon={ShieldCheck} 
          label="Validation Score" 
          value="88.4" 
          color="bg-success/10 text-success border-success/20"
        />
        <StatCard 
          icon={Trophy} 
          label="Arena Victories" 
          value="12" 
          color="bg-amber-500/10 text-amber-500 border-amber-500/20"
        />
        <StatCard 
          icon={Zap} 
          label="Active Roadmaps" 
          value="3" 
          color="bg-blue-500/10 text-blue-500 border-blue-500/20"
        />
      </div>

      {/* Bio / About */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-12">
        <div className="md:col-span-2 space-y-6">
          <h3 className="text-[18px] font-bold mono-doc uppercase tracking-widest text-text-subtle">Background</h3>
          <div className="space-y-4 text-[16px] text-text-secondary mono-doc leading-relaxed">
            <p>
              I build products that prioritize long-term utility over short-term dopamine. 
              My process involves extreme pressure-testing of assumptions and building 
              high-friction environments that filter for quality and conviction.
            </p>
            <p>
              Currently exploring the intersection of AI-assisted strategic planning and 
              retro-technical aesthetics. Anvil is my primary forge for idea validation.
            </p>
          </div>
        </div>

        <div className="space-y-6">
          <h3 className="text-[18px] font-bold mono-doc uppercase tracking-widest text-text-subtle">Top Sectors</h3>
          <div className="space-y-3">
            {["Fintech", "Govtech", "Deep Learning", "EdTech"].map((sector) => (
              <div key={sector} className="flex items-center justify-between p-3 bg-notion-hover/10 border border-notion-border/20 rounded-xl">
                <span className="text-[14px] font-medium mono-doc">{sector}</span>
                <div className="flex gap-0.5">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <div key={i} className={clsx("w-1.5 h-1.5 rounded-full", i <= 4 ? "bg-amber-500" : "bg-notion-border")} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
