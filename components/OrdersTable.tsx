"use client";

import { useState } from "react";
import { useAllOrders } from "@/hooks/useAllOrders";
import { createClient } from "@/lib/supabase/client";

export default function OrdersTable({ contextId, contextType }: { contextId: string, contextType: "org" | "branch" }) {
  const { orders } = useAllOrders(contextId, contextType);
  const supabase = createClient();
  const [selectedOrder, setSelectedOrder] = useState<any | null>(null);

  const handleUpdateStatus = async (orderId: string, newStatus: string) => {
    await supabase.from("orders").update({ order_status: newStatus }).eq("id", orderId);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "created": return "#EBEBF5";
      case "processing": return "#D0E2FF";
      case "ready": return "#E8D5FF";
      case "completed": return "#D1F5D3";
      default: return "#EBEBF5";
    }
  };

  const getPaymentColor = (status: string) => {
    switch (status) {
      case "awaiting_payment": return "#EBEBF5";
      case "pending": return "#FFE8A1";
      case "confirmed": return "#D1F5D3";
      case "rejected": return "#FFD1D1";
      default: return "#EBEBF5";
    }
  };

  return (
    <div style={{ background: "white", borderRadius: 16, border: "1px solid var(--color-border)", overflow: "hidden" }}>
      <div style={{ padding: "20px 24px", borderBottom: "1px solid var(--color-border)" }}>
        <h2 style={{ fontSize: 18, fontWeight: 700, margin: 0, color: "var(--color-text-primary)" }}>Active Orders</h2>
      </div>
      
      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
          <thead>
            <tr style={{ background: "#F9F9FB", borderBottom: "1px solid var(--color-border)", textAlign: "left", color: "var(--color-text-tertiary)" }}>
              <th style={{ padding: "16px 24px", fontWeight: 600 }}>Ticket #</th>
              <th style={{ padding: "16px 24px", fontWeight: 600 }}>Table / Customer</th>
              <th style={{ padding: "16px 24px", fontWeight: 600 }}>Summary</th>
              <th style={{ padding: "16px 24px", fontWeight: 600 }}>Amount</th>
              <th style={{ padding: "16px 24px", fontWeight: 600 }}>Payment</th>
              <th style={{ padding: "16px 24px", fontWeight: 600 }}>Status</th>
              <th style={{ padding: "16px 24px", fontWeight: 600 }}>Action</th>
            </tr>
          </thead>
          <tbody>
            {orders.length === 0 ? (
              <tr>
                <td colSpan={7} style={{ padding: 40, textAlign: "center", color: "var(--color-text-secondary)" }}>
                  No active orders right now.
                </td>
              </tr>
            ) : null}
            {orders.map((order) => (
              <tr 
                key={order.id} 
                onClick={() => setSelectedOrder(order)}
                style={{ borderBottom: "1px solid var(--color-border)", cursor: "pointer", transition: "background 0.2s" }}
                onMouseEnter={(e) => e.currentTarget.style.background = "#F9F9FB"}
                onMouseLeave={(e) => e.currentTarget.style.background = "white"}
              >
                <td style={{ padding: "16px 24px", fontWeight: 700 }}>#{order.queue_number}</td>
                <td style={{ padding: "16px 24px" }}>
                  <div style={{ fontWeight: 600 }}>{order.conversations?.table_number || "No Table"}</div>
                  <div style={{ fontSize: 12, color: "var(--color-text-tertiary)" }}>{order.conversations?.customer_name || "Guest"}</div>
                </td>
                <td style={{ padding: "16px 24px", maxWidth: 200, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                  {order.description}
                </td>
                <td style={{ padding: "16px 24px", fontWeight: 600 }}>
                  ₦{order.total_amount.toLocaleString()}
                </td>
                <td style={{ padding: "16px 24px" }} onClick={(e) => e.stopPropagation()}>
                  <span style={{ padding: "4px 10px", borderRadius: 12, fontSize: 12, fontWeight: 600, background: getPaymentColor(order.payment_status) }}>
                    {order.payment_status.replace("_", " ")}
                  </span>
                </td>
                <td style={{ padding: "16px 24px" }} onClick={(e) => e.stopPropagation()}>
                  <span style={{ padding: "4px 10px", borderRadius: 12, fontSize: 12, fontWeight: 600, background: getStatusColor(order.order_status) }}>
                    {order.order_status}
                  </span>
                </td>
                <td style={{ padding: "16px 24px" }} onClick={(e) => e.stopPropagation()}>
                  <select
                    value={order.order_status}
                    onChange={(e) => handleUpdateStatus(order.id, e.target.value)}
                    style={{ padding: "6px 10px", borderRadius: 8, border: "1px solid var(--color-border)", fontSize: 13, fontWeight: 600, outline: "none", cursor: "pointer" }}
                  >
                    <option value="created">Created</option>
                    <option value="processing">Processing</option>
                    <option value="ready">Ready</option>
                    <option value="completed">Completed</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {selectedOrder && (
        <div style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0, background: "rgba(0,0,0,0.5)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000, padding: 24 }}>
          <div style={{ background: "white", width: "100%", maxWidth: 500, borderRadius: 20, overflow: "hidden", boxShadow: "0 20px 40px rgba(0,0,0,0.2)" }}>
            <div style={{ padding: "20px 24px", borderBottom: "1px solid var(--color-border)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <h3 style={{ margin: 0, fontSize: 18, fontWeight: 700, color: "var(--color-text-primary)" }}>Order #{selectedOrder.queue_number}</h3>
              <button onClick={() => setSelectedOrder(null)} style={{ background: "none", border: "none", fontSize: 24, cursor: "pointer", color: "var(--color-text-secondary)" }}>&times;</button>
            </div>
            <div style={{ padding: 24 }}>
              <div style={{ display: "flex", gap: 32, marginBottom: 24 }}>
                <div>
                  <div style={{ fontSize: 12, color: "var(--color-text-tertiary)", fontWeight: 600, textTransform: "uppercase", marginBottom: 4 }}>Table</div>
                  <div style={{ fontSize: 15, fontWeight: 600, color: "var(--color-text-primary)" }}>{selectedOrder.conversations?.table_number || "N/A"}</div>
                </div>
                <div>
                  <div style={{ fontSize: 12, color: "var(--color-text-tertiary)", fontWeight: 600, textTransform: "uppercase", marginBottom: 4 }}>Customer</div>
                  <div style={{ fontSize: 15, fontWeight: 600, color: "var(--color-text-primary)" }}>{selectedOrder.conversations?.customer_name || "Guest"}</div>
                </div>
                <div>
                  <div style={{ fontSize: 12, color: "var(--color-text-tertiary)", fontWeight: 600, textTransform: "uppercase", marginBottom: 4 }}>Total</div>
                  <div style={{ fontSize: 15, fontWeight: 600, color: "var(--color-brand)" }}>₦{selectedOrder.total_amount.toLocaleString()}</div>
                </div>
              </div>
              
              <div style={{ fontSize: 12, color: "var(--color-text-tertiary)", fontWeight: 600, textTransform: "uppercase", marginBottom: 8 }}>Order Items</div>
              <div style={{ background: "#F9F9FB", padding: 16, borderRadius: 12, fontSize: 14, color: "var(--color-text-secondary)", whiteSpace: "pre-wrap", lineHeight: 1.6, border: "1px solid var(--color-border)" }}>
                {selectedOrder.description || "No items"}
              </div>
            </div>
            <div style={{ padding: "16px 24px", borderTop: "1px solid var(--color-border)", background: "#F9F9FB", display: "flex", justifyContent: "flex-end" }}>
              <button onClick={() => setSelectedOrder(null)} style={{ padding: "8px 16px", borderRadius: 8, border: "none", background: "var(--color-brand)", color: "white", fontWeight: 600, cursor: "pointer" }}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
