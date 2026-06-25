"use client";

import { useState } from "react";
import { useAllOrders } from "@/hooks/useAllOrders";
import { createClient } from "@/lib/supabase/client";

interface Props {
  waiterId: string;
  waiterName: string;
  businessId: string;
  businessName: string;
  branchId: string;
}

export default function WaiterDashboardClient({ waiterId, waiterName, businessId, businessName, branchId }: Props) {
  const { orders } = useAllOrders(branchId, "branch");
  const [loadingOrderId, setLoadingOrderId] = useState<string | null>(null);
  const supabase = createClient();

  // Filter orders into "Available" (no waiter assigned) and "My Tasks" (assigned to this waiter)
  const availableOrders = orders.filter(o => o.staff_id === null && o.order_status !== "completed");
  const myOrders = orders.filter(o => o.staff_id === waiterId && o.order_status !== "completed");
  
  // We can also see recently completed, but maybe not necessary for the main view.
  const completedOrders = orders.filter(o => o.staff_id === waiterId && o.order_status === "completed").slice(0, 5);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    window.location.href = "/admin/login";
  };

  const acceptOrder = async (orderId: string) => {
    setLoadingOrderId(orderId);
    await supabase.from("orders").update({
      staff_id: waiterId,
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
    <div style={{ minHeight: "100vh", background: "var(--secondary-900)", fontFamily: "var(--font-text)" }}>
      {/* Header */}
      <div style={{ background: "var(--secondary-800)", padding: "16px 24px", borderBottom: "1px solid var(--secondary-700)", display: "flex", justifyContent: "space-between", alignItems: "center", position: "sticky", top: 0, zIndex: 10 }}>
        <div>
          <h1 style={{ fontSize: "var(--text-lg)", fontWeight: "var(--weight-bold)", margin: 0, color: "var(--neutral-50)" }}>{businessName}</h1>
          <div style={{ fontSize: "var(--text-sm)", color: "var(--secondary-200)", marginTop: 2 }}>Welcome, {waiterName}</div>
        </div>
        <button 
          onClick={handleLogout}
          style={{ background: "var(--error-50)", color: "var(--error-500)", border: "1px solid var(--error-100)", padding: "8px 16px", borderRadius: 8, fontSize: "var(--text-sm)", fontWeight: "var(--weight-semibold)", cursor: "pointer", transition: "background 0.2s" }}
        >
          Sign Out
        </button>
      </div>

      <div style={{ padding: 32, width: "100%", display: "grid", gap: 32, gridTemplateColumns: "repeat(auto-fit, minmax(400px, 1fr))", alignItems: "start" }}>
        
        {/* My Tasks Section */}
        <section>
          <h2 style={{ fontSize: "var(--text-lg)", fontWeight: "var(--weight-bold)", color: "var(--neutral-50)", marginBottom: 16 }}>My Tasks ({myOrders.length})</h2>
          {myOrders.length === 0 ? (
            <div style={{ background: "var(--secondary-800)", padding: 24, borderRadius: 12, textAlign: "center", color: "var(--secondary-200)", fontSize: "var(--text-base)", border: "1px solid var(--secondary-700)" }}>
              You don&apos;t have any active orders right now.
            </div>
          ) : (
            <div style={{ display: "grid", gap: 16 }}>
              {myOrders.map(order => (
                <div key={order.id} style={{ background: "var(--secondary-800)", padding: 20, borderRadius: 12, border: "1px solid var(--secondary-700)", display: "flex", flexDirection: "column", gap: 12 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                    <div>
                      <div style={{ fontSize: "var(--text-md)", fontWeight: "var(--weight-bold)", color: "var(--neutral-50)" }}>Order #{order.id.slice(0, 6).toUpperCase()}</div>
                      <div style={{ fontSize: "var(--text-sm)", color: "var(--secondary-200)", marginTop: 4 }}>{order.description}</div>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <div style={{ fontSize: "var(--text-md)", fontWeight: "var(--weight-bold)", color: "var(--primary-600)" }}>₦{order.total_amount.toLocaleString()}</div>
                      {order.conversations?.table_number && (
                        <div style={{ fontSize: "var(--text-xs)", background: "var(--primary-100)", color: "var(--primary-600)", padding: "4px 10px", borderRadius: 12, display: "inline-block", marginTop: 6, fontWeight: "var(--weight-semibold)" }}>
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
                        style={{ flex: 1, padding: "12px", borderRadius: 8, border: "none", background: "var(--primary-600)", color: "white", fontWeight: "var(--weight-semibold)", cursor: "pointer", opacity: loadingOrderId === order.id ? 0.7 : 1, transition: "opacity 0.2s" }}
                      >
                        Mark Ready
                      </button>
                    )}
                    {order.order_status === "ready" && (
                      <button 
                        onClick={() => updateStatus(order.id, "completed")}
                        disabled={loadingOrderId === order.id}
                        style={{ flex: 1, padding: "12px", borderRadius: 8, border: "none", background: "var(--success-500)", color: "white", fontWeight: "var(--weight-semibold)", cursor: "pointer", opacity: loadingOrderId === order.id ? 0.7 : 1, transition: "opacity 0.2s" }}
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
          <h2 style={{ fontSize: "var(--text-lg)", fontWeight: "var(--weight-bold)", color: "var(--neutral-50)", marginBottom: 16 }}>Available Orders ({availableOrders.length})</h2>
          {availableOrders.length === 0 ? (
            <div style={{ background: "var(--secondary-800)", padding: 24, borderRadius: 12, textAlign: "center", color: "var(--secondary-200)", fontSize: "var(--text-base)", border: "1px dashed var(--secondary-700)" }}>
              No new orders available to accept.
            </div>
          ) : (
            <div style={{ display: "grid", gap: 16 }}>
              {availableOrders.map(order => (
                <div key={order.id} style={{ background: "var(--secondary-800)", padding: 20, borderRadius: 12, border: "1px dashed var(--secondary-700)", display: "flex", flexDirection: "column", gap: 12 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                    <div>
                      <div style={{ fontSize: "var(--text-md)", fontWeight: "var(--weight-bold)", color: "var(--neutral-50)" }}>Order #{order.id.slice(0, 6).toUpperCase()}</div>
                      <div style={{ fontSize: "var(--text-sm)", color: "var(--secondary-200)", marginTop: 4 }}>{order.description}</div>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <div style={{ fontSize: "var(--text-md)", fontWeight: "var(--weight-bold)", color: "var(--primary-600)" }}>₦{order.total_amount.toLocaleString()}</div>
                      {order.conversations?.table_number ? (
                        <div style={{ fontSize: "var(--text-xs)", background: "var(--primary-100)", color: "var(--primary-600)", padding: "4px 10px", borderRadius: 12, display: "inline-block", marginTop: 6, fontWeight: "var(--weight-semibold)" }}>
                          Table {order.conversations.table_number}
                        </div>
                      ) : (
                        <div style={{ fontSize: "var(--text-xs)", background: "var(--secondary-700)", color: "var(--secondary-100)", padding: "4px 10px", borderRadius: 12, display: "inline-block", marginTop: 6, fontWeight: "var(--weight-semibold)" }}>
                          Walk-in / Takeaway
                        </div>
                      )}
                    </div>
                  </div>
                  
                  <div style={{ marginTop: 8 }}>
                    <button 
                      onClick={() => acceptOrder(order.id)}
                      disabled={loadingOrderId === order.id}
                      style={{ width: "100%", padding: "12px", borderRadius: 8, border: "none", background: "var(--primary-600)", color: "white", fontWeight: "var(--weight-semibold)", cursor: "pointer", opacity: loadingOrderId === order.id ? 0.7 : 1, transition: "opacity 0.2s" }}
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
