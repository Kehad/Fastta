"use client";

import { useState, useEffect } from "react";
import { createClient } from "@/lib/supabase/client";

export default function DeliveryAreaManager({ bizId }: { bizId: string }) {
  const [areas, setAreas] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [newAreaName, setNewAreaName] = useState("");
  const [newAreaFee, setNewAreaFee] = useState(0);
  const supabase = createClient();

  useEffect(() => {
    supabase.from("delivery_areas").select("*").eq("business_id", bizId).then(({ data }) => {
      setAreas(data || []);
      setLoading(false);
    });
  }, [bizId, supabase]);

  const handleAdd = async () => {
    if (!newAreaName.trim()) return;
    const { data } = await supabase.from("delivery_areas").insert({
      business_id: bizId,
      area_name: newAreaName.trim(),
      delivery_fee: newAreaFee
    }).select().single();
    
    if (data) setAreas([...areas, data]);
    setNewAreaName("");
    setNewAreaFee(0);
  };

  const handleDelete = async (id: string) => {
    await supabase.from("delivery_areas").delete().eq("id", id);
    setAreas(areas.filter(a => a.id !== id));
  };

  return (
    <div style={{ padding: "20px", background: "white", borderRadius: 16, border: "1px solid #EBEBF5", marginBottom: 24 }}>
      <h3 style={{ margin: "0 0 8px 0", fontSize: 16, color: "#1A1A2E" }}>Delivery Areas & Fees</h3>
      <p style={{ margin: "0 0 20px 0", fontSize: 13, color: "#6B6B8A" }}>
        Configure the locations you deliver to and their respective fees.
      </p>

      {loading ? (
        <div style={{ fontSize: 13, color: "#6B6B8A" }}>Loading...</div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {areas.map(area => (
            <div key={area.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px", background: "#F9F9FB", borderRadius: 8 }}>
              <div>
                <div style={{ fontSize: 14, fontWeight: 600, color: "#1A1A2E" }}>{area.area_name}</div>
                <div style={{ fontSize: 12, color: "#6B6B8A" }}>₦{area.delivery_fee.toLocaleString()}</div>
              </div>
              <button 
                onClick={() => handleDelete(area.id)}
                style={{ background: "none", border: "none", color: "#FF3B30", fontSize: 12, fontWeight: 600, cursor: "pointer" }}
              >
                Remove
              </button>
            </div>
          ))}

          <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
            <input 
              type="text" 
              placeholder="Area Name (e.g. Lekki Phase 1)" 
              value={newAreaName}
              onChange={(e) => setNewAreaName(e.target.value)}
              style={{ flex: 1, padding: "8px 12px", borderRadius: 8, border: "1px solid #EBEBF5", outline: "none", fontSize: 14 }}
            />
            <input 
              type="number" 
              placeholder="Fee (₦)" 
              value={newAreaFee}
              onChange={(e) => setNewAreaFee(Number(e.target.value))}
              style={{ width: 100, padding: "8px 12px", borderRadius: 8, border: "1px solid #EBEBF5", outline: "none", fontSize: 14 }}
            />
            <button 
              onClick={handleAdd}
              style={{ padding: "8px 16px", borderRadius: 8, border: "none", background: "var(--color-text-primary)", color: "white", fontWeight: 600, cursor: "pointer" }}
            >
              Add
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
