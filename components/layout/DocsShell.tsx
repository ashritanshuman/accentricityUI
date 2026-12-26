"use client";

import React, { useEffect } from "react";
import { SidebarNav } from "./SidebarNav";
import { SiteFooter } from "./SiteFooter";
import { useLayoutScroll } from "./SmoothScrollProvider";

export function DocsShell({ children }: { children: React.ReactNode }) {
  const { setHasSidebar, mobileNavOpen, setMobileNavOpen } = useLayoutScroll();

  useEffect(() => {
    setHasSidebar(true);
    return () => setHasSidebar(false);
  }, [setHasSidebar]);

  return (
    <div className="flex min-h-[calc(100vh-3.5rem)] flex-col bg-white text-zinc-950">
      <div className="mx-auto flex w-full max-w-[1440px] flex-1 gap-8 px-4 sm:px-6">
        <SidebarNav open={mobileNavOpen} onClose={() => setMobileNavOpen(false)} />
        <main className="min-w-0 flex-1 py-8">{children}</main>
      </div>
      <SiteFooter />
    </div>
  );
}
