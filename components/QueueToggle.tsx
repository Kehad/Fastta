"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

export default function QueueToggle({ businessId, initialValue }: { businessId: string; initialValue: boolean }) {
  const [enabled, setEnabled] = useState(initialValue);
  const [saving, setSaving] = useState(false);
  const supabase = createClient();

  const toggle = async () => {
    if (saving) return;
    setSaving(true);
    const newValue = !enabled;
    setEnabled(newValue);

    const { error } = await supabase
      .from("businesses")
      .update({ enable_queue: newValue })
      .eq("id", businessId);

    if (error) {
      console.error(error);
      alert("Failed to update setting");
      setEnabled(!newValue); // Revert on failure
    }
    setSaving(false);
  };

  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderBottom: "1px solid var(--color-border)" }}>
      <div>
        <div style={{ fontSize: 13, fontWeight: 600, color: "var(--color-text-primary)" }}>Enable Queue Numbers</div>
        <div style={{ fontSize: 12, color: "var(--color-text-secondary)", marginTop: 2 }}>Show customers their ticket number and queue position.</div>
      </div>
      <button
        onClick={toggle}
        disabled={saving}
        style={{
          width: 44,
          height: 24,
          borderRadius: 12,
          background: enabled ? "var(--color-brand)" : "var(--color-border)",
          border: "none",
          position: "relative",
          cursor: saving ? "wait" : "pointer",
          transition: "background 0.2s",
        }}
      >
        <div
          style={{
            width: 20,
            height: 20,
            background: "white",
            borderRadius: "50%",
            position: "absolute",
            top: 2,
            left: enabled ? 22 : 2,
            transition: "left 0.2s",
            boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
          }}
        />
      </button>
    </div>
  );
}
