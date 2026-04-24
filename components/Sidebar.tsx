"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { clsx } from "clsx";
import { 
  Search, 
  Home, 
  Inbox, 
  FilePlus, 
  ShieldCheck, 
  Map, 
  Settings, 
  MoreHorizontal,
  ChevronDown,
  User,
  X
} from "lucide-react";

const SidebarItem = ({ 
  href, 
  icon: Icon, 
  label, 
  active,
  badge
}: { 
  href: string; 
  icon: any; 
  label: string; 
  active: boolean;
  badge?: string;
}) => (
  <Link
    href={href}
    className={clsx(
      "group flex items-center justify-between px-3 py-1.5 rounded-[4px] text-[13px] transition-all duration-200 inter-ui font-medium",
      active 
        ? "bg-notion-active text-text-primary shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)]" 
        : "text-text-secondary hover:bg-notion-hover hover:text-text-primary"
    )}
  >
    <div className="flex items-center gap-2.5">
      <Icon className={clsx(
        "w-[16px] h-[16px] transition-colors",
        active ? "text-amber-500" : "text-text-subtle group-hover:text-text-primary"
      )} />
      <span>{label}</span>
    </div>
    {badge && (
      <span className="text-[10px] px-1.5 py-0.5 bg-amber-500/10 text-amber-500 rounded-full font-bold">
        {badge}
      </span>
    )}
  </Link>
);

export default function Sidebar() {
  const pathname = usePathname();
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    const handleToggle = () => setIsMobileOpen(prev => !prev);
    window.addEventListener("toggle-sidebar", handleToggle);
    return () => window.removeEventListener("toggle-sidebar", handleToggle);
  }, []);

  // Close when pathname changes
  useEffect(() => {
    setIsMobileOpen(false);
  }, [pathname]);

  return (
    <>
      {/* Mobile Overlay */}
      {isMobileOpen && (
        <div 
          className="fixed inset-0 bg-black/60 z-40 md:hidden animate-in fade-in duration-300"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      <aside className={clsx(
        "fixed md:static inset-y-0 left-0 z-50 w-[240px] bg-[#1F1F1F] border-r border-[#333333]/50 flex flex-col shrink-0 transition-transform duration-300 md:translate-x-0",
        isMobileOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        {/* Profile / Workspace Header */}
        <div className="p-3 mb-2 group cursor-pointer hover:bg-notion-hover/50 transition-colors">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-6 h-6 bg-amber-500 rounded-[4px] flex items-center justify-center text-notion-bg text-[12px] font-bold">
                M
              </div>
              <div className="flex flex-col">
                <span className="text-[13px] font-semibold text-text-primary inter-ui leading-none">Mahir&apos;s Lab</span>
                <span className="text-[10px] text-text-subtle inter-ui mt-1">Founder Plan</span>
              </div>
            </div>
            <button 
              onClick={() => setIsMobileOpen(false)}
              className="md:hidden p-1 hover:bg-notion-hover rounded"
            >
              <X className="w-4 h-4 text-text-subtle" />
            </button>
            <ChevronDown className="hidden md:block w-3.5 h-3.5 text-text-subtle group-hover:text-text-primary" />
          </div>
        </div>

        <nav className="flex-1 px-2 space-y-0.5 overflow-y-auto">
          <SidebarItem 
            href="/search" 
            icon={Search} 
            label="Search" 
            active={pathname === "/search"} 
          />
          <SidebarItem 
            href="/inbox" 
            icon={Inbox} 
            label="Inbox" 
            active={pathname === "/inbox"} 
            badge="1"
          />
          <SidebarItem 
            href="/" 
            icon={Home} 
            label="Home" 
            active={pathname === "/"} 
          />
          
          <div className="mt-8 mb-2 px-3 flex items-center justify-between">
            <p className="text-[11px] font-bold text-text-subtle/50 uppercase tracking-[0.1em] inter-ui">
              WORKSPACE
            </p>
            <MoreHorizontal className="w-3.5 h-3.5 text-text-subtle/30" />
          </div>

          <SidebarItem 
            href="/validate" 
            icon={FilePlus} 
            label="New Validation" 
            active={pathname === "/validate"} 
          />
          <SidebarItem 
            href="/roadmap" 
            icon={Map} 
            label="Active Roadmap" 
            active={pathname === "/roadmap"} 
          />
          <SidebarItem 
            href="/arena" 
            icon={ShieldCheck} 
            label="The Arena" 
            active={pathname.startsWith("/arena")} 
          />

          <div className="mt-auto pt-8">
            <div className="px-3 mb-2">
              <p className="text-[11px] font-bold text-text-subtle/50 uppercase tracking-[0.1em] inter-ui">
                SETTINGS
              </p>
            </div>
            <SidebarItem 
              href="/settings" 
              icon={Settings} 
              label="Settings" 
              active={pathname === "/settings"} 
            />
            <SidebarItem 
              href="/profile" 
              icon={User} 
              label="Public Profile" 
              active={pathname === "/profile"} 
            />
          </div>
        </nav>

        <div className="p-4 mt-auto border-t border-[#333333]/30">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-2 h-2 bg-success rounded-full animate-pulse" />
            <span className="text-[10px] text-text-subtle font-medium inter-ui">Gemini 3 Flash Active</span>
          </div>
          <p className="text-[10px] text-text-subtle/60 inter-ui leading-tight">
            Anvil Workspace v2.4<br />
            Built for High Friction
          </p>
        </div>
      </aside>
    </>
  );
}
