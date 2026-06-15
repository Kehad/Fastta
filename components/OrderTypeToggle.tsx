"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

export default function OrderTypeToggle({ 
  bizId, 
  initialEatIn,
  initialTakeOut 
}: { 
  bizId: string; 
  initialEatIn: boolean;
  initialTakeOut: boolean;
}) {
  const [eatIn, setEatIn] = useState(initialEatIn);
  const [takeOut, setTakeOut] = useState(initialTakeOut);
  const [saving, setSaving] = useState(false);
  const supabase = createClient();

  const handleToggle = async (type: "eat_in" | "take_out") => {
    setSaving(true);
    const newEatIn = type === "eat_in" ? !eatIn : eatIn;
    const newTakeOut = type === "take_out" ? !takeOut : takeOut;
    
    // Prevent turning both off
    if (!newEatIn && !newTakeOut) {
      alert("You must allow at least one order type (Eat In or Take Out).");
      setSaving(false);
      return;
    }

    if (type === "eat_in") setEatIn(newEatIn);
    if (type === "take_out") setTakeOut(newTakeOut);

    await supabase
      .from("businesses")
      .update({ allow_eat_in: newEatIn, allow_take_out: newTakeOut })
      .eq("id", bizId);
      
    setSaving(false);
  };

  return (
    <div style={{ padding: "20px", background: "white", borderRadius: 16, border: "1px solid #EBEBF5", marginBottom: 24 }}>
      <h3 style={{ margin: "0 0 8px 0", fontSize: 16, color: "#1A1A2E" }}>Order Types</h3>
      <p style={{ margin: "0 0 20px 0", fontSize: 13, color: "#6B6B8A" }}>
        Choose whether customers can eat in, take out, or both.
      </p>

      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div>
            <div style={{ fontSize: 14, fontWeight: 600, color: "#1A1A2E" }}>Allow Eat In</div>
            <div style={{ fontSize: 12, color: "#6B6B8A", marginTop: 4 }}>Customers can dine at the restaurant</div>
          </div>
          <button 
            onClick={() => handleToggle("eat_in")}
            disabled={saving}
            style={{
              width: 50, height: 28, borderRadius: 14, border: "none", cursor: saving ? "wait" : "pointer",
              background: eatIn ? "#fb8500" : "#EBEBF5", position: "relative", transition: "0.2s"
            }}
          >
            <div style={{
              width: 24, height: 24, borderRadius: "50%", background: "white", position: "absolute", top: 2,
              left: eatIn ? 24 : 2, transition: "0.2s", boxShadow: "0 2px 4px rgba(0,0,0,0.1)"
            }} />
          </button>
        </div>

        <div style={{ height: 1, background: "#EBEBF5" }} />

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div>
            <div style={{ fontSize: 14, fontWeight: 600, color: "#1A1A2E" }}>Allow Take Out</div>
            <div style={{ fontSize: 12, color: "#6B6B8A", marginTop: 4 }}>Customers can order for pickup</div>
          </div>
          <button 
            onClick={() => handleToggle("take_out")}
            disabled={saving}
            style={{
              width: 50, height: 28, borderRadius: 14, border: "none", cursor: saving ? "wait" : "pointer",
              background: takeOut ? "#fb8500" : "#EBEBF5", position: "relative", transition: "0.2s"
            }}
          >
            <div style={{
              width: 24, height: 24, borderRadius: "50%", background: "white", position: "absolute", top: 2,
              left: takeOut ? 24 : 2, transition: "0.2s", boxShadow: "0 2px 4px rgba(0,0,0,0.1)"
            }} />
          </button>
        </div>
      </div>
    </div>
  );
}
