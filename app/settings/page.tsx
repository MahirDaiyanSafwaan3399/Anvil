"use client";

import { useState } from "react";
import { 
  Settings as SettingsIcon, 
  Key, 
  Shield, 
  Bell, 
  Trash2, 
  Globe, 
  Monitor,
  Database
} from "lucide-react";
import { clsx } from "clsx";

const SettingsSection = ({ title, description, children }: { title: string, description: string, children: React.ReactNode }) => (
  <section className="space-y-6">
    <div className="space-y-1">
      <h3 className="text-[18px] font-bold mono-doc">{title}</h3>
      <p className="text-[14px] text-text-secondary mono-doc">{description}</p>
    </div>
    <div className="space-y-4">
      {children}
    </div>
  </section>
);

const SettingRow = ({ label, description, children }: { label: string, description: string, children: React.ReactNode }) => (
  <div className="flex items-start justify-between p-4 bg-notion-hover/20 border border-notion-border/30 rounded-xl">
    <div className="space-y-1">
      <p className="text-[15px] font-bold mono-doc">{label}</p>
      <p className="text-[13px] text-text-subtle inter-ui">{description}</p>
    </div>
    <div className="flex-shrink-0">
      {children}
    </div>
  </div>
);

export default function SettingsPage() {
  const [geminiKey, setGeminiKey] = useState("••••••••••••••••");
  const [showKey, setShowKey] = useState(false);

  return (
    <div className="max-w-[720px] mx-auto space-y-16 animate-in fade-in slide-in-from-bottom-8 duration-700">
      <header className="space-y-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-amber-500 border-2 border-black flex items-center justify-center brutal-shadow-sm">
            <SettingsIcon className="w-6 h-6 text-black" />
          </div>
          <div>
            <h1 className="text-[28px] font-black mono-doc tracking-tight uppercase">System Configuration</h1>
            <p className="text-[14px] text-text-subtle font-bold inter-ui">Manage your environment and validation parameters.</p>
          </div>
        </div>
        <hr className="border-t-2 border-black" />
      </header>

      <div className="space-y-12 pb-40">
        {/* Authentication & API */}
        <SettingsSection 
          title="API Infrastructure" 
          description="Control the intelligence powering your validation engine."
        >
          <SettingRow 
            label="Gemini API Key" 
            description="Used for sector analysis and tailored question generation."
          >
            <div className="flex items-center gap-2">
              <input 
                type={showKey ? "text" : "password"} 
                value={geminiKey}
                onChange={(e) => setGeminiKey(e.target.value)}
                className="bg-notion-bg border border-notion-border/50 rounded-md px-3 py-1 text-[13px] mono-doc w-48 focus:ring-1 focus:ring-amber-500/50 outline-none"
              />
              <button 
                onClick={() => setShowKey(!showKey)}
                className="p-1.5 hover:bg-notion-hover rounded-md text-text-subtle transition-colors"
              >
                <Monitor className="w-4 h-4" />
              </button>
            </div>
          </SettingRow>

          <SettingRow 
            label="Firebase Connection" 
            description="Status of your database and idea persistence layer."
          >
            <div className="flex items-center gap-2 px-3 py-1 bg-success/10 text-success rounded-full text-[11px] font-bold uppercase tracking-wider">
              <Database className="w-3 h-3" />
              <span>Operational</span>
            </div>
          </SettingRow>
        </SettingsSection>

        {/* Workspace Preferences */}
        <SettingsSection 
          title="Validation Parameters" 
          description="Customize the friction levels of the validation process."
        >
          <SettingRow 
            label="High Friction Mode" 
            description="Require longer, more detailed answers for all questions."
          >
            <div className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" defaultChecked />
              <div className="w-11 h-6 bg-notion-border/50 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-amber-500"></div>
            </div>
          </SettingRow>

          <SettingRow 
            label="Public Arena" 
            description="Automatically publish successful roadmaps to the public arena."
          >
            <div className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" />
              <div className="w-11 h-6 bg-notion-border/50 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-amber-500"></div>
            </div>
          </SettingRow>
        </SettingsSection>

        {/* Security & Danger Zone */}
        <SettingsSection 
          title="Danger Zone" 
          description="Irreversible actions for your workspace data."
        >
          <div className="p-4 bg-danger/5 border border-danger/20 rounded-xl flex items-center justify-between">
            <div className="space-y-1">
              <p className="text-[15px] font-bold mono-doc text-danger">Reset Local Tasks</p>
              <p className="text-[13px] text-text-subtle inter-ui">Clears all checked tasks across all active roadmaps.</p>
            </div>
            <button className="px-4 py-2 bg-danger/10 hover:bg-danger/20 text-danger text-[13px] font-bold inter-ui rounded-lg transition-all">
              Execute Reset
            </button>
          </div>
        </SettingsSection>
      </div>
    </div>
  );
}
