"use client";

import React from "react";
import { useManagerRouter, ManagerRouter } from "@manager/hooks/useManagerRouter";
import { LayoutDashboard, ClipboardList, UtensilsCrossed, Grid2X2 } from "lucide-react";

export interface ManagerLayoutProps {
  children: React.ReactNode;
}

interface NavItem {
  label: string;
  path: string;
  icon: React.ReactNode;
  onClick: () => void;
}

export function ManagerLayout({ children }: ManagerLayoutProps): React.ReactElement {
  const router: ManagerRouter = useManagerRouter();
  const title: string =
    router.pathname === router.routes.ORDERS
      ? "Orders"
      : router.pathname === router.routes.MENU
        ? "Menu"
        : router.pathname === router.routes.TABLES
          ? "Tables"
          : "Manager Overview";

  const navItems: NavItem[] = [
    {
      label: "Dashboard",
      path: router.routes.DASHBOARD,
      icon: <LayoutDashboard className="w-4 h-4" />,
      onClick: (): void => {
        void router.goToDashboard();
      },
    },
    {
      label: "Orders",
      path: router.routes.ORDERS,
      icon: <ClipboardList className="w-4 h-4" />,
      onClick: (): void => {
        void router.goToOrders();
      },
    },
    {
      label: "Menu",
      path: router.routes.MENU,
      icon: <UtensilsCrossed className="w-4 h-4" />,
      onClick: (): void => {
        void router.goToMenu();
      },
    },
    {
      label: "Tables",
      path: router.routes.TABLES,
      icon: <Grid2X2 className="w-4 h-4" />,
      onClick: (): void => {
        void router.goToTables();
      },
    },
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col md:flex-row">
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex md:w-64 md:flex-col bg-white border-r border-gray-200 p-4">
        <div className="mb-6 px-2">
          <h2 className="text-lg font-extrabold text-gray-900 tracking-tight">
            Fastta Manager
          </h2>
          <p className="text-xs text-gray-500">The Feast Restaurant</p>
        </div>

        <nav className="space-y-1 flex-1">
          {navItems.map((item: NavItem): React.ReactElement => {
            const isActive: boolean = router.pathname === item.path;
            return (
              <button
                key={item.path}
                type="button"
                onClick={item.onClick}
                className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  isActive
                    ? "bg-[#EBF5FF] text-[#0084FF]"
                    : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 pb-16 md:pb-0">
        <header className="bg-white border-b border-gray-200 px-4 md:px-6 py-4 flex items-center justify-between sticky top-0 z-20">
          <h1 className="text-base md:text-lg font-bold text-gray-900">{title}</h1>
          <span className="text-xs font-medium text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-full">
            Kitchen Live
          </span>
        </header>

        <main className="flex-1 p-4 md:p-6 max-w-6xl w-full mx-auto">
          {children}
        </main>
      </div>

      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 inset-x-0 bg-white border-t border-gray-200 grid grid-cols-4 z-30">
        {navItems.map((item: NavItem): React.ReactElement => {
          const isActive: boolean = router.pathname === item.path;
          return (
            <button
              key={item.path}
              type="button"
              onClick={item.onClick}
              className={`flex flex-col items-center justify-center py-2.5 gap-1 text-[11px] font-medium cursor-pointer ${
                isActive ? "text-[#0084FF]" : "text-gray-500"
              }`}
            >
              {item.icon}
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
