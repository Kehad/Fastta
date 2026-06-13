"use client";

import { useState } from "react";
import { useAllOrders } from "@/hooks/useAllOrders";
import { createClient } from "@/lib/supabase/client";

export default function WidgetClient({ businessId, businessName }: { businessId: string; businessName: string }) {
  const { orders } = useAllOrders(businessId);
  const [tab, setTab] = useState<"queue" | "processing" | "completed">("queue");
  const supabase = createClient();

  const handleUpdateStatus = async (orderId: string, newStatus: string) => {
    await supabase.from("orders").update({ order_status: newStatus }).eq("id", orderId);
  };

  const isToday = (dateStr: string) => {
    const d = new Date(dateStr);
    const today = new Date();
    return d.toDateString() === today.toDateString();
  };

  const filteredOrders = orders.filter((o) => {
    if (tab === "queue") {
      // Show created or any order waiting to be processed, but exclude completed
      return o.order_status === "created" && o.payment_status === "confirmed";
    }
    if (tab === "processing") {
      // Show processing or ready
      return o.order_status === "processing" || o.order_status === "ready";
    }
    if (tab === "completed") {
      return o.order_status === "completed" && isToday(o.created_at);
    }
    return false;
  }).sort((a, b) => new Date(a.created_at).getTime() - new Date(b.created_at).getTime()); // oldest first for queue/processing

  const brand = "#fb8500";

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100vh", background: "#F7F6FF", fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" }}>
      {/* Header */}
      <div style={{ background: "white", padding: "16px 24px", borderBottom: "1px solid #EBEBF5", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h1 style={{ margin: 0, fontSize: 20, fontWeight: 800, color: "#1A1A2E" }}>{businessName} KDS</h1>
        <div style={{ fontSize: 13, color: "#6B6B8A", fontWeight: 600 }}>
          {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </div>
      </div>

      {/* Order List */}
      <div style={{ flex: 1, overflowY: "auto", padding: 16 }}>
        {filteredOrders.length === 0 ? (
          <div style={{ textAlign: "center", color: "#A0A0BC", marginTop: 40, fontSize: 15, fontWeight: 600 }}>
            No orders here.
          </div>
        ) : (
          <div style={{ display: "grid", gap: 16, gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))" }}>
            {filteredOrders.map(order => (
              <div key={order.id} style={{ background: "white", borderRadius: 16, border: "1px solid #EBEBF5", overflow: "hidden", display: "flex", flexDirection: "column" }}>
                <div style={{ padding: "16px 16px 12px", borderBottom: "1px dashed #EBEBF5", display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <div>
                    <div style={{ fontSize: 12, color: "#6B6B8A", fontWeight: 700, marginBottom: 4 }}>TICKET #{order.queue_number}</div>
                    <div style={{ fontSize: 16, fontWeight: 800, color: "#1A1A2E" }}>{order.conversations?.table_number || "Takeaway"}</div>
                  </div>
                  <div style={{ fontSize: 12, color: "#6B6B8A", fontWeight: 600, background: "#F7F6FF", padding: "4px 8px", borderRadius: 8 }}>
                    {new Date(order.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </div>
                </div>
                
                <div style={{ padding: 16, flex: 1 }}>
                  <div style={{ fontSize: 14, color: "#1A1A2E", fontWeight: 600, lineHeight: 1.5, whiteSpace: "pre-wrap" }}>
                    {order.description}
                  </div>
                </div>

                <div style={{ padding: 12, background: "#F7F6FF", borderTop: "1px solid #EBEBF5" }}>
                  {tab === "queue" && (
                    <button 
                      onClick={() => handleUpdateStatus(order.id, "processing")}
                      style={{ width: "100%", padding: "12px", borderRadius: 10, border: "none", background: brand, color: "white", fontSize: 14, fontWeight: 700, cursor: "pointer" }}
                    >
                      Start Processing
                    </button>
                  )}
                  {tab === "processing" && order.order_status === "processing" && (
                    <button 
                      onClick={() => handleUpdateStatus(order.id, "ready")}
                      style={{ width: "100%", padding: "12px", borderRadius: 10, border: "none", background: "#0EA66B", color: "white", fontSize: 14, fontWeight: 700, cursor: "pointer" }}
                    >
                      Mark as Ready
                    </button>
                  )}
                  {tab === "processing" && order.order_status === "ready" && (
                    <button 
                      onClick={() => handleUpdateStatus(order.id, "completed")}
                      style={{ width: "100%", padding: "12px", borderRadius: 10, border: "none", background: "#1A1A2E", color: "white", fontSize: 14, fontWeight: 700, cursor: "pointer" }}
                    >
                      Complete Order
                    </button>
                  )}
                  {tab === "completed" && (
                    <div style={{ textAlign: "center", fontSize: 13, color: "#0EA66B", fontWeight: 700 }}>
                      ✓ Completed
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Bottom Navbar */}
      <div style={{ background: "white", borderTop: "1px solid #EBEBF5", display: "flex", paddingBottom: "env(safe-area-inset-bottom)" }}>
        <button 
          onClick={() => setTab("queue")}
          style={{ flex: 1, padding: "16px 0", background: "none", border: "none", display: "flex", flexDirection: "column", alignItems: "center", gap: 6, cursor: "pointer", color: tab === "queue" ? brand : "#A0A0BC" }}
        >
          <div style={{ fontSize: 24, filter: tab === "queue" ? "none" : "grayscale(100%) opacity(50%)" }}>📋</div>
          <span style={{ fontSize: 11, fontWeight: 700 }}>Queue</span>
        </button>
        <button 
          onClick={() => setTab("processing")}
          style={{ flex: 1, padding: "16px 0", background: "none", border: "none", display: "flex", flexDirection: "column", alignItems: "center", gap: 6, cursor: "pointer", color: tab === "processing" ? brand : "#A0A0BC" }}
        >
          <div style={{ fontSize: 24, filter: tab === "processing" ? "none" : "grayscale(100%) opacity(50%)" }}>🍳</div>
          <span style={{ fontSize: 11, fontWeight: 700 }}>Processing</span>
        </button>
        <button 
          onClick={() => setTab("completed")}
          style={{ flex: 1, padding: "16px 0", background: "none", border: "none", display: "flex", flexDirection: "column", alignItems: "center", gap: 6, cursor: "pointer", color: tab === "completed" ? brand : "#A0A0BC" }}
        >
          <div style={{ fontSize: 24, filter: tab === "completed" ? "none" : "grayscale(100%) opacity(50%)" }}>✅</div>
          <span style={{ fontSize: 11, fontWeight: 700 }}>Completed</span>
        </button>
      </div>
    </div>
  );
}
