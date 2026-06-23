"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import Link from "next/link";

interface Waiter {
  id: string;
  name: string;
  created_at: string;
  _stats: {
    accepted_today: number;
    total_accepted: number;
  };
}

interface Props {
  businessId: string;
  initialCode: string | null;
  waiters: Waiter[];
}

export default function TeamClient({ businessId, initialCode, waiters }: Props) {
  const [code, setCode] = useState(initialCode);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const supabase = createClient();

  const handleGenerateCode = async () => {
    setLoading(true);
    setErrorMsg("");
    // Generate a new 6-character random code for better UX instead of a full UUID if possible, 
    // but the migration uses gen_random_uuid(). We can just update it with a simpler string or a new UUID.
    const newCode = Math.random().toString(36).substring(2, 8).toUpperCase();
    const { error } = await supabase.from("businesses").update({ waiter_invite_code: newCode }).eq("id", businessId);
    if (!error) {
      setCode(newCode);
    } else {
      setErrorMsg(error.message);
    }
    setLoading(false);
  };

  const copyToClipboard = () => {
    if (code) {
      navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div style={{ padding: 32, maxWidth: 640, height: "calc(100vh - 64px)", overflowY: "auto", paddingBottom: 64 }}>
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 24 }}>
        <Link href="/dashboard/settings" style={{ color: "var(--color-text-secondary)", textDecoration: "none", display: "flex", alignItems: "center" }}>
          <svg width="20" height="20" fill="none" viewBox="0 0 24 24"><path d="M15 19l-7-7 7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </Link>
        <h1 style={{ fontSize: 20, fontWeight: 700, margin: 0, color: "var(--color-text-primary)" }}>Team Management</h1>
      </div>

      {/* Waiter Invite Code */}
      <div style={{ marginBottom: 32 }}>
        <h2 style={{ fontSize: 16, fontWeight: 700, marginBottom: 16, color: "var(--color-text-primary)", borderBottom: "1px solid var(--color-border)", paddingBottom: 8 }}>Waiter Invite Code</h2>
        <div style={{ background: "white", border: "1px solid var(--color-border)", borderRadius: 16, padding: 24 }}>
          <p style={{ fontSize: 13, color: "var(--color-text-secondary)", marginBottom: 16 }}>
            Share this code with your staff so they can register for the Waiter Portal and receive orders.
          </p>
          <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
            <div style={{ flex: 1, padding: "12px 16px", background: "#F5F5F7", borderRadius: 8, fontSize: 16, fontWeight: 600, color: "#111", letterSpacing: "1px", border: "1px solid #EAEAEA" }}>
              {code || "No code generated yet"}
            </div>
            {code && (
              <button 
                onClick={copyToClipboard}
                style={{ padding: "12px 20px", background: "var(--color-brand)", color: "white", borderRadius: 8, border: "none", fontWeight: 600, cursor: "pointer", transition: "opacity 0.2s" }}
              >
                {copied ? "Copied!" : "Copy Code"}
              </button>
            )}
          </div>
          <button 
            onClick={handleGenerateCode}
            disabled={loading}
            style={{ marginTop: 16, padding: "10px 16px", background: "transparent", color: "var(--color-brand)", borderRadius: 8, border: "1px solid var(--color-brand)", fontWeight: 600, cursor: "pointer" }}
          >
            {loading ? "Generating..." : "Generate New Code"}
          </button>
          {errorMsg && (
            <div style={{ marginTop: 12, padding: "8px 12px", background: "#FFF0F0", border: "1px solid #FFC0C0", borderRadius: 8, fontSize: 13, color: "#CC2222" }}>
              {errorMsg}
            </div>
          )}
        </div>
      </div>

      {/* Staff List */}
      <div>
        <h2 style={{ fontSize: 16, fontWeight: 700, marginBottom: 16, color: "var(--color-text-primary)", borderBottom: "1px solid var(--color-border)", paddingBottom: 8 }}>Staff List</h2>
        <div style={{ background: "white", border: "1px solid var(--color-border)", borderRadius: 16, overflow: "hidden" }}>
          {waiters.length === 0 ? (
            <div style={{ padding: 32, textAlign: "center", color: "var(--color-text-tertiary)", fontSize: 14 }}>
              No waiters have registered yet.
            </div>
          ) : (
            <div>
              {waiters.map((waiter, index) => (
                <div key={waiter.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px 20px", borderBottom: index < waiters.length - 1 ? "1px solid var(--color-border)" : "none" }}>
                  <div>
                    <div style={{ fontSize: 15, fontWeight: 600, color: "var(--color-text-primary)" }}>{waiter.name}</div>
                    <div style={{ fontSize: 12, color: "var(--color-text-tertiary)", marginTop: 4 }}>
                      Joined {new Date(waiter.created_at).toLocaleDateString()}
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: 24, textAlign: "center" }}>
                    <div>
                      <div style={{ fontSize: 18, fontWeight: 700, color: "var(--color-brand)" }}>{waiter._stats.accepted_today}</div>
                      <div style={{ fontSize: 11, color: "var(--color-text-secondary)" }}>Today</div>
                    </div>
                    <div>
                      <div style={{ fontSize: 18, fontWeight: 700, color: "#111" }}>{waiter._stats.total_accepted}</div>
                      <div style={{ fontSize: 11, color: "var(--color-text-secondary)" }}>Total</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
