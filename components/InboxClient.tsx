"use client";

import { useState } from "react";
import { useConversations } from "@/hooks/useConversations";
import { useMessages } from "@/hooks/useMessages";
import { useOrders, Order } from "@/hooks/useOrders";
import { createClient } from "@/lib/supabase/client";

interface Conversation {
  id: string;
  customer_name: string | null;
  table_number: string | null;
  status: string;
  last_message_at: string;
  locations?: { name: string };
}

interface Props {
  businessId: string | null;
  initialConversations: Conversation[];
}

function timeAgo(iso: string) {
  const diff = Date.now() - new Date(iso).getTime();
  const m = Math.floor(diff / 60000);
  if (m < 1) return "now";
  if (m < 60) return `${m}m`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h}h`;
  return `${Math.floor(h / 24)}d`;
}

function initials(name: string | null) {
  if (!name) return "?";
  return name.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase();
}

const AVATAR_COLORS = [
  { bg: "#fff4e8", fg: "#fb8500" },
  { bg: "#E1F5EE", fg: "#0F6E56" },
  { bg: "#E6F1FB", fg: "#185FA5" },
  { bg: "#FAEEDA", fg: "#854F0B" },
  { bg: "#FBEAF0", fg: "#993556" },
];

export default function InboxClient({ businessId, initialConversations }: Props) {
  const [activeId, setActiveId] = useState<string | null>(
    initialConversations[0]?.id ?? null
  );
  const [replyText, setReplyText] = useState("");
  const [search, setSearch] = useState("");
  const [mobileView, setMobileView] = useState<"list" | "chat">("list");
  
  const [showOrderModal, setShowOrderModal] = useState(false);
  const [orderDesc, setOrderDesc] = useState("");
  const [orderAmount, setOrderAmount] = useState("");

  const { conversations } = useConversations(businessId);
  const allConvs = conversations.length ? conversations : initialConversations;
  const messages = useMessages(activeId);
  const { orders } = useOrders(activeId);
  const supabase = createClient();

  const filtered = allConvs.filter((c) => {
    const name = c.customer_name ?? "Customer";
    return name.toLowerCase().includes(search.toLowerCase());
  });

  const active = allConvs.find((c) => c.id === activeId) ?? null;

  const sendReply = async () => {
    if (!replyText.trim() || !activeId) return;
    await supabase.from("messages").insert({
      conversation_id: activeId,
      sender: "staff",
      body: replyText.trim(),
    });
    await supabase
      .from("conversations")
      .update({ last_message_at: new Date().toISOString() })
      .eq("id", activeId);
    setReplyText("");
  };

  const createOrder = async () => {
    if (!orderDesc.trim() || !orderAmount || !activeId || !businessId) return;
    
    // 1. Create order
    const { data: orderData, error: orderError } = await supabase
      .from("orders")
      .insert({
        conversation_id: activeId,
        business_id: businessId,
        description: orderDesc,
        total_amount: parseFloat(orderAmount),
        payment_status: "awaiting_payment",
        order_status: "created"
      })
      .select()
      .single();

    if (orderError || !orderData) {
      alert("Failed to create order");
      return;
    }

    // 2. Insert order_card message
    await supabase.from("messages").insert({
      conversation_id: activeId,
      sender: "system",
      body: "Invoice Sent",
      type: "order_card",
      metadata: { order_id: orderData.id }
    });

    // 3. Insert timeline event
    await supabase.from("messages").insert({
      conversation_id: activeId,
      sender: "system",
      body: "✓ Order Created",
      type: "timeline_event",
    });

    await supabase
      .from("conversations")
      .update({ last_message_at: new Date().toISOString() })
      .eq("id", activeId);

    setShowOrderModal(false);
    setOrderDesc("");
    setOrderAmount("");
  };

  const updateOrderStatus = async (orderId: string, payload: any, timelineText: string) => {
    if (!activeId) return;
    await supabase.from("orders").update(payload).eq("id", orderId);
    await supabase.from("messages").insert({
      conversation_id: activeId,
      sender: "system",
      body: timelineText,
      type: "timeline_event",
    });
  };

  return (
    <div style={{ display: "flex", height: "100%", overflow: "hidden" }}>
      <style dangerouslySetInnerHTML={{ __html: `
        .mobile-back-btn { display: none !important; }
        @media (max-width: 900px) {
          .inbox-list-panel { display: none !important; width: 100% !important; min-width: 100% !important; }
          .inbox-list-panel.mobile-show { display: flex !important; }
          
          .inbox-chat-panel { display: none !important; width: 100% !important; min-width: 100% !important; }
          .inbox-chat-panel.mobile-show { display: flex !important; }
          
          .mobile-back-btn { display: flex !important; margin-right: 8px; }
        }
      `}} />
      {/* ── Conversation list ─────────────────────────────────── */}
      <div
        className={`inbox-list-panel ${mobileView === "list" ? "mobile-show" : ""}`}
        style={{
          width: 300,
          minWidth: 300,
          borderRight: "1px solid var(--color-border)",
          display: "flex",
          flexDirection: "column",
          background: "var(--color-panel-bg)",
        }}
      >
        {/* Search */}
        <div style={{ padding: "16px 16px 10px" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              background: "var(--color-search-bg)",
              borderRadius: 24,
              padding: "8px 14px",
            }}
          >
            <svg width="15" height="15" fill="none" viewBox="0 0 24 24">
              <circle cx="11" cy="11" r="7" stroke="#A0A0BC" strokeWidth="1.8"/>
              <path d="M16.5 16.5L21 21" stroke="#A0A0BC" strokeWidth="1.8" strokeLinecap="round"/>
            </svg>
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search here"
              style={{
                border: "none",
                background: "transparent",
                outline: "none",
                fontSize: 13,
                color: "var(--color-text-primary)",
                width: "100%",
              }}
            />
          </div>
        </div>

        {/* List */}
        <div style={{ flex: 1, overflowY: "auto" }}>
          {filtered.length === 0 && (
            <div style={{ padding: 24, textAlign: "center", color: "var(--color-text-tertiary)", fontSize: 13 }}>
              No conversations yet
            </div>
          )}
          {filtered.map((conv, i) => {
            const col = AVATAR_COLORS[i % AVATAR_COLORS.length];
            const name = conv.customer_name ?? `Customer`;
            const tag = conv.table_number
              ? `Table ${conv.table_number}`
              : conv.locations?.name ?? "Walk-in";
            const isActive = conv.id === activeId;
            return (
              <div
                key={conv.id}
                onClick={() => {
                  setActiveId(conv.id);
                  setMobileView("chat");
                }}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  padding: "12px 16px",
                  cursor: "pointer",
                  background: isActive ? "var(--color-active-bg)" : "transparent",
                  borderBottom: "1px solid var(--color-border)",
                  transition: "background 0.12s",
                }}
              >
                {/* Avatar */}
                <div
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: 12,
                    background: col.bg,
                    color: col.fg,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 13,
                    fontWeight: 600,
                    flexShrink: 0,
                  }}
                >
                  {initials(name)}
                </div>

                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                    <span style={{ fontSize: 14, fontWeight: 600, color: "var(--color-text-primary)" }}>
                      {name}
                    </span>
                    <span style={{ fontSize: 11, color: "var(--color-text-tertiary)" }}>
                      {timeAgo(conv.last_message_at)}
                    </span>
                  </div>
                  <div style={{ fontSize: 12, color: "var(--color-text-secondary)", marginTop: 1 }}>
                    {tag}
                  </div>
                  <div style={{
                    fontSize: 12,
                    color: "var(--color-text-tertiary)",
                    marginTop: 2,
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                  }}>
                    Tap to open conversation
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ── Chat window ───────────────────────────────────────── */}
      <div className={`inbox-chat-panel ${mobileView === "chat" ? "mobile-show" : ""}`} style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
        {active ? (
          <>
            {/* Chat header */}
            <div
              style={{
                padding: "14px 24px",
                borderBottom: "1px solid var(--color-border)",
                display: "flex",
                alignItems: "center",
                gap: 12,
              }}
            >
              <button
                className="mobile-back-btn"
                onClick={() => setMobileView("list")}
                style={{
                  background: "none", border: "none", cursor: "pointer",
                  color: "var(--color-text-primary)", display: "flex", alignItems: "center",
                }}
                aria-label="Back to inbox"
              >
                <svg width="20" height="20" fill="none" viewBox="0 0 24 24">
                  <path d="M15 19l-7-7 7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
              <div
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 12,
                  background: "var(--color-brand-light)",
                  color: "var(--color-brand)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 13,
                  fontWeight: 600,
                }}
              >
                {initials(active.customer_name)}
              </div>
              <div>
                <div style={{ fontSize: 15, fontWeight: 600 }}>
                  {active.customer_name ?? "Customer"}
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 5, marginTop: 2 }}>
                  <div style={{ width: 7, height: 7, borderRadius: "50%", background: "#22C55E" }} />
                  <span style={{ fontSize: 12, color: "#22C55E" }}>Active now</span>
                </div>
              </div>
              <div style={{ marginLeft: "auto", display: "flex", gap: 8 }}>
                <span
                  style={{
                    fontSize: 11,
                    padding: "4px 10px",
                    borderRadius: 20,
                    background: active.status === "open" ? "#F0FDF4" : "#F3F3FA",
                    color: active.status === "open" ? "#16A34A" : "#6B6B8A",
                    border: `1px solid ${active.status === "open" ? "#BBF7D0" : "#E2E2F0"}`,
                    fontWeight: 500,
                  }}
                >
                  {active.status === "open" ? "Open" : "Resolved"}
                </span>
              </div>
            </div>

            {/* Messages */}
            <div
              style={{
                flex: 1,
                overflowY: "auto",
                padding: "24px",
                display: "flex",
                flexDirection: "column",
                gap: 16,
              }}
            >
              {messages.map((msg) => {
                if (msg.type === "timeline_event") {
                  return (
                    <div key={msg.id} style={{ display: "flex", justifyContent: "center", margin: "8px 0" }}>
                      <div style={{ background: "rgba(0,0,0,0.04)", padding: "4px 12px", borderRadius: 12, fontSize: 11, color: "var(--color-text-secondary)", fontWeight: 600, border: "1px solid rgba(0,0,0,0.04)" }}>
                        {msg.body}
                      </div>
                    </div>
                  );
                }

                if (msg.type === "order_card") {
                  const order = orders.find(o => o.id === msg.metadata?.order_id);
                  if (!order) return <div key={msg.id} />;
                  return (
                    <div key={msg.id} style={{ display: "flex", justifyContent: "center", margin: "16px 0", width: "100%" }}>
                      <div style={{ width: "100%", maxWidth: 300, background: "white", borderRadius: 16, border: "1px solid var(--color-border)", overflow: "hidden", boxShadow: "0 4px 12px rgba(0,0,0,0.05)" }}>
                        <div style={{ padding: "16px", borderBottom: "1px dashed var(--color-border)" }}>
                          <div style={{ fontSize: 13, color: "var(--color-text-secondary)", marginBottom: 8 }}>Invoice #{order.id.slice(0,6).toUpperCase()}</div>
                          <div style={{ fontSize: 24, fontWeight: 800, color: "var(--color-text-primary)", marginBottom: 12 }}>₦{order.total_amount.toLocaleString()}</div>
                          <div style={{ fontSize: 13, color: "var(--color-text-primary)", lineHeight: 1.5 }}>{order.description}</div>
                        </div>
                        <div style={{ padding: "16px", background: "#FAFAFA" }}>
                          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12, fontSize: 12, fontWeight: 600 }}>
                            <span style={{ color: "var(--color-text-secondary)" }}>Payment</span>
                            <span style={{ color: order.payment_status === "confirmed" ? "#0F6E56" : order.payment_status === "pending" ? "#854F0B" : "var(--color-text-primary)" }}>
                              {order.payment_status === "confirmed" ? "🟢 Confirmed" : order.payment_status === "pending" ? "🟡 Pending" : "⚪ Awaiting"}
                            </span>
                          </div>
                          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 16, fontSize: 12, fontWeight: 600 }}>
                            <span style={{ color: "var(--color-text-secondary)" }}>Order</span>
                            <span style={{ color: "var(--color-text-primary)" }}>
                              {order.order_status === "processing" ? "🔵 Processing" : order.order_status === "ready" ? "🟣 Ready" : order.order_status === "completed" ? "✅ Completed" : "Created"}
                            </span>
                          </div>

                          {/* Business Actions */}
                          {order.payment_status === "pending" && (
                            <div style={{ display: "flex", gap: 8 }}>
                              <button onClick={() => updateOrderStatus(order.id, { payment_status: "confirmed" }, "✓ Payment Confirmed")} style={{ flex: 1, padding: "8px", borderRadius: 8, border: "none", background: "#0F6E56", color: "white", fontSize: 12, fontWeight: 600, cursor: "pointer" }}>Confirm</button>
                              <button onClick={() => updateOrderStatus(order.id, { payment_status: "rejected" }, "✕ Payment Rejected")} style={{ flex: 1, padding: "8px", borderRadius: 8, border: "1px solid #D32F2F", background: "white", color: "#D32F2F", fontSize: 12, fontWeight: 600, cursor: "pointer" }}>Reject</button>
                            </div>
                          )}
                          {order.payment_status === "confirmed" && order.order_status === "created" && (
                            <button onClick={() => updateOrderStatus(order.id, { order_status: "processing" }, "✓ Order Processing Started")} style={{ width: "100%", padding: "8px", borderRadius: 8, border: "none", background: "var(--color-brand)", color: "white", fontSize: 12, fontWeight: 600, cursor: "pointer" }}>Start Processing</button>
                          )}
                          {order.order_status === "processing" && (
                            <button onClick={() => updateOrderStatus(order.id, { order_status: "ready" }, "✓ Order Ready for Pickup/Delivery")} style={{ width: "100%", padding: "8px", borderRadius: 8, border: "none", background: "#7B61FF", color: "white", fontSize: 12, fontWeight: 600, cursor: "pointer" }}>Mark as Ready</button>
                          )}
                          {order.order_status === "ready" && (
                            <button onClick={() => updateOrderStatus(order.id, { order_status: "completed" }, "✓ Order Completed")} style={{ width: "100%", padding: "8px", borderRadius: 8, border: "none", background: "#333", color: "white", fontSize: 12, fontWeight: 600, cursor: "pointer" }}>Mark as Completed</button>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                }

                // Normal message
                return (
                  <div
                    key={msg.id}
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: msg.sender === "staff" ? "flex-end" : "flex-start",
                      gap: 4,
                    }}
                  >
                    <div
                      style={{
                        maxWidth: "60%",
                        padding: "10px 14px",
                        borderRadius: 14,
                        borderBottomLeftRadius: msg.sender === "customer" ? 4 : 14,
                        borderBottomRightRadius: msg.sender === "staff" ? 4 : 14,
                        background: "var(--color-bubble-in)",
                        color: "var(--color-bubble-text)",
                        fontSize: 14,
                        lineHeight: 1.55,
                      }}
                    >
                      {msg.body}
                    </div>
                    <span style={{ fontSize: 11, color: "var(--color-text-tertiary)" }}>
                      {new Date(msg.created_at).toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </span>
                  </div>
                );
              })}
            </div>

            <div
              style={{
                padding: "14px 24px",
                borderTop: "1px solid var(--color-border)",
                display: "flex",
                alignItems: "center",
                gap: 12,
              }}
            >
              <button
                onClick={() => setShowOrderModal(true)}
                style={{
                  background: "var(--color-brand)",
                  color: "white",
                  border: "none",
                  borderRadius: 20,
                  padding: "6px 14px",
                  fontSize: 13,
                  fontWeight: 600,
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                  whiteSpace: "nowrap"
                }}
              >
                <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                </svg>
                Send Invoice
              </button>
              <input
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    sendReply();
                  }
                }}
                placeholder="type a message"
                style={{
                  flex: 1,
                  border: "none",
                  outline: "none",
                  fontSize: 14,
                  color: "var(--color-text-primary)",
                  background: "transparent",
                }}
              />
              <button
                onClick={sendReply}
                aria-label="Send"
                style={{
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  color: "var(--color-brand)",
                  padding: 4,
                  display: "flex",
                  alignItems: "center",
                }}
              >
                <svg width="22" height="22" fill="none" viewBox="0 0 24 24">
                  <path d="M22 2L11 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M22 2L15 22L11 13L2 9L22 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            </div>
          </>
        ) : (
          <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", color: "var(--color-text-tertiary)", fontSize: 14 }}>
            Select a conversation to start
          </div>
        )}
      </div>

      {showOrderModal && (
        <div style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0, background: "rgba(0,0,0,0.5)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000 }}>
          <div style={{ background: "white", padding: 24, borderRadius: 16, width: "90%", maxWidth: 400 }}>
            <h3 style={{ margin: "0 0 16px 0", fontSize: 18, color: "var(--color-text-primary)" }}>Create Invoice</h3>
            
            <label style={{ display: "block", marginBottom: 12 }}>
              <div style={{ fontSize: 12, color: "var(--color-text-secondary)", marginBottom: 4 }}>Order Description *</div>
              <textarea 
                value={orderDesc} 
                onChange={e => setOrderDesc(e.target.value)} 
                placeholder="e.g. 2 Shawarmas, 1 Coke"
                style={{ width: "100%", padding: "10px", borderRadius: 8, border: "1px solid var(--color-border)", minHeight: 80, boxSizing: "border-box", outline: "none", fontFamily: "inherit" }}
              />
            </label>

            <label style={{ display: "block", marginBottom: 20 }}>
              <div style={{ fontSize: 12, color: "var(--color-text-secondary)", marginBottom: 4 }}>Total Amount (₦) *</div>
              <input 
                type="number" 
                value={orderAmount} 
                onChange={e => setOrderAmount(e.target.value)} 
                placeholder="4500"
                style={{ width: "100%", padding: "10px", borderRadius: 8, border: "1px solid var(--color-border)", boxSizing: "border-box", outline: "none" }}
              />
            </label>

            <div style={{ display: "flex", gap: 12, justifyContent: "flex-end" }}>
              <button 
                onClick={() => setShowOrderModal(false)}
                style={{ padding: "10px 16px", borderRadius: 8, border: "none", background: "#F0F0F0", color: "#333", cursor: "pointer", fontWeight: 600 }}
              >Cancel</button>
              <button 
                onClick={createOrder}
                style={{ padding: "10px 16px", borderRadius: 8, border: "none", background: "var(--color-brand)", color: "white", cursor: "pointer", fontWeight: 600 }}
              >Send Invoice</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
