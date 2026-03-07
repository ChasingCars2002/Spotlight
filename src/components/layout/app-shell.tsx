"use client";

import { Sidebar } from "./sidebar";
import { type ReactNode } from "react";

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-slate-50">
      <Sidebar />
      <main className="ml-60 min-h-screen transition-all duration-300">
        {children}
      </main>
    </div>
  );
}
