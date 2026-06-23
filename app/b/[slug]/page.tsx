"use client";

import { useState, useEffect, useRef } from "react";
import { useMessages, Message } from "@/hooks/useMessages";
import { useOrders, Order } from "@/hooks/useOrders";
import { createClient } from "@/lib/supabase/client";

interface MenuItem {
  id: string;
  name: string;
  description: string | null;
  price: number;
  image_url: string | null;
  category: string | null;
  status: "available" | "sold_out" | "hidden";
  price_unit: "quantity" | "per scoop" | "per plate" | string;
}

export default function CustomerChatPage({ params }: { params: { slug: string } }) {
  const [name, setName] = useState("");
  const [tableNumber, setTableNumber] = useState("");
  const [guestCount, setGuestCount] = useState(1);
  const [orderType, setOrderType] = useState<"eat_in" | "take_out" | "delivery">("eat_in");
  const [started, setStarted] = useState(false);
  const [conversationId, setConversationId] = useState<string | null>(null);
  const [sessionToken, setSessionToken] = useState<string | null>(null);
  const [input, setInput] = useState("");
  const [bizId, setBizId] = useState<string | null>(null);
  const [bizName, setBizName] = useState("");
  const [bizLogo, setBizLogo] = useState<string | null>(null);
  const [locName, setLocName] = useState("");
  const [bizType, setBizType] = useState("");
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [tab, setTab] = useState<"chat" | "menu">("menu");
  const [cart, setCart] = useState<{ plateIndex: number; item: MenuItem; qty: number }[]>([]);
  const [activePlate, setActivePlate] = useState(1);
  const [sending, setSending] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  
  const [bizEnableQueue, setBizEnableQueue] = useState(false);
  const [allowEatIn, setAllowEatIn] = useState(true);
  const [allowTakeOut, setAllowTakeOut] = useState(true);
  const [allowDelivery, setAllowDelivery] = useState(false);
  const [packagingFee, setPackagingFee] = useState(0);
  const [deliveryAreas, setDeliveryAreas] = useState<{id: string, area_name: string, delivery_fee: number}[]>([]);
  const [selectedDeliveryAreaId, setSelectedDeliveryAreaId] = useState("");
  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [themeColor, setThemeColor] = useState("#fb8500");
  const [confirmingOrder, setConfirmingOrder] = useState(false);
  const [paymentSession, setPaymentSession] = useState<{ id: string, amount: number } | null>(null);
  
  const [showFeedbackModal, setShowFeedbackModal] = useState(false);
  const [feedbackRating, setFeedbackRating] = useState(5);
  const [feedbackComment, setFeedbackComment] = useState("");
  const [feedbackSubmitted, setFeedbackSubmitted] = useState(false);

  const supabase = createClient();
  const messages = useMessages(started ? conversationId : null);
  const { orders } = useOrders(started ? conversationId : null);

  const [queuePositions, setQueuePositions] = useState<Record<string, number>>({});

  useEffect(() => {
    const activeOrders = orders.filter(o => o.payment_status === "confirmed" && o.order_status !== "completed");
    if (activeOrders.length === 0) return;

    const fetchQueue = async () => {
      const positions: Record<string, number> = {};
      for (const o of activeOrders) {
        const { data } = await supabase.rpc("get_queue_position", { p_order_id: o.id });
        if (data !== null) {
          positions[o.id] = data;
        }
      }
      setQueuePositions(positions);
    };

    fetchQueue();
    const interval = setInterval(fetchQueue, 10000);
    return () => clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [orders, supabase]);

  useEffect(() => {
    if (orders.some(o => o.order_status === "completed") && !feedbackSubmitted) {
      const hasSeen = sessionStorage.getItem(`fastta_feedback_seen_${params.slug}`);
      if (!hasSeen) {
        setShowFeedbackModal(true);
        sessionStorage.setItem(`fastta_feedback_seen_${params.slug}`, "true");
      }
    }
  }, [orders, feedbackSubmitted, params.slug]);

  useEffect(() => {
    // Load location + business info
    supabase
      .from("locations")
      .select("name, businesses(id, name, type, logo_url, enable_queue, allow_eat_in, allow_take_out, allow_delivery, packaging_fee, theme_color, delivery_areas(id, area_name, delivery_fee))")
      .eq("slug", params.slug)
      .single()
      .then(({ data }) => {
        if (data) {
          setLocName(data.name);
          const biz = data.businesses as any;
          setBizId(biz?.id ?? null);
          setBizName(biz?.name ?? "");
          setBizLogo(biz?.logo_url ?? null);
          setBizType(biz?.type ?? "");
          setBizEnableQueue(!!biz?.enable_queue);
          setAllowEatIn(biz?.allow_eat_in ?? true);
          setAllowTakeOut(biz?.allow_take_out ?? true);
          setAllowDelivery(biz?.allow_delivery ?? false);
          setPackagingFee(biz?.packaging_fee ?? 0);
          setDeliveryAreas(biz?.delivery_areas ?? []);
          setThemeColor(biz?.theme_color ?? "#fb8500");
          if (!biz?.allow_eat_in && biz?.allow_take_out) setOrderType("take_out");
          else if (!biz?.allow_eat_in && !biz?.allow_take_out && biz?.allow_delivery) setOrderType("delivery");
        }
      });

    // Load menu items
    supabase
      .from("menu_items")
      .select("*")
      .eq("location_slug", params.slug)
      .neq("status", "hidden")
      .order("category")
      .then(({ data }) => setMenuItems(data ?? []));

    // Restore session
    const savedToken = sessionStorage.getItem(`fastta_token_${params.slug}`);
    const savedConvId = sessionStorage.getItem(`fastta_conv_${params.slug}`);
    if (savedToken && savedConvId) {
      setSessionToken(savedToken);
      setConversationId(savedConvId);
      setStarted(true);
      supabase.from("conversations").select("guest_count").eq("id", savedConvId).single().then(({ data }) => {
        if (data && data.guest_count) setGuestCount(data.guest_count);
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params.slug]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const startChat = async () => {
    if (!name.trim()) {
      alert("Please provide your name.");
      return;
    }
    if (orderType === "eat_in" && !tableNumber.trim()) {
      alert("Please provide your table number.");
      return;
    }
    if (orderType === "delivery") {
      if (!selectedDeliveryAreaId) {
        alert("Please select a delivery area.");
        return;
      }
      if (!deliveryAddress.trim()) {
        alert("Please provide your delivery address.");
        return;
      }
    }
    
    const res = await fetch("/api/conversation", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ 
        slug: params.slug, 
        customer_name: name, 
        table_number: orderType === "eat_in" ? tableNumber : "N/A", 
        guest_count: guestCount, 
        order_type: orderType,
        delivery_area: orderType === "delivery" ? deliveryAreas.find(a => a.id === selectedDeliveryAreaId)?.area_name : null,
        delivery_address: orderType === "delivery" ? deliveryAddress : null
      }),
    });
    const data = await res.json();
    if (data.conversation_id) {
      sessionStorage.setItem(`fastta_token_${params.slug}`, data.session_token);
      sessionStorage.setItem(`fastta_conv_${params.slug}`, data.conversation_id);
      setSessionToken(data.session_token);
      setConversationId(data.conversation_id);
      setStarted(true);
    }
  };

  const sendMessage = async (text?: string) => {
    const body = text ?? input.trim();
    if (!body || !conversationId || !sessionToken || sending) return;
    setSending(true);
    setInput("");
    await fetch("/api/message", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ conversation_id: conversationId, body, session_token: sessionToken }),
    });
    setSending(false);
  };

  const addToCart = (item: MenuItem) => {
    setCart((prev) => {
      const existing = prev.find((c) => c.item.id === item.id && c.plateIndex === activePlate);
      if (existing) return prev.map((c) => c.item.id === item.id && c.plateIndex === activePlate ? { ...c, qty: c.qty + 1 } : c);
      return [...prev, { plateIndex: activePlate, item, qty: 1 }];
    });
  };

  const removeFromCart = (item: MenuItem) => {
    setCart((prev) => {
      const existing = prev.find((c) => c.item.id === item.id && c.plateIndex === activePlate);
      if (!existing) return prev;
      if (existing.qty === 1) return prev.filter((c) => !(c.item.id === item.id && c.plateIndex === activePlate));
      return prev.map((c) => c.item.id === item.id && c.plateIndex === activePlate ? { ...c, qty: c.qty - 1 } : c);
    });
  };

  const placeOrder = async () => {
    if (cart.length === 0 || !conversationId || !bizId) return;
    
    const groupedByPlate = cart.reduce((acc, c) => {
      if (!acc[c.plateIndex]) acc[c.plateIndex] = [];
      acc[c.plateIndex].push(`${c.qty}x ${c.item.name}`);
      return acc;
    }, {} as Record<number, string[]>);

    let description = "";
    if (guestCount > 1) {
      description = Object.entries(groupedByPlate)
        .map(([plate, items]) => `Plate ${plate}: ${items.join(", ")}`)
        .join("\n");
    } else {
      description = cart.map((c) => `${c.qty}x ${c.item.name}`).join(", ");
    }
    
    const baseTotal = cart.reduce((s, c) => s + c.item.price * c.qty, 0);
    const activeDeliveryFee = orderType === "delivery" && selectedDeliveryAreaId ? (deliveryAreas.find(a => a.id === selectedDeliveryAreaId)?.delivery_fee || 0) : 0;
    const activePackagingFee = orderType === "take_out" ? packagingFee : 0;
    const total_amount = baseTotal + activeDeliveryFee + activePackagingFee;

    // 1. Create order
    const { data: orderData, error } = await supabase
      .from("orders")
      .insert({
        conversation_id: conversationId,
        business_id: bizId,
        description,
        total_amount,
        payment_status: "awaiting_payment",
        order_status: "created",
        packaging_fee: activePackagingFee,
        delivery_fee: activeDeliveryFee
      })
      .select()
      .single();

    if (error || !orderData) {
      alert("Failed to create order");
      return;
    }

    // 2. Insert order_card message so business and customer see it in chat
    await supabase.from("messages").insert({
      conversation_id: conversationId,
      sender: "customer",
      body: "Invoice",
      type: "order_card",
      metadata: { order_id: orderData.id }
    });

    // 3. Insert timeline event
    await supabase.from("messages").insert({
      conversation_id: conversationId,
      sender: "system",
      body: "✓ Order Created",
      type: "timeline_event",
    });

    setCart([]);
    setTab("chat");
    setConfirmingOrder(false);
  };

  const submitFeedback = async () => {
    if (!bizId || !conversationId) return;
    
    await supabase.from("feedback").insert({
      business_id: bizId,
      conversation_id: conversationId,
      rating: feedbackRating,
      comment: feedbackComment
    });

    setFeedbackSubmitted(true);
    setShowFeedbackModal(false);
    
    await supabase.from("messages").insert({
      conversation_id: conversationId,
      sender: "system",
      body: `⭐ Customer left a ${feedbackRating}-star review.`,
      type: "timeline_event",
    });
  };

  const baseTotal = cart.reduce((s, c) => s + c.item.price * c.qty, 0);
  const activeDeliveryFee = orderType === "delivery" && selectedDeliveryAreaId ? (deliveryAreas.find(a => a.id === selectedDeliveryAreaId)?.delivery_fee || 0) : 0;
  const activePackagingFee = orderType === "take_out" ? packagingFee : 0;
  const cartTotal = baseTotal + activeDeliveryFee + activePackagingFee;
  const hasMenu = menuItems.length > 0;
  const categories = Array.from(new Set(menuItems.map((m) => m.category ?? "Other")));

  const brand = themeColor;
  const brandLight = `color-mix(in srgb, ${themeColor} 15%, transparent)`;

  return (
    <div style={{ minHeight: "100vh", background: "#F7F6FF", display: "flex", alignItems: "center", justifyContent: "center", padding: 16, fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" }}>
      <div style={{ width: "100%", maxWidth: 420, background: "white", borderRadius: 20, overflow: "hidden", display: "flex", flexDirection: "column", height: "92vh", maxHeight: 720, boxShadow: "0 8px 40px rgba(123,97,255,0.13)" }}>

        {/* Header */}
        <div style={{ padding: "16px 20px", background: brand, color: "white", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 8, textAlign: "center" }}>
          {bizLogo && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={bizLogo} alt={bizName} style={{ width: 48, height: 48, borderRadius: "50%", objectFit: "cover", background: "white" }} />
          )}
          <div>
            <div style={{ fontSize: 18, fontWeight: 700 }}>{bizName || "Fastta"}</div>
            {locName && <div style={{ fontSize: 13, opacity: 0.9, marginTop: 2 }}>📍 {locName}</div>}
          </div>
        </div>

        {/* Tabs — only show if menu exists */}
        {started && hasMenu && (
          <div style={{ display: "flex", borderBottom: "1px solid #EBEBF5" }}>
            {(["menu", "chat"] as const).map((t) => (
              <button key={t} onClick={() => setTab(t)} style={{
                flex: 1, padding: "11px 0", border: "none", cursor: "pointer",
                fontSize: 13, fontWeight: 600,
                background: "white",
                color: tab === t ? brand : "#6B6B8A",
                borderBottom: `2px solid ${tab === t ? brand : "transparent"}`,
              }}>
                {t === "chat" ? "💬 Chat" : `🍽️ Menu${cart.length > 0 ? ` (${cart.length})` : ""}`}
              </button>
            ))}
          </div>
        )}

        {!started ? (
          /* Pre-chat form */
          <div style={{ padding: 24, display: "flex", flexDirection: "column", gap: 14, flex: 1 }}>
            <div style={{ background: brandLight, borderRadius: 12, padding: "14px 16px", fontSize: 13, color: brand, lineHeight: 1.6 }}>
              👋 Chat with us directly — no app needed.
            </div>
            <div>
              <label style={{ fontSize: 12, color: "#6B6B8A", display: "block", marginBottom: 5 }}>Your name</label>
              <input value={name} onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Amara"
                style={{ width: "100%", padding: "10px 14px", borderRadius: 10, border: "1px solid #EBEBF5", fontSize: 14, outline: "none", boxSizing: "border-box" }} />
            </div>

            <div>
              <label style={{ fontSize: 12, color: "#6B6B8A", display: "block", marginBottom: 5 }}>Number of plates</label>
              <input type="number" min="1" value={guestCount} onChange={(e) => setGuestCount(parseInt(e.target.value) || 1)}
                style={{ width: "100%", padding: "10px 14px", borderRadius: 10, border: "1px solid #EBEBF5", fontSize: 14, outline: "none", boxSizing: "border-box" }} />
            </div>

            {(allowEatIn || allowTakeOut || allowDelivery) && (
              <div>
                <label style={{ fontSize: 12, color: "#6B6B8A", display: "block", marginBottom: 5 }}>Order Type</label>
                <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                  {allowEatIn && (
                    <button onClick={() => setOrderType("eat_in")} style={{ flex: 1, minWidth: 80, padding: "10px", borderRadius: 10, border: `1px solid ${orderType === "eat_in" ? brand : "#EBEBF5"}`, background: orderType === "eat_in" ? brandLight : "white", color: orderType === "eat_in" ? brand : "#1A1A2E", fontWeight: 600, cursor: "pointer", transition: "0.2s" }}>Eat In</button>
                  )}
                  {allowTakeOut && (
                    <button onClick={() => setOrderType("take_out")} style={{ flex: 1, minWidth: 80, padding: "10px", borderRadius: 10, border: `1px solid ${orderType === "take_out" ? brand : "#EBEBF5"}`, background: orderType === "take_out" ? brandLight : "white", color: orderType === "take_out" ? brand : "#1A1A2E", fontWeight: 600, cursor: "pointer", transition: "0.2s" }}>Take Out</button>
                  )}
                  {allowDelivery && (
                    <button onClick={() => setOrderType("delivery")} style={{ flex: 1, minWidth: 80, padding: "10px", borderRadius: 10, border: `1px solid ${orderType === "delivery" ? brand : "#EBEBF5"}`, background: orderType === "delivery" ? brandLight : "white", color: orderType === "delivery" ? brand : "#1A1A2E", fontWeight: 600, cursor: "pointer", transition: "0.2s" }}>Delivery</button>
                  )}
                </div>
              </div>
            )}

            {orderType === "eat_in" && (
              <div>
                <label style={{ fontSize: 12, color: "#6B6B8A", display: "block", marginBottom: 5 }}>Table number</label>
                <input value={tableNumber} onChange={(e) => setTableNumber(e.target.value)}
                  placeholder="e.g. 4"
                  style={{ width: "100%", padding: "10px 14px", borderRadius: 10, border: "1px solid #EBEBF5", fontSize: 14, outline: "none", boxSizing: "border-box" }} />
              </div>
            )}

            {orderType === "delivery" && (
              <>
                <div>
                  <label style={{ fontSize: 12, color: "#6B6B8A", display: "block", marginBottom: 5 }}>Delivery Area</label>
                  <select 
                    value={selectedDeliveryAreaId} 
                    onChange={(e) => setSelectedDeliveryAreaId(e.target.value)}
                    style={{ width: "100%", padding: "10px 14px", borderRadius: 10, border: "1px solid #EBEBF5", fontSize: 14, outline: "none", boxSizing: "border-box", appearance: "none", background: "white" }}
                  >
                    <option value="" disabled>Select an area</option>
                    {deliveryAreas.map(a => (
                      <option key={a.id} value={a.id}>{a.area_name} (₦{a.delivery_fee.toLocaleString()})</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label style={{ fontSize: 12, color: "#6B6B8A", display: "block", marginBottom: 5 }}>Delivery Address</label>
                  <textarea 
                    value={deliveryAddress} 
                    onChange={(e) => setDeliveryAddress(e.target.value)}
                    placeholder="Enter your full delivery address"
                    rows={2}
                    style={{ width: "100%", padding: "10px 14px", borderRadius: 10, border: "1px solid #EBEBF5", fontSize: 14, outline: "none", boxSizing: "border-box", resize: "none" }} 
                  />
                </div>
              </>
            )}
            <button onClick={startChat} style={{ marginTop: "auto", padding: 13, borderRadius: 12, background: brand, color: "white", border: "none", fontSize: 15, fontWeight: 700, cursor: "pointer" }}>
              Get Started →
            </button>
          </div>

        ) : tab === "chat" ? (
          /* Chat view */
          <>
            <div style={{ flex: 1, overflowY: "auto", padding: "16px", display: "flex", flexDirection: "column", gap: 10 }}>
              {messages.length === 0 && (
                <div style={{ textAlign: "center", color: "#A0A0BC", fontSize: 13, marginTop: 24 }}>Send a message to get started</div>
              )}
              {messages.map((msg) => {
                if (msg.type === "timeline_event") {
                  return (
                    <div key={msg.id} style={{ display: "flex", justifyContent: "center", margin: "8px 0" }}>
                      <div style={{ background: "#EBEBF5", padding: "4px 12px", borderRadius: 12, fontSize: 11, color: "#6B6B8A", fontWeight: 600 }}>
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
                      <div style={{ width: "90%", background: "white", borderRadius: 16, border: "1px solid #EBEBF5", overflow: "hidden", boxShadow: "0 8px 24px rgba(0,0,0,0.06)" }}>
                        <div style={{ padding: "16px", borderBottom: "1px dashed #EBEBF5" }}>
                          <div style={{ fontSize: 12, color: "#6B6B8A", marginBottom: 6 }}>Invoice #{order.id.slice(0,6).toUpperCase()}</div>
                          <div style={{ fontSize: 24, fontWeight: 800, color: "#1A1A2E", marginBottom: 10 }}>₦{order.total_amount.toLocaleString()}</div>
                          <div style={{ fontSize: 13, color: "#1A1A2E", lineHeight: 1.5 }}>{order.description}</div>
                        </div>
                        <div style={{ padding: "16px", background: "#F7F6FF" }}>
                          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12, fontSize: 12, fontWeight: 600 }}>
                            <span style={{ color: "#6B6B8A" }}>Status</span>
                            <span style={{ color: order.payment_status === "confirmed" ? "#0F6E56" : order.payment_status === "pending" ? "#854F0B" : "#1A1A2E" }}>
                              {order.payment_status === "confirmed" ? "🟢 Payment Confirmed" : order.payment_status === "pending" ? "🟡 Payment Pending" : "⚪ Awaiting Payment"}
                            </span>
                          </div>
                          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 16, fontSize: 12, fontWeight: 600 }}>
                            <span style={{ color: "#6B6B8A" }}>Order</span>
                            <span style={{ color: "#1A1A2E" }}>
                              {order.order_status === "processing" ? "🔵 Processing" : order.order_status === "ready" ? "🟣 Ready" : order.order_status === "completed" ? "✅ Completed" : "Created"}
                            </span>
                          </div>

                          {order.payment_status === "confirmed" && order.order_status !== "completed" && bizEnableQueue && (
                            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 16, fontSize: 12, fontWeight: 600 }}>
                              <span style={{ color: "#6B6B8A" }}>Ticket #{order.queue_number || "--"}</span>
                              <span style={{ color: brand }}>
                                {queuePositions[order.id] !== undefined 
                                  ? (queuePositions[order.id] === 0 ? "You're next!" : `${queuePositions[order.id]} orders ahead`) 
                                  : "Calculating..."}
                              </span>
                            </div>
                          )}


                          {order.payment_status === "awaiting_payment" && (
                            <button onClick={() => setPaymentSession({ id: order.id, amount: order.total_amount })} style={{ width: "100%", padding: "12px", borderRadius: 12, border: "none", background: brand, color: "white", fontSize: 14, fontWeight: 700, cursor: "pointer" }}>
                              Pay Now
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                }

                return (
                  <div key={msg.id} style={{ display: "flex", flexDirection: "column", alignItems: msg.sender === "customer" ? "flex-end" : "flex-start", gap: 3 }}>
                    <div style={{
                      maxWidth: "78%", padding: "10px 14px", borderRadius: 14,
                      borderBottomLeftRadius: msg.sender === "staff" ? 3 : 14,
                      borderBottomRightRadius: msg.sender === "customer" ? 3 : 14,
                      background: msg.sender === "customer" ? brand : "#EBEBF5",
                      color: msg.sender === "customer" ? "white" : "#1A1A2E",
                      fontSize: 14, lineHeight: 1.55, whiteSpace: "pre-wrap",
                    }}>{msg.body}</div>
                    <span style={{ fontSize: 10, color: "#A0A0BC" }}>
                      {msg.sender === "staff" ? `${bizName} · ` : ""}
                      {new Date(msg.created_at).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                    </span>
                  </div>
                );
              })}
              <div ref={bottomRef} />
            </div>
            <div style={{ padding: "12px 16px", borderTop: "1px solid #EBEBF5", display: "flex", gap: 10, alignItems: "center" }}>
              <input value={input} onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => { if (e.key === "Enter") sendMessage(); }}
                placeholder="type a message"
                style={{ flex: 1, border: "none", outline: "none", fontSize: 14, color: "#1A1A2E", background: "transparent" }} />
              <button onClick={() => sendMessage()} disabled={sending} aria-label="Send"
                style={{ background: "none", border: "none", cursor: "pointer", color: brand, padding: 4, display: "flex", alignItems: "center", opacity: sending ? 0.5 : 1 }}>
                <svg width="22" height="22" fill="none" viewBox="0 0 24 24"><path d="M22 2L11 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M22 2L15 22L11 13L2 9L22 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </button>
            </div>
          </>

        ) : (
          /* Menu view */
          <div style={{ flex: 1, overflowY: "auto", display: "flex", flexDirection: "column" }}>
            {/* Plate Tabs */}
            {guestCount > 1 && (
              <div style={{ display: "flex", overflowX: "auto", padding: "10px 14px", gap: 8, borderBottom: "1px solid #EBEBF5", background: "white" }}>
                {Array.from({ length: guestCount }).map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActivePlate(i + 1)}
                    style={{
                      padding: "6px 12px",
                      borderRadius: 16,
                      border: "none",
                      fontSize: 13,
                      fontWeight: 600,
                      cursor: "pointer",
                      background: activePlate === i + 1 ? brand : "#F7F6FF",
                      color: activePlate === i + 1 ? "white" : "#6B6B8A",
                      whiteSpace: "nowrap"
                    }}
                  >
                    Plate {i + 1}
                  </button>
                ))}
              </div>
            )}
            
            <div style={{ flex: 1, overflowY: "auto", padding: "12px 14px" }}>
              {categories.map((cat) => (
                <div key={cat} style={{ marginBottom: 20 }}>
                  <div style={{ fontSize: 11, fontWeight: 700, color: "#A0A0BC", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 10 }}>{cat}</div>
                  {menuItems.filter((m) => (m.category ?? "Other") === cat).map((item) => {
                    const inCart = cart.find((c) => c.item.id === item.id && c.plateIndex === activePlate);
                    const isSoldOut = item.status === "sold_out";
                    return (
                      <div key={item.id} style={{ display: "flex", gap: 10, marginBottom: 10, background: "#FAFAFA", borderRadius: 12, padding: 12, border: "1px solid #EBEBF5", opacity: isSoldOut ? 0.6 : 1 }}>
                        {item.image_url && (
                          <div style={{ position: "relative", flexShrink: 0 }}>
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src={item.image_url} alt={item.name} style={{ width: 60, height: 60, borderRadius: 8, objectFit: "cover" }} />
                            {isSoldOut && <div style={{ position: "absolute", inset: 0, background: "rgba(255,255,255,0.4)", borderRadius: 8 }} />}
                          </div>
                        )}
                        <div style={{ flex: 1 }}>
                          <div style={{ fontSize: 13, fontWeight: 600, display: "flex", alignItems: "center", gap: 6 }}>
                            {item.name}
                            {isSoldOut && <span style={{ fontSize: 10, background: "#FFE5E5", color: "#D32F2F", padding: "2px 6px", borderRadius: 4, fontWeight: 700 }}>Sold Out</span>}
                          </div>
                          {item.description && <div style={{ fontSize: 11, color: "#6B6B8A", marginTop: 2, lineHeight: 1.4 }}>{item.description}</div>}
                          <div style={{ fontSize: 13, fontWeight: 700, color: isSoldOut ? "#888" : brand, marginTop: 4 }}>
                            ₦{item.price.toLocaleString()}
                            {item.price_unit && item.price_unit !== "quantity" && (
                              <span style={{ fontSize: 11, fontWeight: 500, color: "#888", marginLeft: 4 }}>
                                / {item.price_unit.replace("per ", "")}
                              </span>
                            )}
                          </div>
                        </div>
                        {inCart ? (
                          <div style={{ display: "flex", alignItems: "center", gap: 10, alignSelf: "center" }}>
                            <button onClick={() => removeFromCart(item)} style={{ width: 28, height: 28, borderRadius: "50%", background: brandLight, color: brand, border: "none", cursor: "pointer", fontSize: 18, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>-</button>
                            <span style={{ fontSize: 14, fontWeight: 700, minWidth: 16, textAlign: "center", color: "#1A1A2E" }}>{inCart.qty}</span>
                            <button onClick={() => addToCart(item)} style={{ width: 28, height: 28, borderRadius: "50%", background: brand, color: "white", border: "none", cursor: "pointer", fontSize: 18, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>+</button>
                          </div>
                        ) : (
                          <button 
                            onClick={() => !isSoldOut && addToCart(item)} 
                            disabled={isSoldOut}
                            style={{
                              alignSelf: "center", width: 28, height: 28, borderRadius: "50%",
                              background: isSoldOut ? "#EAEAEA" : brandLight,
                              color: isSoldOut ? "#A0A0A0" : brand,
                              border: "none", cursor: isSoldOut ? "not-allowed" : "pointer", fontSize: 18, fontWeight: 700,
                              display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
                            }}
                          >
                            +
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>

            {/* Cart bar */}
            {cart.length > 0 && (
              <div style={{ padding: "12px 14px", borderTop: "1px solid #EBEBF5", background: "white" }}>
                <div style={{ marginBottom: 8 }}>
                  {cart.map((c) => (
                    <div key={`${c.item.id}-${c.plateIndex}`} style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: "#6B6B8A", marginBottom: 4 }}>
                      <span>{guestCount > 1 ? `[P${c.plateIndex}] ` : ""}{c.item.name} x{c.qty}</span>
                      <span>₦{(c.item.price * c.qty).toLocaleString()}</span>
                    </div>
                  ))}
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, fontWeight: 700, borderTop: "1px solid #EBEBF5", paddingTop: 8, marginTop: 4 }}>
                    <span>Subtotal</span><span>₦{baseTotal.toLocaleString()}</span>
                  </div>
                  {activePackagingFee > 0 && (
                    <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: "#6B6B8A", marginTop: 4 }}>
                      <span>Packaging Fee</span><span>₦{activePackagingFee.toLocaleString()}</span>
                    </div>
                  )}
                  {activeDeliveryFee > 0 && (
                    <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: "#6B6B8A", marginTop: 4 }}>
                      <span>Delivery Fee</span><span>₦{activeDeliveryFee.toLocaleString()}</span>
                    </div>
                  )}
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 14, fontWeight: 800, marginTop: 6, color: "#1A1A2E" }}>
                    <span>Total</span><span style={{ color: brand }}>₦{cartTotal.toLocaleString()}</span>
                  </div>
                </div>
                <button onClick={() => setConfirmingOrder(true)} style={{ width: "100%", padding: "11px", borderRadius: 10, background: brand, color: "white", border: "none", fontSize: 14, fontWeight: 700, cursor: "pointer" }}>
                  Checkout
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Confirm Order Modal */}
      {confirmingOrder && (
        <div style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0, background: "rgba(0,0,0,0.6)", backdropFilter: "blur(4px)", display: "flex", alignItems: "flex-end", zIndex: 1000, justifyContent: "center" }}>
          <div style={{ width: "100%", maxWidth: 420, background: "white", borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: "32px 24px", animation: "slideUp 0.3s ease-out" }}>
            <h3 style={{ margin: "0 0 24px 0", fontSize: 20, color: "#1A1A2E", textAlign: "center" }}>Confirm Order</h3>
            
            <div style={{ background: "#F7F6FF", borderRadius: 16, padding: 20, marginBottom: 24 }}>
              {cart.map((c) => (
                <div key={`${c.item.id}-${c.plateIndex}`} style={{ display: "flex", justifyContent: "space-between", marginBottom: 12, fontSize: 14, color: "#1A1A2E" }}>
                  <span>{guestCount > 1 ? `[Plate ${c.plateIndex}] ` : ""}{c.qty}x {c.item.name}</span>
                  <span style={{ fontWeight: 600 }}>₦{(c.item.price * c.qty).toLocaleString()}</span>
                </div>
              ))}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: 16, borderTop: "1px dashed #D1D1E0", marginTop: 8 }}>
                <span style={{ color: "#6B6B8A", fontSize: 14 }}>Total</span>
                <span style={{ color: "#1A1A2E", fontSize: 18, fontWeight: 800 }}>₦{cartTotal.toLocaleString()}</span>
              </div>
            </div>

            <button 
              onClick={placeOrder}
              style={{ width: "100%", padding: "16px", borderRadius: 14, border: "none", background: brand, color: "white", fontSize: 16, fontWeight: 700, cursor: "pointer", marginBottom: 12 }}
            >
              Confirm & Place Order
            </button>
            <button 
              onClick={() => setConfirmingOrder(false)}
              style={{ width: "100%", padding: "14px", borderRadius: 14, border: "none", background: "transparent", color: "#6B6B8A", fontSize: 15, fontWeight: 600, cursor: "pointer" }}
            >
              Back to Menu
            </button>
          </div>
        </div>
      )}

      {/* Payment Modal */}
      {paymentSession && (
        <div style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0, background: "rgba(0,0,0,0.6)", backdropFilter: "blur(4px)", display: "flex", alignItems: "flex-end", zIndex: 1000, justifyContent: "center" }}>
          <div style={{ width: "100%", maxWidth: 420, background: "white", borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: "32px 24px", animation: "slideUp 0.3s ease-out" }}>
            <h3 style={{ margin: "0 0 24px 0", fontSize: 20, color: "#1A1A2E", textAlign: "center" }}>Make Payment</h3>
            
            <div style={{ background: "#F7F6FF", borderRadius: 16, padding: 20, marginBottom: 24 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 16 }}>
                <span style={{ color: "#6B6B8A", fontSize: 13 }}>Bank Name</span>
                <span style={{ color: "#1A1A2E", fontSize: 13, fontWeight: 700 }}>Moniepoint MFB</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 16 }}>
                <span style={{ color: "#6B6B8A", fontSize: 13 }}>Account Name</span>
                <span style={{ color: "#1A1A2E", fontSize: 13, fontWeight: 700 }}>{bizName || "Demo Business"}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 16, alignItems: "center" }}>
                <span style={{ color: "#6B6B8A", fontSize: 13 }}>Account Number</span>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={{ color: "#1A1A2E", fontSize: 16, fontWeight: 800 }}>1234567890</span>
                  <button onClick={() => alert("Copied!")} style={{ background: "none", border: "none", color: brand, cursor: "pointer", fontSize: 12, fontWeight: 700 }}>Copy</button>
                </div>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: 16, borderTop: "1px dashed #D1D1E0" }}>
                <span style={{ color: "#6B6B8A", fontSize: 13 }}>Amount to Pay</span>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={{ color: "#1A1A2E", fontSize: 18, fontWeight: 800 }}>₦{paymentSession.amount.toLocaleString()}</span>
                  <button onClick={() => alert("Copied!")} style={{ background: "none", border: "none", color: brand, cursor: "pointer", fontSize: 12, fontWeight: 700 }}>Copy</button>
                </div>
              </div>
            </div>

            <button 
              onClick={async () => {
                const orderId = paymentSession.id;
                setPaymentSession(null);
                await supabase.from("orders").update({ payment_status: "pending" }).eq("id", orderId);
                await supabase.from("messages").insert({
                  conversation_id: conversationId,
                  sender: "system",
                  body: "🟡 Payment Pending - We are confirming your payment.",
                  type: "timeline_event",
                });
              }}
              style={{ width: "100%", padding: "16px", borderRadius: 14, border: "none", background: brand, color: "white", fontSize: 16, fontWeight: 700, cursor: "pointer", marginBottom: 12 }}
            >
              I&apos;ve Made Payment
            </button>
            <button 
              onClick={() => setPaymentSession(null)}
              style={{ width: "100%", padding: "14px", borderRadius: 14, border: "none", background: "transparent", color: "#6B6B8A", fontSize: 15, fontWeight: 600, cursor: "pointer" }}
            >
              <span style={{ color: "#6B6B8A", fontSize: 15, fontWeight: 600 }}>I&apos;ve already paid</span>
            </button>
          </div>
        </div>
      )}

      {/* Feedback Modal */}
      {showFeedbackModal && (
        <div style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0, background: "rgba(0,0,0,0.6)", backdropFilter: "blur(4px)", display: "flex", alignItems: "flex-end", zIndex: 1000, justifyContent: "center" }}>
          <div style={{ width: "100%", maxWidth: 420, background: "white", borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: "32px 24px", animation: "slideUp 0.3s ease-out" }}>
            <h3 style={{ margin: "0 0 16px 0", fontSize: 20, color: "#1A1A2E", textAlign: "center" }}>How was your food?</h3>
            <p style={{ textAlign: "center", color: "#6B6B8A", fontSize: 14, marginBottom: 24 }}>Please rate your experience with us.</p>
            
            <div style={{ display: "flex", justifyContent: "center", gap: 8, marginBottom: 24 }}>
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  onClick={() => setFeedbackRating(star)}
                  style={{ background: "none", border: "none", cursor: "pointer", padding: 0 }}
                >
                  <svg width="40" height="40" viewBox="0 0 24 24" fill={star <= feedbackRating ? "#FFB800" : "#EBEBF5"}>
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                  </svg>
                </button>
              ))}
            </div>

            <textarea
              value={feedbackComment}
              onChange={(e) => setFeedbackComment(e.target.value)}
              placeholder="Any comments? (Optional)"
              style={{ width: "100%", padding: 16, borderRadius: 12, border: "1px solid #EBEBF5", fontSize: 14, background: "#FAFAFA", resize: "none", outline: "none", minHeight: 100, marginBottom: 24, fontFamily: "inherit" }}
            />

            <button 
              onClick={submitFeedback}
              style={{ width: "100%", padding: "16px", borderRadius: 14, border: "none", background: brand, color: "white", fontSize: 16, fontWeight: 700, cursor: "pointer", marginBottom: 12 }}
            >
              Submit Feedback
            </button>
            <button 
              onClick={() => {
                setShowFeedbackModal(false);
                setFeedbackSubmitted(true);
              }}
              style={{ width: "100%", padding: "14px", borderRadius: 14, border: "none", background: "transparent", color: "#6B6B8A", fontSize: 15, fontWeight: 600, cursor: "pointer" }}
            >
              No, Thanks
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
