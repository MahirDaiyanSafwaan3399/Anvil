"use client";

import { Menu, X } from "lucide-react";
import { useState, useEffect } from "react";
import Link from "next/link";

export default function MobileNav() {
  const [isOpen, setIsOpen] = useState(false);

  // Close sidebar on navigation
  useEffect(() => {
    const handleRouteChange = () => setIsOpen(false);
    window.addEventListener("popstate", handleRouteChange);
    return () => window.removeEventListener("popstate", handleRouteChange);
  }, []);

  // Use a custom event to communicate with Sidebar
  const toggleSidebar = () => {
    const event = new CustomEvent("toggle-sidebar");
    window.dispatchEvent(event);
  };

  return (
    <div className="md:hidden flex items-center justify-between px-4 py-3 bg-[#1F1F1F] border-b border-[#333333]/50 shrink-0">
      <Link href="/" className="text-[14px] font-bold text-amber-500 inter-ui tracking-tight">
        ANVIL
      </Link>
      
      <button 
        onClick={toggleSidebar}
        className="p-2 hover:bg-notion-hover rounded-md text-text-secondary"
      >
        <Menu className="w-5 h-5" />
      </button>
    </div>
  );
}
