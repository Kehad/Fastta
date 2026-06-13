"use client";

import { useAllOrders } from "@/hooks/useAllOrders";
import { createClient } from "@/lib/supabase/client";

export default function OrdersTable({ businessId }: { businessId: string }) {
  const { orders } = useAllOrders(businessId);
  const supabase = createClient();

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
              <tr key={order.id} style={{ borderBottom: "1px solid var(--color-border)" }}>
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
                <td style={{ padding: "16px 24px" }}>
                  <span style={{ padding: "4px 10px", borderRadius: 12, fontSize: 12, fontWeight: 600, background: getPaymentColor(order.payment_status) }}>
                    {order.payment_status.replace("_", " ")}
                  </span>
                </td>
                <td style={{ padding: "16px 24px" }}>
                  <span style={{ padding: "4px 10px", borderRadius: 12, fontSize: 12, fontWeight: 600, background: getStatusColor(order.order_status) }}>
                    {order.order_status}
                  </span>
                </td>
                <td style={{ padding: "16px 24px" }}>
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
    </div>
  );
}
