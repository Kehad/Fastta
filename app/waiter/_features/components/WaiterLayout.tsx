"use client";

import React from "react";
import { Bell, ClipboardList, Utensils, UtensilsCrossed } from "lucide-react";
import { useWaiterRouter, WaiterRouter } from "@waiter/hooks/useWaiterRouter";
import { useWaiter, WaiterContextType } from "@waiter/context/WaiterContext";

export interface WaiterLayoutProps {
  children: React.ReactNode;
}

export function WaiterLayout({
  children,
}: WaiterLayoutProps): React.ReactElement {
  const router: WaiterRouter = useWaiterRouter();
  const { unreadCount }: WaiterContextType = useWaiter();

  if (router.pathname === router.routes.CREATE_ACCOUNT) {
    return <>{children}</>;
  }

  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-md flex-col bg-[#eef0f3]">
      <main className="flex-1 overflow-y-auto no-scrollbar pb-[calc(76px+env(safe-area-inset-bottom))]">
        {children}
      </main>

      <nav
        aria-label="Waiter navigation"
        className="fixed bottom-0 left-1/2 z-30 w-full max-w-md -translate-x-1/2 border-t border-brand-border/60 bg-surface/95 px-3 pt-2 shadow-[0_-8px_24px_rgba(17,24,39,0.06)] backdrop-blur-md"
        style={{ paddingBottom: "calc(0.5rem + env(safe-area-inset-bottom))" }}
      >
        <div className="grid h-[58px] grid-cols-3 items-center">
          <button
            type="button"
            aria-current={
              router.pathname.startsWith(router.routes.ORDERS)
                ? "page"
                : undefined
            }
            onClick={(): void => {
              void router.goToOrders();
            }}
            className={`flex h-14 min-w-0 flex-col items-center justify-center gap-1 rounded-lg text-[11px] font-semibold transition-colors cursor-pointer ${
              router.pathname.startsWith(router.routes.ORDERS)
                ? "text-primary"
                : "text-ink-muted hover:text-ink"
            }`}
          >
            <span
              className={`flex h-10 w-15 items-center px-4 justify-center rounded-full transition-colors ${
                router.pathname.startsWith(router.routes.ORDERS)
                  ? "bg-primary text-white font-bold"
                  : "bg-transparent"
              }`}
            >
              <ClipboardList className="h-5 w-5" />
            </span>
            <span>Orders</span>
          </button>

           <button
            type="button"
            aria-current={
              router.pathname.startsWith(router.routes.MENU)
                ? "page"
                : undefined
            }
            onClick={(): void => {
              void router.goToMenu();
            }}
            className={`flex h-14 min-w-0 flex-col items-center justify-center gap-1 rounded-lg text-[11px] font-semibold transition-colors cursor-pointer ${
              router.pathname.startsWith(router.routes.MENU)
                ? "text-primary"
                : "text-ink-muted hover:text-ink"
            }`}
          >
            <span
              className={`flex h-10 w-15 items-center px-4 justify-center rounded-full transition-colors ${
                router.pathname.startsWith(router.routes.MENU)
                  ? "bg-primary text-white font-bold"
                  : "bg-transparent"
              }`}
            >
              <Utensils className="h-6 w-6" />
            </span>
            <span>Menu</span>
          </button>

          

          <button
            type="button"
            aria-current={
              router.pathname.startsWith(router.routes.NOTIFICATIONS)
                ? "page"
                : undefined
            }
            onClick={(): void => {
              void router.goToNotifications();
            }}
            className={`relative flex h-14 min-w-0 flex-col items-center justify-center gap-1 rounded-lg text-[11px] font-semibold transition-colors cursor-pointer ${
              router.pathname.startsWith(router.routes.NOTIFICATIONS)
                ? "text-primary"
                : "text-ink-muted hover:text-ink"
            }`}
          >
            <span
              className={`relative flex h-10 w-15 items-center px-4 justify-center rounded-full transition-colors ${
                router.pathname.startsWith(router.routes.NOTIFICATIONS)
                  ? "bg-primary text-white font-bold"
                  : "bg-transparent"
              }`}
            >
              <Bell className="h-5 w-5" />
              {unreadCount > 0 && (
                <span className="absolute -right-0.5 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full border-2 border-surface bg-primary px-0.5 text-[9px] leading-none text-white">
                  {unreadCount > 9 ? "9+" : unreadCount}
                </span>
              )}
            </span>
            <span>Alerts</span>
          </button>
        </div>
      </nav>
    </div>
  );
}
