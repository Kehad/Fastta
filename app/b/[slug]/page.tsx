"use client";

import { useState, useEffect, useRef } from "react";
import { createClient } from "@/lib/supabase/client";

interface Message {
  id: string;
  sender: "customer" | "staff";
  body: string;
  created_at: string;
}

interface Props {
  params: { slug: string };
}

export default function CustomerChatPage({ params }: Props) {
  const [name, setName] = useState("");
  const [tableNumber, setTableNumber] = useState("");
  const [started, setStarted] = useState(false);
  const [conversationId, setConversationId] = useState<string | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [location, setLocation] = useState<{ name: string; businesses: { name: string } } | null>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const supabase = createClient();

  useEffect(() => {
    // Load location info
    supabase
      .from("locations")
      .select("name, businesses(name)")
      .eq("slug", params.slug)
      .single()
      .then(({ data }) => setLocation(data as any));

    // Restore session
    const token = sessionStorage.getItem(`fastta_token_${params.slug}`);
    if (token) {
      supabase
        .from("conversations")
        .select("id")
        .eq("session_token", token)
        .single()
        .then(({ data }) => {
          if (data) {
            setConversationId(data.id);
            setStarted(true);
          }
        });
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

    // Realtime
    const channel = supabase
      .channel(`customer_conv_${conversationId}`)
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "messages",
          filter: `conversation_id=eq.${conversationId}`,
        },
        (payload) => setMessages((prev) => [...prev, payload.new as Message])
      )
      .subscribe();

    return () => { supabase.removeChannel(channel); };
  }, [conversationId]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const startChat = async () => {
    const token = crypto.randomUUID();

    // Get location id
    const { data: loc } = await supabase
      .from("locations")
      .select("id")
      .eq("slug", params.slug)
      .single();

    if (!loc) return;

    const { data: conv } = await supabase
      .from("conversations")
      .insert({
        location_id: loc.id,
        customer_name: name.trim() || null,
        table_number: tableNumber.trim() || null,
        session_token: token,
        status: "open",
      })
      .select()
      .single();

    if (conv) {
      sessionStorage.setItem(`fastta_token_${params.slug}`, token);
      setConversationId(conv.id);
      setStarted(true);
    }
  };

  const sendMessage = async () => {
    if (!input.trim() || !conversationId) return;
    const body = input.trim();
    setInput("");

    await supabase.from("messages").insert({
      conversation_id: conversationId,
      sender: "customer",
      body,
    });

    await supabase
      .from("conversations")
      .update({ last_message_at: new Date().toISOString() })
      .eq("id", conversationId);
  };

  const bizName = (location as any)?.businesses?.name ?? "Us";
  const locName = location?.name ?? "";

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "var(--color-page-bg)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 16,
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: 420,
          background: "white",
          borderRadius: 20,
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
          height: "90vh",
          maxHeight: 700,
          boxShadow: "0 4px 32px rgba(123,97,255,0.10)",
        }}
      >
        {/* Header */}
        <div
          style={{
            padding: "18px 20px",
            background: "var(--color-brand)",
            color: "white",
            textAlign: "center",
          }}
        >
          <div style={{ fontSize: 17, fontWeight: 700 }}>{bizName}</div>
          {locName && (
            <div style={{ fontSize: 12, opacity: 0.85, marginTop: 3 }}>
              📍 {locName}
            </div>
          )}
        </div>

        {!started ? (
          /* Pre-chat form */
          <div style={{ padding: 24, display: "flex", flexDirection: "column", gap: 14, flex: 1 }}>
            <div
              style={{
                background: "var(--color-brand-light)",
                borderRadius: 12,
                padding: "14px 16px",
                fontSize: 13,
                color: "var(--color-brand)",
                lineHeight: 1.6,
              }}
            >
              👋 Hi! Chat with us directly — no app needed. Ask questions or request service.
            </div>

            <div>
              <label style={{ fontSize: 12, color: "var(--color-text-secondary)", display: "block", marginBottom: 5 }}>
                Your name (optional)
              </label>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Amara"
                style={{
                  width: "100%",
                  padding: "10px 14px",
                  borderRadius: 10,
                  border: "1px solid var(--color-border)",
                  fontSize: 14,
                  outline: "none",
                  color: "var(--color-text-primary)",
                }}
              />
            </div>

            <div>
              <label style={{ fontSize: 12, color: "var(--color-text-secondary)", display: "block", marginBottom: 5 }}>
                Table number (optional)
              </label>
              <input
                value={tableNumber}
                onChange={(e) => setTableNumber(e.target.value)}
                placeholder="e.g. 4"
                style={{
                  width: "100%",
                  padding: "10px 14px",
                  borderRadius: 10,
                  border: "1px solid var(--color-border)",
                  fontSize: 14,
                  outline: "none",
                  color: "var(--color-text-primary)",
                }}
              />
            </div>

            <button
              onClick={startChat}
              style={{
                marginTop: "auto",
                padding: "13px",
                borderRadius: 12,
                background: "var(--color-brand)",
                color: "white",
                border: "none",
                fontSize: 15,
                fontWeight: 700,
                cursor: "pointer",
              }}
            >
              Start chatting →
            </button>
          </div>
        ) : (
          /* Chat view */
          <>
            <div style={{ flex: 1, overflowY: "auto", padding: "20px 16px", display: "flex", flexDirection: "column", gap: 12 }}>
              {messages.length === 0 && (
                <div style={{ textAlign: "center", color: "var(--color-text-tertiary)", fontSize: 13, marginTop: 24 }}>
                  Send a message to get started
                </div>
              )}
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: msg.sender === "customer" ? "flex-end" : "flex-start",
                    gap: 3,
                  }}
                >
                  <div
                    style={{
                      maxWidth: "75%",
                      padding: "10px 14px",
                      borderRadius: 14,
                      borderBottomLeftRadius: msg.sender === "staff" ? 4 : 14,
                      borderBottomRightRadius: msg.sender === "customer" ? 4 : 14,
                      background: msg.sender === "customer" ? "var(--color-brand)" : "var(--color-bubble-in)",
                      color: msg.sender === "customer" ? "white" : "var(--color-bubble-text)",
                      fontSize: 14,
                      lineHeight: 1.55,
                    }}
                  >
                    {msg.body}
                  </div>
                  <span style={{ fontSize: 11, color: "var(--color-text-tertiary)" }}>
                    {msg.sender === "staff" ? `${bizName} · ` : ""}
                    {new Date(msg.created_at).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                  </span>
                </div>
              ))}
              <div ref={bottomRef} />
            </div>

            {/* Input */}
            <div
              style={{
                padding: "12px 16px",
                borderTop: "1px solid var(--color-border)",
                display: "flex",
                gap: 10,
                alignItems: "center",
              }}
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => { if (e.key === "Enter") sendMessage(); }}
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
                onClick={sendMessage}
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
        )}
      </div>
    </div>
  );
}
