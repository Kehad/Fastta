"use client";

import React, { useEffect, useState } from "react";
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
  Menu,
  X,
} from "lucide-react";
import CustomerSupportModal from "./modals/CustomerSupport";
import logo from "@/public/full-icon.png";
import Image from "next/image";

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
  const [search, setSearch] = useState("");
  const [supportModal, setSupportModal] = useState(false);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  useEffect(() => {
    setSearch("");
    setMobileDrawerOpen(false);
  }, [router.pathname]);

  const searchable = [
    router.routes.MENU,
    router.routes.ORDERS,
    router.routes.DASHBOARD,
  ].some((path) => path === router.pathname);

  const handleSupportModal = (): void => {
    setSupportModal((prev: boolean) => !prev);
  };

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

  const navigate = (action: () => void | Promise<void>) => {
    setMobileDrawerOpen(false);
    void action();
  };

  const navItems: NavItem[] = [
    {
      label: "Overview",
      path: router.routes.DASHBOARD,
      icon: <LayoutDashboard className="h-4 w-4 shrink-0" />,
      onClick: () => navigate(router.goToDashboard),
    },
    {
      label: "Orders",
      path: router.routes.ORDERS,
      icon: <ClipboardList className="h-4 w-4 shrink-0" />,
      onClick: () => navigate(router.goToOrders),
    },
    {
      label: "Menu",
      path: router.routes.MENU,
      icon: <UtensilsCrossed className="h-4 w-4 shrink-0" />,
      onClick: () => navigate(router.goToMenu),
    },
    {
      label: "QR Code",
      path: router.routes.QR_CODE,
      icon: <QrCode className="h-4 w-4 shrink-0" />,
      onClick: () => navigate(router.goToQrCode),
    },
    {
      label: "Sales & Revenue",
      path: router.routes.SALES,
      icon: <ChartNoAxesCombined className="h-4 w-4 shrink-0" />,
      onClick: () => navigate(router.goToSales),
    },
    {
      label: "Staff",
      path: router.routes.STAFF,
      icon: <Users className="h-4 w-4 shrink-0" />,
      onClick: () => navigate(router.goToStaff),
    },
    {
      label: "Settings",
      path: router.routes.SETTINGS,
      icon: <Settings className="h-4 w-4 shrink-0" />,
      onClick: () => navigate(router.goToSettings),
    },
  ];

  const mobileNavItems = navItems.slice(0, 3);

  const renderSidebarContent = () => (
    <>
      <div className="flex items-center justify-between px-2">
        <Image
          src={logo}
          alt="Fastta Logo"
          width={100}
          height={100}
          className="h-auto w-[100px]"
        />
        <button
          type="button"
          aria-label="Close navigation menu"
          onClick={() => setMobileDrawerOpen(false)}
          className="flex h-8 w-8 items-center justify-center rounded-lg text-[#475467] hover:bg-[#F2F4F7] md:hidden"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="mt-8 flex min-h-0 flex-1 flex-col justify-between overflow-y-auto rounded-2xl bg-[#EFF5FB] p-3 md:mt-12">
        <nav className="space-y-1.5" aria-label="Primary">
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
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="mt-6 space-y-3">
          <button
            type="button"
            onClick={() => {
              setMobileDrawerOpen(false);
              handleSupportModal();
            }}
            className="flex w-full items-center gap-2.5 px-2 text-[14px] font-semibold text-[#344054] hover:text-[#0B84F3]"
          >
            <Headphones className="h-4 w-4 shrink-0 text-[#475467]" />
            <span>Customer Support</span>
          </button>

          <div className="rounded-xl bg-[#005BB5] p-3.5 text-white">
            <div className="flex items-center gap-1.5">
              <Gem className="h-4 w-4 shrink-0 text-white" />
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
    </>
  );

  return (
    <div className="flex min-h-screen overflow-x-clip bg-[#FFFFFF] md:pt-5">
      {/* Desktop Sidebar */}
      <aside className="hidden w-[250px] shrink-0 flex-col bg-white px-4 py-5 md:sticky md:top-0 md:flex md:h-screen">
        {renderSidebarContent()}
      </aside>

      {/* Mobile Drawer */}
      {mobileDrawerOpen && (
        <div className="fixed inset-0 z-50 flex md:hidden">
          <button
            type="button"
            aria-label="Close navigation backdrop"
            onClick={() => setMobileDrawerOpen(false)}
            className="fixed inset-0 bg-[#101828]/40"
          />
          <aside className="relative z-10 flex h-full w-[272px] max-w-[85vw] flex-col bg-white px-4 py-5 shadow-xl">
            {renderSidebarContent()}
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col pb-20 md:pb-0">
        {/* Top Header */}
        <header className="sticky top-0 z-20 flex flex-col gap-3 border-b border-[#F2F4F7] bg-white px-4 py-3.5 sm:px-6 md:static md:border-b-0 md:px-7 md:pt-5 md:pb-3">
          <div className="flex items-start justify-between gap-3">
            <div className="flex min-w-0 items-start gap-2.5">
              <button
                type="button"
                aria-label="Open navigation menu"
                onClick={() => setMobileDrawerOpen(true)}
                className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#EAECF0] text-[#344054] hover:bg-[#F9FAFB] md:hidden"
              >
                <Menu className="h-4 w-4" />
              </button>

              <div className="min-w-0">
                <h1 className="truncate text-[20px] font-bold text-[#101828] sm:text-[24px]">
                  {currentHeader.title}
                </h1>
                <p className="mt-0.5 line-clamp-2 text-[13px] text-[#98A2B3] sm:text-[14px]">
                  {currentHeader.subtitle}
                </p>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-2 sm:gap-4">
              {searchable && (
                <label className="hidden h-9 w-52 items-center gap-2 rounded-lg border border-[#EAECF0] bg-white px-3 lg:flex xl:w-[260px]">
                  <Search className="h-3.5 w-3.5 shrink-0 text-[#98A2B3]" />
                  <input
                    type="search"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder={
                      router.pathname === router.routes.MENU
                        ? "Search menu"
                        : "Search orders"
                    }
                    className="min-w-0 flex-1 bg-transparent text-[14px] text-[#344054] outline-none placeholder:text-[#98A2B3]"
                  />
                </label>
              )}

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
                className="flex items-center gap-2 text-left sm:text-right"
              >
                <div className="hidden sm:block">
                  <p className="text-[15px] font-bold leading-tight text-[#1D2939]">
                    Kehinde Keahnney
                  </p>
                  <p className="text-[12px] text-[#98A2B3]">Manager</p>
                </div>
                <div className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#1D2939] text-[11px] font-bold text-white">
                  KK
                </div>
                <ChevronDown className="hidden h-3.5 w-3.5 text-[#667085] sm:block" />
              </button>
            </div>
          </div>

          {/* Dedicated full-width search bar on mobile/tablet */}
          {searchable && (
            <label className="flex h-9 w-full items-center gap-2 rounded-lg border border-[#EAECF0] bg-white px-3 lg:hidden">
              <Search className="h-3.5 w-3.5 shrink-0 text-[#98A2B3]" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={
                  router.pathname === router.routes.MENU
                    ? "Search menu"
                    : "Search orders"
                }
                className="min-w-0 flex-1 bg-transparent text-[14px] text-[#344054] outline-none placeholder:text-[#98A2B3]"
              />
            </label>
          )}
        </header>

        <main className="min-w-0 flex-1 px-4 py-3 sm:px-6 md:px-7">
          <ManagerSearch.Provider value={search.trim().toLowerCase()}>
            {children}
          </ManagerSearch.Provider>
        </main>
      </div>

      <CustomerSupportModal
        isOpen={supportModal}
        onClose={handleSupportModal}
        onSubmit={() => console.log("Customer Support Modal submitted")}
      />

      {/* Mobile Bottom Nav */}
      <nav
        aria-label="Quick navigation"
        className="fixed inset-x-0 bottom-0 z-30 grid h-16 grid-cols-4 border-t border-[#EAECF0] bg-white md:hidden"
      >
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
              <span className="truncate px-1">{item.label}</span>
            </button>
          );
        })}
        <button
          type="button"
          onClick={() => setMobileDrawerOpen(true)}
          className="flex flex-col items-center justify-center gap-1 text-[10px] font-bold text-[#98A2B3]"
        >
          <Menu className="h-4 w-4" />
          <span>More</span>
        </button>
      </nav>
    </div>
  );
}