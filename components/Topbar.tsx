"use client";

import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import type { User } from "@supabase/supabase-js";
import { useMobileMenu } from "./MobileMenuContext";

interface TopbarProps {
  user: User;
}

export default function Topbar({ user }: TopbarProps) {
  const router = useRouter();
  const supabase = createClient();
  const { setMobileMenuOpen } = useMobileMenu();

  const initials = (email: string) =>
    email.slice(0, 2).toUpperCase();

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    router.push("/login");
  };

  return (
    <header
      style={{
        height: 64,
        borderBottom: "1px solid var(--color-border)",
        display: "flex",
        alignItems: "center",
        padding: "0 24px",
        gap: 12,
        background: "var(--color-shell-bg)",
      }}
    >
      {/* Hamburger menu (mobile only) */}
      <style dangerouslySetInnerHTML={{ __html: `
        .hamburger-btn { display: none !important; }
        @media (max-width: 900px) {
          .hamburger-btn { display: flex !important; margin-right: auto; }
        }
      `}} />
      <button
        onClick={() => setMobileMenuOpen(true)}
        className="hamburger-btn"
        style={{
          width: 36, height: 36, borderRadius: 10, background: "transparent",
          border: "none", cursor: "pointer", alignItems: "center", justifyContent: "center",
          color: "var(--color-text-primary)",
        }}
        aria-label="Open menu"
      >
        <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
          <path d="M4 6h16M4 12h16M4 18h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        </svg>
      </button>

      <div style={{ flex: 1 }} />

      {/* Notification bell */}
      <button
        style={{
          width: 36,
          height: 36,
          borderRadius: 10,
          background: "transparent",
          border: "none",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "var(--color-brand)",
        }}
        aria-label="Notifications"
      >
        <svg width="20" height="20" fill="none" viewBox="0 0 24 24">
          <path d="M15 17H9a6 6 0 0 1 6-6V9a3 3 0 0 0-6 0v2a6 6 0 0 1 6 6zm0 0a3 3 0 0 1-6 0" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
          <path d="M18 17a6 6 0 0 0-12 0M12 3v2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
        </svg>
      </button>

      {/* User pill */}
      <button
        onClick={handleSignOut}
        style={{
          display: "flex",
          alignItems: "center",
          gap: 10,
          padding: "6px 12px 6px 6px",
          borderRadius: 24,
          border: "1px solid var(--color-border)",
          background: "transparent",
          cursor: "pointer",
        }}
        title="Sign out"
      >
        <div
          style={{
            width: 32,
            height: 32,
            borderRadius: "50%",
            background: "var(--color-brand)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 12,
            fontWeight: 600,
            color: "white",
          }}
        >
          {initials(user.email ?? "U")}
        </div>
        <div style={{ textAlign: "left" }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: "var(--color-text-primary)" }}>
            {user.email?.split("@")[0]}
          </div>
          <div style={{ fontSize: 11, color: "var(--color-text-tertiary)" }}>Manager</div>
        </div>
      </button>
    </header>
  );
}
