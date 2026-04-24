"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { clsx } from "clsx";

const SidebarItem = ({ 
  href, 
  icon, 
  label, 
  active 
}: { 
  href: string; 
  icon: string; 
  label: string; 
  active: boolean;
}) => (
  <Link
    href={href}
    className={clsx(
      "flex items-center gap-2 px-3 py-1.5 rounded-md text-[13px] transition-colors inter-ui font-medium",
      active 
        ? "bg-notion-active text-text-primary" 
        : "text-text-secondary hover:bg-notion-hover hover:text-text-primary"
    )}
  >
    <span className="w-4 h-4 flex items-center justify-center text-[14px]">
      {icon}
    </span>
    {label}
  </Link>
);

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-[240px] h-full bg-notion-sidebar border-r border-notion-border/30 flex flex-col shrink-0">
      <div className="p-4 mb-2">
        <Link href="/" className="text-[16px] font-bold text-amber-500 inter-ui tracking-tight">
          ANVIL
        </Link>
      </div>

      <nav className="flex-1 px-3 space-y-0.5">
        <SidebarItem 
          href="/search" 
          icon="🔍" 
          label="Search" 
          active={pathname === "/search"} 
        />
        <SidebarItem 
          href="/" 
          icon="🏠" 
          label="Home" 
          active={pathname === "/"} 
        />
        <SidebarItem 
          href="/inbox" 
          icon="📥" 
          label="Inbox" 
          active={pathname === "/inbox"} 
        />

        <div className="mt-8 mb-2 px-3">
          <p className="text-[11px] font-semibold text-text-secondary uppercase tracking-widest inter-ui">
            WORKSPACE
          </p>
        </div>

        <SidebarItem 
          href="/validate" 
          icon="📄" 
          label="My Validation" 
          active={pathname === "/validate"} 
        />
        <SidebarItem 
          href="/arena" 
          icon="⚔️" 
          label="The Arena" 
          active={pathname.startsWith("/arena")} 
        />
        <SidebarItem 
          href="/roadmap" 
          icon="📊" 
          label="My Roadmap" 
          active={pathname === "/roadmap"} 
        />
      </nav>

      <div className="p-4 mt-auto">
        <p className="text-[10px] text-text-subtle inter-ui leading-tight">
          Built at Hacker Den · Friction Hackathon
        </p>
      </div>
    </aside>
  );
}
