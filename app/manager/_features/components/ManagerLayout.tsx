"use client";

import React from "react";
import { useManagerRouter, ManagerRouter } from "@manager/hooks/useManagerRouter";
import {
  LayoutDashboard,
  ClipboardList,
  UtensilsCrossed,
  Grid2X2,
  QrCode,
  Search,
  Bell,
  Settings,
  CircleHelp,
  LogOut,
  ChartNoAxesCombined,
  Users,
} from "lucide-react";

export interface ManagerLayoutProps { children: React.ReactNode }

interface NavItem {
  label: string;
  path: string;
  icon: React.ReactNode;
  onClick: () => void;
}

export function ManagerLayout({ children }: ManagerLayoutProps): React.ReactElement {
  const router: ManagerRouter = useManagerRouter();
  const title: string = router.pathname === router.routes.ORDERS
    ? "Orders"
    : router.pathname === router.routes.MENU
      ? "Menu Management"
      : router.pathname === router.routes.TABLES
        ? "Tables"
        : router.pathname === router.routes.QR_CODE
          ? "QR Code Management"
          : router.pathname === router.routes.STAFF
            ? "Staff Management"
            : router.pathname === router.routes.SALES
              ? "Sales & Revenue"
              : router.pathname === router.routes.SETTINGS
                ? "Settings"
                : router.pathname === router.routes.PROFILE
                  ? "Profile"
                  : "Overview";

  const navItems: NavItem[] = [
    { label: "Overview", path: router.routes.DASHBOARD, icon: <LayoutDashboard className="h-4 w-4" />, onClick: () => void router.goToDashboard() },
    { label: "Orders", path: router.routes.ORDERS, icon: <ClipboardList className="h-4 w-4" />, onClick: () => void router.goToOrders() },
    { label: "Menu", path: router.routes.MENU, icon: <UtensilsCrossed className="h-4 w-4" />, onClick: () => void router.goToMenu() },
  ];

  return (
    <div className="min-h-screen bg-[#F7F9FC] flex">
      <aside className="hidden md:flex w-[168px] shrink-0 flex-col border-r border-[#E8EDF4] bg-white">
        <div className="h-[68px] flex items-center px-5">
          <div className="flex items-center gap-2">
            <div className="grid h-7 w-7 grid-cols-2 gap-[2px] rotate-45">
              <span className="rounded-[2px] bg-[#0084FF]" />
              <span className="rounded-[2px] bg-[#0084FF]" />
              <span className="rounded-[2px] bg-[#0084FF]" />
              <span className="rounded-[2px] bg-[#0084FF]" />
            </div>
            <div>
              <div className="text-[16px] font-black leading-none text-[#202A3A]">yeast</div>
              <div className="mt-1 text-[8px] font-semibold text-[#9AA4B2]">THE FEAST RESTAURANT</div>
            </div>
          </div>
        </div>

        <nav className="flex-1 space-y-1 px-3 py-3">
          {navItems.map((item: NavItem): React.ReactElement => {
            const isActive = router.pathname === item.path;
            return (
              <button
                key={item.path}
                type="button"
                onClick={item.onClick}
                className={`w-full flex h-9 items-center gap-2.5 rounded-md px-3 text-[11px] font-bold transition-colors ${
                  isActive ? "bg-[#0084FF] text-white" : "text-[#667085] hover:bg-[#F4F7FB]"
                }`}
              >
                {item.icon}<span>{item.label}</span>
              </button>
            );
          })}
          <div className="pt-5">
            <p className="px-3 pb-2 text-[9px] font-bold uppercase text-[#A5ADBA]">Sales &amp; Reports</p>
            {(
              [
                ["QR Code", <QrCode key="qr" className="h-4 w-4" />],
                ["Sales & Revenue", <ChartNoAxesCombined key="sales" className="h-4 w-4" />],
              ] as [string, React.ReactNode][]
            ).map(([label, icon]) => (
              <button key={label} type="button" onClick={label === "QR Code" ? () => void router.goToQrCode() : label === "Sales & Revenue" ? () => void router.goToSales() : undefined} className={`flex h-9 w-full items-center gap-2.5 rounded-md px-3 text-[11px] font-bold ${(router.pathname === router.routes.QR_CODE && label === "QR Code") || (router.pathname === router.routes.SALES && label === "Sales & Revenue") ? "bg-[#0084FF] text-white" : "text-[#667085] hover:bg-[#F4F7FB]"}`}>
                {icon}<span>{label}</span>
              </button>
            ))}
          </div>
          <div className="pt-3">
            <p className="px-3 pb-2 text-[9px] font-bold uppercase text-[#A5ADBA]">Staff &amp; Settings</p>
            <button type="button" onClick={() => void router.goToStaff()} className={`flex h-9 w-full items-center gap-2.5 rounded-md px-3 text-[11px] font-bold ${router.pathname === router.routes.STAFF ? "bg-[#0084FF] text-white" : "text-[#667085] hover:bg-[#F4F7FB]"}`}><Users className="h-4 w-4" /><span>Staff</span></button>
            <button type="button" onClick={() => void router.goToSettings()} className={`flex h-9 w-full items-center gap-2.5 rounded-md px-3 text-[11px] font-bold ${router.pathname === router.routes.SETTINGS ? "bg-[#0084FF] text-white" : "text-[#667085] hover:bg-[#F4F7FB]"}`}><Settings className="h-4 w-4" /><span>Settings</span></button>
          </div>
        </nav>

        <div className="m-3 rounded-lg bg-[#0A63C9] p-3 text-white">
          <div className="mb-2 flex h-7 w-7 items-center justify-center rounded-full bg-white/15"><CircleHelp className="h-4 w-4" /></div>
          <p className="text-[10px] font-bold">Need Help</p>
          <p className="mt-1 text-[8px] leading-4 text-white/75">Questions or concerns? Need a hand?</p>
          <button type="button" className="mt-2 h-7 w-full rounded-md bg-white text-[9px] font-bold text-[#0A63C9]">Upgrade Plan</button>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col pb-16 md:pb-0">
        <header className="sticky top-0 z-20 flex h-[68px] items-center justify-between border-b border-[#E8EDF4] bg-white px-4 md:px-6">
          <h1 className="text-[15px] font-extrabold text-[#202A3A]">{title}</h1>
          <div className="flex items-center gap-3">
            <label className="hidden h-8 w-[230px] items-center gap-2 rounded-md border border-[#E8EDF4] bg-white px-3 lg:flex">
              <Search className="h-3.5 w-3.5 text-[#A5ADBA]" />
              <input className="min-w-0 flex-1 text-[10px] outline-none" placeholder="Search Menu, orders and settings" />
              <span className="text-[#B1B7C2]">⌘</span>
            </label>
            <button type="button" className="relative flex h-8 w-8 items-center justify-center rounded-md border border-[#EDF0F4] text-[#667085]"><Bell className="h-4 w-4" /><span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-[#0084FF]" /></button>
            <button type="button" onClick={() => void router.goToProfile()} className="hidden items-center gap-2 sm:flex">
              <div className="grid h-8 w-8 place-items-center rounded-full bg-[#C9D9EA] text-[10px] font-bold text-[#31556F]">RK</div>
              <div className="text-left"><p className="text-[9px] font-bold text-[#344054]">Kolinde-Kodeboy</p><p className="text-[8px] text-[#98A2B3]">Manager</p></div>
            </button>
          </div>
        </header>
        <main className="w-full flex-1 p-4 md:p-5">{children}</main>
      </div>

      <nav className="fixed inset-x-0 bottom-0 z-30 grid h-16 grid-cols-3 border-t border-[#E8EDF4] bg-white md:hidden">
        {navItems.map((item: NavItem): React.ReactElement => {
          const isActive = router.pathname === item.path;
          return (
            <button key={item.path} type="button" onClick={item.onClick} className={`flex flex-col items-center justify-center gap-1 text-[10px] font-bold ${isActive ? "text-[#0084FF]" : "text-[#98A2B3]"}`}>
              {item.icon}<span>{item.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
