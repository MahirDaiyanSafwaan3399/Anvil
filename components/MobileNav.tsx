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
    <div className="md:hidden flex items-center justify-between px-6 py-4 bg-notion-sidebar border-b-2 border-black shrink-0">
      <Link href="/" className="text-[16px] font-black text-black inter-ui tracking-tighter uppercase">
        ANVIL
      </Link>
      
      <button 
        onClick={toggleSidebar}
        className="p-2 hover:bg-amber-500 rounded-none text-black border-2 border-black brutal-shadow-sm"
      >
        <Menu className="w-5 h-5" />
      </button>
    </div>
  );
}
