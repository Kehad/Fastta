"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useMobileMenu } from "./MobileMenuContext";

const navItems = [
  {
    section: "Overview",
    items: [
      { href: "/dashboard",           label: "Dashboard",   icon: <DashIcon /> },
      { href: "/dashboard/analytics", label: "Analytics",   icon: <AnalyticsIcon /> },
    ],
  },
  {
    section: "Operations",
    items: [
      { href: "/dashboard/orders",    label: "Orders",      icon: <OrdersIcon /> },
      { href: "/dashboard/menu",      label: "Menu",        icon: <MenuIcon /> },
      { href: "/dashboard/staff",     label: "Staff",       icon: <StaffIcon /> },
    ],
  },
  {
    section: "Engage",
    items: [
      { href: "/dashboard/inbox",     label: "Inbox",       icon: <MsgIcon /> },
      { href: "/dashboard/marketing", label: "Marketing",   icon: <MarketingIcon /> },
    ],
  },
  {
    section: "Management",
    items: [
      { href: "/dashboard/qr", label: "QR Codes", icon: <QRIcon /> },
      { href: "/dashboard/store-setup", label: "Store Setup", icon: <SettingsIcon /> },
    ],
  },
];

function DashIcon() {
  return <svg width="16" height="16" fill="none" viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.8"/><rect x="14" y="3" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.8"/><rect x="3" y="14" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.8"/><rect x="14" y="14" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.8"/></svg>;
}
function OrdersIcon() {
  return <svg width="16" height="16" fill="none" viewBox="0 0 24 24"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/><path d="M3 6h18M16 10a4 4 0 0 1-8 0" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>;
}
function MsgIcon() {
  return <svg width="16" height="16" fill="none" viewBox="0 0 24 24"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>;
}
function MenuIcon() {
  return <svg width="16" height="16" fill="none" viewBox="0 0 24 24"><path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2M9 5a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2M9 5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/><path d="M9 12h6M9 16h4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/></svg>;
}
function DeliveryIcon() {
  return <svg width="16" height="16" fill="none" viewBox="0 0 24 24"><path d="M1 3h15v13H1zM16 8h4l3 3v5h-7V8z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/><circle cx="5.5" cy="18.5" r="2.5" stroke="currentColor" strokeWidth="1.8"/><circle cx="18.5" cy="18.5" r="2.5" stroke="currentColor" strokeWidth="1.8"/></svg>;
}
function StaffIcon() {
  return <svg width="16" height="16" fill="none" viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/><circle cx="9" cy="7" r="4" stroke="currentColor" strokeWidth="1.8"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>;
}
function QRIcon() {
  return <svg width="16" height="16" fill="none" viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="1.8"/><rect x="14" y="3" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="1.8"/><rect x="3" y="14" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="1.8"/><path d="M14 14h2v2h-2zM18 14h3M14 18h2M18 18h3M18 21v-3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/></svg>;
}
function MarketingIcon() {
  return <svg width="16" height="16" fill="none" viewBox="0 0 24 24"><path d="M21.5 12H16c0-2.5-2-5-5-5H3v10h8c3 0 5-2.5 5-5z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/><path d="M3 17v4h4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/><path d="M21.5 9v6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>;
}
function SettingsIcon() {
  return <svg width="16" height="16" fill="none" viewBox="0 0 24 24"><circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.8"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" stroke="currentColor" strokeWidth="1.8"/></svg>;
}
function AnalyticsIcon() {
  return <svg width="16" height="16" fill="none" viewBox="0 0 24 24"><path d="M18 20V10M12 20V4M6 20v-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>;
}

interface SidebarProps {
  business: { name: string; type: string } | null;
}

export default function Sidebar({ business }: SidebarProps) {
  const pathname = usePathname();
  const { isMobileMenuOpen, setMobileMenuOpen } = useMobileMenu();

  const isActive = (href: string) =>
    href === "/dashboard" ? pathname === "/dashboard" : pathname.startsWith(href);

  return (
    <>
      {/* Mobile Backdrop */}
      {isMobileMenuOpen && (
        <div 
          onClick={() => setMobileMenuOpen(false)}
          className="mobile-backdrop"
          style={{
            position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", zIndex: 40,
            transition: "opacity 0.2s ease"
          }}
        />
      )}
      
      <style dangerouslySetInnerHTML={{ __html: `
        .sidebar-container {
          width: 220px;
          min-width: 220px;
          background: var(--color-sidebar-bg);
          border-right: 1px solid var(--color-border);
          display: flex;
          flex-direction: column;
          padding: 20px 12px;
          transition: transform 0.3s ease;
          z-index: 50;
        }
        @media (max-width: 900px) {
          .sidebar-container {
            position: fixed;
            top: 0; left: 0; bottom: 0;
            transform: translateX(-100%);
          }
          .sidebar-container.open {
            transform: translateX(0);
          }
        }
      `}} />
      
      <aside className={`sidebar-container ${isMobileMenuOpen ? "open" : ""}`}>
      {/* Logo */}
      <div style={{ display: "flex", alignItems: "center", gap: 9, padding: "0 8px", marginBottom: 28 }}>
        <div style={{
          width: 34, height: 34, background: "var(--color-brand)", borderRadius: 9,
          display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          <svg width="16" height="16" fill="none" viewBox="0 0 24 24">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"
              stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
        <span style={{ fontSize: 16, fontWeight: 700, letterSpacing: "-0.3px" }}>Fastta</span>
      </div>

      {/* Nav sections */}
      <nav style={{ flex: 1, display: "flex", flexDirection: "column", gap: 20 }}>
        {navItems.map((section) => (
          <div key={section.section}>
            <div style={{
              fontSize: 10, fontWeight: 700, color: "var(--color-text-tertiary)",
              letterSpacing: "0.08em", padding: "0 10px", marginBottom: 4,
              textTransform: "uppercase",
            }}>{section.section}</div>
            {section.items.map((item) => {
              const active = isActive(item.href);
              return (
                <Link key={item.href} href={item.href} onClick={() => setMobileMenuOpen(false)} style={{
                  display: "flex", alignItems: "center", gap: 9,
                  padding: "8px 10px", borderRadius: 9, fontSize: 13,
                  fontWeight: active ? 600 : 400,
                  color: active ? "var(--color-brand)" : "var(--color-text-secondary)",
                  background: active ? "var(--color-brand-light)" : "transparent",
                  textDecoration: "none", transition: "all 0.12s",
                  marginBottom: 2,
                }}>
                  <span style={{ opacity: active ? 1 : 0.7 }}>{item.icon}</span>
                  {item.label}
                </Link>
              );
            })}
          </div>
        ))}
      </nav>

      {/* Business pill */}
      {business && (
        <div style={{
          borderTop: "1px solid var(--color-border)", paddingTop: 14, marginTop: 8,
          padding: "12px 10px 0",
        }}>
          <div style={{ fontSize: 12, fontWeight: 600, color: "var(--color-text-primary)" }}>
            {business.name}
          </div>
          <div style={{ fontSize: 11, color: "var(--color-text-tertiary)", marginTop: 2 }}>
            {business.type}
          </div>
        </div>
      )}
    </aside>
    </>
  );
}
