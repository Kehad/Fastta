"use client";

import { useState } from "react";
import { useAllOrders } from "@/hooks/useAllOrders";
import { createClient } from "@/lib/supabase/client";

interface Props {
  waiterId: string;
  waiterName: string;
  businessId: string;
  businessName: string;
}

export default function WaiterDashboardClient({ waiterId, waiterName, businessId, businessName }: Props) {
  const { orders } = useAllOrders(businessId);
  const [loadingOrderId, setLoadingOrderId] = useState<string | null>(null);
  const supabase = createClient();

  // Filter orders into "Available" (no waiter assigned) and "My Tasks" (assigned to this waiter)
  const availableOrders = orders.filter(o => o.waiter_id === null && o.order_status !== "completed");
  const myOrders = orders.filter(o => o.waiter_id === waiterId && o.order_status !== "completed");
  
  // We can also see recently completed, but maybe not necessary for the main view.
  const completedOrders = orders.filter(o => o.waiter_id === waiterId && o.order_status === "completed").slice(0, 5);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    window.location.href = "/waiter/login";
  };

  const acceptOrder = async (orderId: string) => {
    setLoadingOrderId(orderId);
    await supabase.from("orders").update({
      waiter_id: waiterId,
      accepted_at: new Date().toISOString(),
      order_status: "processing", // Optionally move it to processing when accepted
    }).eq("id", orderId);
    setLoadingOrderId(null);
  };

  const updateStatus = async (orderId: string, status: string) => {
    setLoadingOrderId(orderId);
    await supabase.from("orders").update({
      order_status: status,
    }).eq("id", orderId);
    setLoadingOrderId(null);
  };

  return (
    <div style={{ minHeight: "100vh", background: "#F5F5F7", fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" }}>
      {/* Header */}
      <div style={{ background: "white", padding: "16px 24px", borderBottom: "1px solid #EAEAEA", display: "flex", justifyContent: "space-between", alignItems: "center", position: "sticky", top: 0, zIndex: 10 }}>
        <div>
          <h1 style={{ fontSize: 20, fontWeight: 700, margin: 0, color: "#111" }}>{businessName}</h1>
          <div style={{ fontSize: 13, color: "#666", marginTop: 2 }}>Welcome, {waiterName}</div>
        </div>
        <button 
          onClick={handleLogout}
          style={{ background: "#FEE2E2", color: "#DC2626", border: "none", padding: "8px 16px", borderRadius: 8, fontSize: 13, fontWeight: 600, cursor: "pointer" }}
        >
          Sign Out
        </button>
      </div>

      <div style={{ padding: 24, maxWidth: 800, margin: "0 auto", display: "flex", flexDirection: "column", gap: 32 }}>
        
        {/* My Tasks Section */}
        <section>
          <h2 style={{ fontSize: 18, fontWeight: 700, color: "#111", marginBottom: 16 }}>My Tasks ({myOrders.length})</h2>
          {myOrders.length === 0 ? (
            <div style={{ background: "white", padding: 24, borderRadius: 12, textAlign: "center", color: "#888", fontSize: 14, border: "1px solid #EAEAEA" }}>
              You don&apos;t have any active orders right now.
            </div>
          ) : (
            <div style={{ display: "grid", gap: 16 }}>
              {myOrders.map(order => (
                <div key={order.id} style={{ background: "white", padding: 20, borderRadius: 12, border: "1px solid #EAEAEA", display: "flex", flexDirection: "column", gap: 12 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                    <div>
                      <div style={{ fontSize: 16, fontWeight: 700, color: "#111" }}>Order #{order.id.slice(0, 6).toUpperCase()}</div>
                      <div style={{ fontSize: 13, color: "#666", marginTop: 4 }}>{order.description}</div>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <div style={{ fontSize: 16, fontWeight: 700, color: "#111" }}>₦{order.total_amount.toLocaleString()}</div>
                      {order.conversations?.table_number && (
                        <div style={{ fontSize: 12, background: "#E0F2FE", color: "#0284C7", padding: "2px 8px", borderRadius: 12, display: "inline-block", marginTop: 4, fontWeight: 600 }}>
                          Table {order.conversations.table_number}
                        </div>
                      )}
                    </div>
                  </div>
                  
                  <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
                    {order.order_status === "processing" && (
                      <button 
                        onClick={() => updateStatus(order.id, "ready")}
                        disabled={loadingOrderId === order.id}
                        style={{ flex: 1, padding: "10px", borderRadius: 8, border: "none", background: "#7B61FF", color: "white", fontWeight: 600, cursor: "pointer", opacity: loadingOrderId === order.id ? 0.7 : 1 }}
                      >
                        Mark Ready
                      </button>
                    )}
                    {order.order_status === "ready" && (
                      <button 
                        onClick={() => updateStatus(order.id, "completed")}
                        disabled={loadingOrderId === order.id}
                        style={{ flex: 1, padding: "10px", borderRadius: 8, border: "none", background: "#10B981", color: "white", fontWeight: 600, cursor: "pointer", opacity: loadingOrderId === order.id ? 0.7 : 1 }}
                      >
                        Mark Completed
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Available Orders Section */}
        <section>
          <h2 style={{ fontSize: 18, fontWeight: 700, color: "#111", marginBottom: 16 }}>Available Orders ({availableOrders.length})</h2>
          {availableOrders.length === 0 ? (
            <div style={{ background: "white", padding: 24, borderRadius: 12, textAlign: "center", color: "#888", fontSize: 14, border: "1px solid #EAEAEA" }}>
              No new orders available to accept.
            </div>
          ) : (
            <div style={{ display: "grid", gap: 16 }}>
              {availableOrders.map(order => (
                <div key={order.id} style={{ background: "white", padding: 20, borderRadius: 12, border: "1px dashed #CCC", display: "flex", flexDirection: "column", gap: 12 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                    <div>
                      <div style={{ fontSize: 16, fontWeight: 700, color: "#111" }}>Order #{order.id.slice(0, 6).toUpperCase()}</div>
                      <div style={{ fontSize: 13, color: "#666", marginTop: 4 }}>{order.description}</div>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <div style={{ fontSize: 16, fontWeight: 700, color: "#111" }}>₦{order.total_amount.toLocaleString()}</div>
                      {order.conversations?.table_number ? (
                        <div style={{ fontSize: 12, background: "#E0F2FE", color: "#0284C7", padding: "2px 8px", borderRadius: 12, display: "inline-block", marginTop: 4, fontWeight: 600 }}>
                          Table {order.conversations.table_number}
                        </div>
                      ) : (
                        <div style={{ fontSize: 12, background: "#F1F5F9", color: "#475569", padding: "2px 8px", borderRadius: 12, display: "inline-block", marginTop: 4, fontWeight: 600 }}>
                          Walk-in / Takeaway
                        </div>
                      )}
                    </div>
                  </div>
                  
                  <div style={{ marginTop: 8 }}>
                    <button 
                      onClick={() => acceptOrder(order.id)}
                      disabled={loadingOrderId === order.id}
                      style={{ width: "100%", padding: "10px", borderRadius: 8, border: "none", background: "#fb8500", color: "white", fontWeight: 600, cursor: "pointer", opacity: loadingOrderId === order.id ? 0.7 : 1 }}
                    >
                      {loadingOrderId === order.id ? "Accepting..." : "Accept Order"}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

      </div>
    </div>
  );
}
