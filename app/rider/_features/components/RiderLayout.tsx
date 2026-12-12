"use client";

import React from "react";
import { BriefcaseBusiness, Navigation, UserRound } from "lucide-react";
import { useRiderRouter } from "@rider/hooks/useRiderRouter";

export default function RiderLayout({ children }: { children: React.ReactNode }): React.ReactElement {
  const router = useRiderRouter();

  const navItems = [
    { label: "Jobs", icon: BriefcaseBusiness, active: router.pathname.startsWith("/rider/jobs"), onClick: router.goToJobs },
    { label: "Active", icon: Navigation, active: router.pathname === router.routes.ACTIVE, onClick: router.goToActive },
    { label: "Profile", icon: UserRound, active: router.pathname === router.routes.PROFILE, onClick: router.goToProfile },
  ];

  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-md flex-col bg-[#eef0f3]">
      <main className="flex-1 overflow-y-auto no-scrollbar pb-[calc(76px+env(safe-area-inset-bottom))]">
        {children}
      </main>
      <nav aria-label="Rider navigation" className="fixed bottom-0 left-1/2 z-30 grid w-full max-w-md -translate-x-1/2 grid-cols-3 border-t border-brand-border/60 bg-surface/95 px-3 pt-2 shadow-[0_-8px_24px_rgba(17,24,39,0.06)] backdrop-blur-md" style={{ paddingBottom: "calc(0.5rem + env(safe-area-inset-bottom))" }}>
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <button key={item.label} type="button" onClick={() => void item.onClick()} aria-current={item.active ? "page" : undefined} className={`flex h-14 flex-col items-center justify-center gap-1 rounded-lg text-[11px] font-semibold ${item.active ? "text-primary" : "text-ink-muted"}`}>
              <span className={`flex h-7 w-10 items-center justify-center rounded-full ${item.active ? "bg-primary-light" : ""}`}><Icon className="h-5 w-5" /></span>
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
