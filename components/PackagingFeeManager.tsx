"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

export default function PackagingFeeManager({ bizId, initialFee }: { bizId: string, initialFee: number }) {
  const [fee, setFee] = useState(initialFee);
  const [saving, setSaving] = useState(false);
  const supabase = createClient();

  const handleSave = async () => {
    setSaving(true);
    await supabase.from("businesses").update({ packaging_fee: fee }).eq("id", bizId);
    setSaving(false);
    alert("Saved!");
  };

  return (
    <div style={{ padding: "20px", background: "white", borderRadius: 16, border: "1px solid #EBEBF5", marginBottom: 24 }}>
      <h3 style={{ margin: "0 0 8px 0", fontSize: 16, color: "#1A1A2E" }}>Take Out Packaging Fee</h3>
      <p style={{ margin: "0 0 20px 0", fontSize: 13, color: "#6B6B8A" }}>
        Set a flat fee to be added to orders when customers select &quot;Take Out&quot;.
      </p>

      <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
        <span style={{ fontSize: 14, fontWeight: 600, color: "#1A1A2E" }}>₦</span>
        <input 
          type="number" 
          value={fee} 
          onChange={(e) => setFee(Number(e.target.value))}
          style={{ width: 100, padding: "8px 12px", borderRadius: 8, border: "1px solid #EBEBF5", outline: "none", fontSize: 14 }}
        />
        <button 
          onClick={handleSave} 
          disabled={saving}
          style={{ padding: "8px 16px", borderRadius: 8, border: "none", background: "var(--color-brand)", color: "white", fontWeight: 600, cursor: saving ? "wait" : "pointer" }}
        >
          {saving ? "Saving..." : "Save Fee"}
        </button>
      </div>
    </div>
  );
}
