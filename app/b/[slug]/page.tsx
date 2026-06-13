"use client";

import { useState, useEffect, useRef } from "react";
import { createClient } from "@/lib/supabase/client";

interface Message {
  id: string;
  sender: "customer" | "staff";
  body: string;
  created_at: string;
}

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
  const [started, setStarted] = useState(false);
  const [conversationId, setConversationId] = useState<string | null>(null);
  const [sessionToken, setSessionToken] = useState<string | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [bizName, setBizName] = useState("");
  const [bizLogo, setBizLogo] = useState<string | null>(null);
  const [locName, setLocName] = useState("");
  const [bizType, setBizType] = useState("");
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [tab, setTab] = useState<"chat" | "menu">("chat");
  const [cart, setCart] = useState<{ item: MenuItem; qty: number }[]>([]);
  const [sending, setSending] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const supabase = createClient();

  useEffect(() => {
    // Load location + business info
    supabase
      .from("locations")
      .select("name, businesses(name, type, logo_url)")
      .eq("slug", params.slug)
      .single()
      .then(({ data }) => {
        if (data) {
          setLocName(data.name);
          const biz = data.businesses as any;
          setBizName(biz?.name ?? "");
          setBizLogo(biz?.logo_url ?? null);
          setBizType(biz?.type ?? "");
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
    }
  }, [params.slug]);

  useEffect(() => {
    if (!conversationId) return;

    // Load messages
    supabase
      .from("messages")
      .select("*")
      .eq("conversation_id", conversationId)
      .order("created_at")
      .then(({ data }) => setMessages(data ?? []));

    // Realtime subscription
    const channel = supabase
      .channel(`customer_conv_${conversationId}`)
      .on("postgres_changes", {
        event: "INSERT",
        schema: "public",
        table: "messages",
        filter: `conversation_id=eq.${conversationId}`,
      }, (payload) => {
        setMessages((prev) => {
          if (prev.find((m) => m.id === payload.new.id)) return prev;
          return [...prev, payload.new as Message];
        });
      })
      .subscribe();

    return () => { supabase.removeChannel(channel); };
  }, [conversationId]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const startChat = async () => {
    const res = await fetch("/api/conversation", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ slug: params.slug, customer_name: name, table_number: tableNumber }),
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
      const existing = prev.find((c) => c.item.id === item.id);
      if (existing) return prev.map((c) => c.item.id === item.id ? { ...c, qty: c.qty + 1 } : c);
      return [...prev, { item, qty: 1 }];
    });
  };

  const placeOrder = async () => {
    if (cart.length === 0 || !conversationId) return;
    const orderText = "🛒 Order:\n" + cart.map((c) => `• ${c.item.name} x${c.qty} — ₦${(c.item.price * c.qty).toLocaleString()}`).join("\n")
      + `\n\nTotal: ₦${cart.reduce((s, c) => s + c.item.price * c.qty, 0).toLocaleString()}`;
    await sendMessage(orderText);
    setCart([]);
    setTab("chat");
  };

  const cartTotal = cart.reduce((s, c) => s + c.item.price * c.qty, 0);
  const hasMenu = menuItems.length > 0;
  const categories = Array.from(new Set(menuItems.map((m) => m.category ?? "Other")));

  const brand = "#fb8500";
  const brandLight = "#fff4e8";

  return (
    <div style={{ minHeight: "100vh", background: "#F7F6FF", display: "flex", alignItems: "center", justifyContent: "center", padding: 16, fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" }}>
      <div style={{ width: "100%", maxWidth: 420, background: "white", borderRadius: 20, overflow: "hidden", display: "flex", flexDirection: "column", height: "92vh", maxHeight: 720, boxShadow: "0 8px 40px rgba(123,97,255,0.13)" }}>

        {/* Header */}
        <div style={{ padding: "16px 20px", background: brand, color: "white", display: "flex", alignItems: "center", gap: 12 }}>
          {bizLogo && (
            <img src={bizLogo} alt={bizName} style={{ width: 40, height: 40, borderRadius: "50%", objectFit: "cover", background: "white" }} />
          )}
          <div>
            <div style={{ fontSize: 17, fontWeight: 700 }}>{bizName || "Fastta"}</div>
            {locName && <div style={{ fontSize: 12, opacity: 0.85, marginTop: 2 }}>📍 {locName}</div>}
          </div>
        </div>

        {/* Tabs — only show if menu exists */}
        {started && hasMenu && (
          <div style={{ display: "flex", borderBottom: "1px solid #EBEBF5" }}>
            {(["chat", "menu"] as const).map((t) => (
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
            {[
              { label: "Your name (optional)", value: name, set: setName, placeholder: "e.g. Amara" },
              { label: "Table number (optional)", value: tableNumber, set: setTableNumber, placeholder: "e.g. 4" },
            ].map((f) => (
              <div key={f.label}>
                <label style={{ fontSize: 12, color: "#6B6B8A", display: "block", marginBottom: 5 }}>{f.label}</label>
                <input value={f.value} onChange={(e) => f.set(e.target.value)}
                  placeholder={f.placeholder}
                  style={{ width: "100%", padding: "10px 14px", borderRadius: 10, border: "1px solid #EBEBF5", fontSize: 14, outline: "none", boxSizing: "border-box" }} />
              </div>
            ))}
            <button onClick={startChat} style={{ marginTop: "auto", padding: 13, borderRadius: 12, background: brand, color: "white", border: "none", fontSize: 15, fontWeight: 700, cursor: "pointer" }}>
              Start chatting →
            </button>
          </div>

        ) : tab === "chat" ? (
          /* Chat view */
          <>
            <div style={{ flex: 1, overflowY: "auto", padding: "16px", display: "flex", flexDirection: "column", gap: 10 }}>
              {messages.length === 0 && (
                <div style={{ textAlign: "center", color: "#A0A0BC", fontSize: 13, marginTop: 24 }}>Send a message to get started</div>
              )}
              {messages.map((msg) => (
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
              ))}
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
            <div style={{ flex: 1, overflowY: "auto", padding: "12px 14px" }}>
              {categories.map((cat) => (
                <div key={cat} style={{ marginBottom: 20 }}>
                  <div style={{ fontSize: 11, fontWeight: 700, color: "#A0A0BC", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 10 }}>{cat}</div>
                  {menuItems.filter((m) => (m.category ?? "Other") === cat).map((item) => {
                    const inCart = cart.find((c) => c.item.id === item.id);
                    const isSoldOut = item.status === "sold_out";
                    return (
                      <div key={item.id} style={{ display: "flex", gap: 10, marginBottom: 10, background: "#FAFAFA", borderRadius: 12, padding: 12, border: "1px solid #EBEBF5", opacity: isSoldOut ? 0.6 : 1 }}>
                        {item.image_url && (
                          <div style={{ position: "relative", flexShrink: 0 }}>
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
                        <button 
                          onClick={() => !isSoldOut && addToCart(item)} 
                          disabled={isSoldOut}
                          style={{
                            alignSelf: "center", width: 28, height: 28, borderRadius: "50%",
                            background: isSoldOut ? "#EAEAEA" : (inCart ? brand : brandLight),
                            color: isSoldOut ? "#A0A0A0" : (inCart ? "white" : brand),
                            border: "none", cursor: isSoldOut ? "not-allowed" : "pointer", fontSize: 18, fontWeight: 700,
                            display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
                          }}
                        >
                          +
                        </button>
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
                    <div key={c.item.id} style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: "#6B6B8A", marginBottom: 4 }}>
                      <span>{c.item.name} x{c.qty}</span>
                      <span>₦{(c.item.price * c.qty).toLocaleString()}</span>
                    </div>
                  ))}
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, fontWeight: 700, borderTop: "1px solid #EBEBF5", paddingTop: 8, marginTop: 4 }}>
                    <span>Total</span><span style={{ color: brand }}>₦{cartTotal.toLocaleString()}</span>
                  </div>
                </div>
                <button onClick={placeOrder} style={{ width: "100%", padding: "11px", borderRadius: 10, background: brand, color: "white", border: "none", fontSize: 14, fontWeight: 700, cursor: "pointer" }}>
                  Send order to staff →
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
