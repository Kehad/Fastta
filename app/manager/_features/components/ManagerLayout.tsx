"use client";

import React, { useState } from "react";
import { useManagerRouter, ManagerRouter } from "@manager/hooks/useManagerRouter";
import {
  LayoutDashboard,
  ClipboardList,
  UtensilsCrossed,
  QrCode,
  Search,
  Bell,
  Settings,
  Headphones,
  Gem,
  ChartNoAxesCombined,
  Users,
  ChevronDown,
} from "lucide-react";
import CustomerSupportModal from "./modals/CustomerSupport";

export interface ManagerLayoutProps {
  children: React.ReactNode;
}

export const ManagerSearch = React.createContext("");

interface NavItem {
  label: string;
  path: string;
  icon: React.ReactNode;
  onClick: () => void;
}

export function ManagerLayout({ children }: ManagerLayoutProps): React.ReactElement {
  const router: ManagerRouter = useManagerRouter();
  const [search,setSearch] = React.useState("");
  React.useEffect(()=>setSearch(""),[router.pathname]);
  const searchable = [router.routes.MENU,router.routes.ORDERS,router.routes.DASHBOARD].some(path=>path===router.pathname);
  const [supportModal, setSupportModal] = useState(false);

  const handleSupportModal = (): void => {
    setSupportModal((prev: any) => !prev);
  }

  const headerMeta: Record<string, { title: string; subtitle: string }> = {
    [router.routes.ORDERS]: {
      title: "Orders",
      subtitle: "Track and manage incoming customer orders",
    },
    [router.routes.MENU]: {
      title: "Menu Management",
      subtitle: "Create, update, and organize your restaurant menu",
    },
    [router.routes.TABLES]: {
      title: "Tables",
      subtitle: "Manage restaurant seating and table availability",
    },
    [router.routes.QR_CODE]: {
      title: "QR code management",
      subtitle: "Generate restaurant QR code and table-specific QR codes for instant ordering",
    },
    [router.routes.STAFF]: {
      title: "Staff Management",
      subtitle: "Manage team members, roles, and access permissions",
    },
    [router.routes.SALES]: {
      title: "Sales & Revenue",
      subtitle: "Monitor revenue performance and transaction analytics",
    },
    [router.routes.SETTINGS]: {
      title: "Settings",
      subtitle: "Configure your store profile and ordering preferences",
    },
    [router.routes.PROFILE]: {
      title: "Profile",
      subtitle: "Manage your personal account details",
    },
  };

  const currentHeader = headerMeta[router.pathname] ?? {
    title: "Overview",
    subtitle: "Monitor your store activity and daily performance",
  };

  const navItems: NavItem[] = [
    {
      label: "Overview",
      path: router.routes.DASHBOARD,
      icon: <LayoutDashboard className="h-4 w-4" />,
      onClick: () => void router.goToDashboard(),
    },
    {
      label: "Orders",
      path: router.routes.ORDERS,
      icon: <ClipboardList className="h-4 w-4" />,
      onClick: () => void router.goToOrders(),
    },
    {
      label: "Menu",
      path: router.routes.MENU,
      icon: <UtensilsCrossed className="h-4 w-4" />,
      onClick: () => void router.goToMenu(),
    },
    {
      label: "QR Code",
      path: router.routes.QR_CODE,
      icon: <QrCode className="h-4 w-4" />,
      onClick: () => void router.goToQrCode(),
    },
    {
      label: "Sales & Revenue",
      path: router.routes.SALES,
      icon: <ChartNoAxesCombined className="h-4 w-4" />,
      onClick: () => void router.goToSales(),
    },
    {
      label: "Staff",
      path: router.routes.STAFF,
      icon: <Users className="h-4 w-4" />,
      onClick: () => void router.goToStaff(),
    },
    {
      label: "Settings",
      path: router.routes.SETTINGS,
      icon: <Settings className="h-4 w-4" />,
      onClick: () => void router.goToSettings(),
    },
  ];

  const mobileNavItems = navItems.slice(0, 3);

  return (
    <div className="flex min-h-screen bg-[#FFFFFF] pt-5 ">
      {/* Sidebar */}
      <aside className="hidden w-[250px] shrink-0 flex-col bg-white px-4 py-5 md:flex">
        {/* Brand Logo */}
        <div className="flex items-center gap-2 px-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-md bg-[#0B84F3] text-white">
            <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current">
              <path d="M16 4h3v2h-2v12h-2V6a2 2 0 0 1 1-2zm-5 3h3v2h-2v9h-2V9a2 2 0 0 1 1-2zm-5 3h3v2H7v6H5v-6a2 2 0 0 1 1-2z" />
            </svg>
          </div>
          <span className="text-[20px] font-black tracking-tight text-[#1D2939]">
            fastta
          </span>
        </div>

        {/* Navigation Container */}
        <div className="mt-14 flex flex-1 flex-col justify-between rounded-2xl bg-[#EFF5FB] p-3">
          <nav className="space-y-1.5">
            {navItems.map((item) => {
              const isActive = router.pathname === item.path;
              return (
                <button
                  key={item.path}
                  type="button"
                  onClick={item.onClick}
                  className={`flex h-9 w-full items-center gap-3 rounded-lg px-3 text-[14px] font-semibold transition-colors ${
                    isActive
                      ? "bg-[#0B84F3] text-white shadow-xs"
                      : "text-[#344054] hover:bg-white/60"
                  }`}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Bottom Support & Upgrade Card */}
          <div className="mt-8 space-y-3">
            <button
              type="button"
              onClick={() => handleSupportModal()}
              className="flex w-full items-center gap-2.5 px-2 text-[14px] font-semibold text-[#344054] hover:text-[#0B84F3]"
            >
              <Headphones className="h-4 w-4 text-[#475467]" />
              <span>Customer Support</span>
            </button>

            <div className="rounded-xl bg-[#005BB5] p-3.5 text-white">
              <div className="flex items-center gap-1.5">
                <Gem className="h-4 w-4 text-white" />
                <span className="text-[14px] font-bold">Pro Plan</span>
              </div>
              <p className="mt-1.5 text-[12px] leading-relaxed text-white/80">
                Your free trial ends in 14 days
              </p>
              <button
                type="button"
                className="mt-3 h-7 w-full rounded-md bg-[#0B84F3] text-[12px] font-bold text-white transition hover:bg-[#1992ff]"
              >
                Upgrade Plan
              </button>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col pb-16 md:pb-0">
        {/* Top Header */}
        <header className="flex flex-wrap items-center justify-between gap-4 bg-white px-5 pt-5 pb-3 md:px-7">
          <div>
            <h1 className="text-[24px] font-bold text-[#101828]">
              {currentHeader.title}
            </h1>
            <p className="mt-0.5 text-[14px] text-[#98A2B3]">
              {currentHeader.subtitle}
            </p>
          </div>

          <div className="flex items-center gap-4">
            {searchable && <label className="flex h-9 w-44 lg:w-[260px] items-center gap-2 rounded-lg border border-[#EAECF0] bg-white px-3 lg:flex">
              <Search className="h-3.5 w-3.5 text-[#98A2B3]" />
              <input
                type="search"
                value={search}
                onChange={e=>setSearch(e.target.value)}
                placeholder={router.pathname===router.routes.MENU?"Search menu":"Search orders"}
                className="min-w-0 flex-1 text-[14px] text-[#344054] placeholder:text-[#98A2B3] outline-none"
              />
            </label>}

            <button
              type="button"
              aria-label="View orders"
              onClick={() => void router.goToOrders()}
              className="relative flex h-9 w-9 items-center justify-center rounded-lg text-[#344054] hover:bg-[#F9FAFB]"
            >
              <Bell className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => void router.goToProfile()}
              className="flex items-center gap-2.5 text-right"
            >
              <div className="hidden sm:block">
                <p className="text-[16px] font-bold text-[#1D2939]">
                  Kehinde Keahnney
                </p>
                <p className="text-[13px] text-[#98A2B3]">Manager</p>
              </div>
              <div className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-full bg-[#1D2939] text-[11px] font-bold text-white">
                KK
              </div>
              <ChevronDown className="h-3.5 w-3.5 text-[#667085]" />
            </button>
          </div>
        </header>

        <main className="w-full flex-1 px-5 py-3 md:px-7"><ManagerSearch.Provider value={search.trim().toLowerCase()}>{children}</ManagerSearch.Provider></main>
      </div>

      <CustomerSupportModal isOpen={supportModal} onClose={handleSupportModal} onSubmit={() => console.log("Customer Support Modal submitted")} />

      {/* Mobile Bottom Nav */}
      <nav className="fixed inset-x-0 bottom-0 z-30 grid h-16 grid-cols-3 border-t border-[#EAECF0] bg-white md:hidden">
        {mobileNavItems.map((item) => {
          const isActive = router.pathname === item.path;
          return (
            <button
              key={item.path}
              type="button"
              onClick={item.onClick}
              className={`flex flex-col items-center justify-center gap-1 text-[10px] font-bold ${
                isActive ? "text-[#0B84F3]" : "text-[#98A2B3]"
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