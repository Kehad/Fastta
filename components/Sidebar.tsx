"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { href: "/dashboard",          label: "Dashboard",      icon: "⊞" },
  { href: "/dashboard",          label: "Messages",       icon: "✉" },
  { href: "/dashboard/qr",       label: "QR Codes",       icon: "⬡" },
  { href: "/dashboard/settings", label: "Settings",       icon: "⚙" },
];

interface SidebarProps {
  business: { name: string; type: string } | null;
}

export default function Sidebar({ business }: SidebarProps) {
  const pathname = usePathname();

  return (
    <aside
      className="flex flex-col"
      style={{
        width: "220px",
        minWidth: "220px",
        background: "var(--color-sidebar-bg)",
        borderRight: "1px solid var(--color-border)",
        padding: "24px 16px",
      }}
    >
      {/* Logo */}
      <div className="flex items-center gap-2 mb-8 px-2">
        <div
          style={{
            width: 36,
            height: 36,
            background: "var(--color-brand)",
            borderRadius: 10,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <svg width="18" height="18" fill="none" viewBox="0 0 24 24">
            <path d="M4 4h16v12H4V4zm0 12l4 4h8l4-4" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
        <span style={{ fontSize: 16, fontWeight: 600, color: "var(--color-text-primary)" }}>
          Fastta
        </span>
      </div>

      {/* Nav */}
      <nav className="flex flex-col gap-1 flex-1">
        {navItems.map((item) => {
          const active = pathname === item.href;
          return (
            <Link
              key={item.label}
              href={item.href}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                padding: "9px 12px",
                borderRadius: 10,
                fontSize: 14,
                fontWeight: active ? 600 : 400,
                color: active ? "var(--color-brand)" : "var(--color-text-secondary)",
                background: active ? "var(--color-brand-light)" : "transparent",
                borderLeft: active ? "3px solid var(--color-brand)" : "3px solid transparent",
                textDecoration: "none",
                transition: "all 0.15s",
              }}
            >
              <span style={{ fontSize: 16 }}>{item.icon}</span>
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* Business info at bottom */}
      {business && (
        <div
          style={{
            borderTop: "1px solid var(--color-border)",
            paddingTop: 14,
            marginTop: 14,
          }}
        >
          <div style={{ fontSize: 12, fontWeight: 600, color: "var(--color-text-primary)" }}>
            {business.name}
          </div>
          <div style={{ fontSize: 11, color: "var(--color-text-tertiary)", marginTop: 2 }}>
            {business.type}
          </div>
        </div>
      )}
    </aside>
  );
}
