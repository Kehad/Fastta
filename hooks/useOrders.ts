import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";

export interface Order {
  id: string;
  queue_number: number;
  conversation_id: string;
  business_id: string;
  staff_id?: string | null;
  location_id?: string | null;
  accepted_at?: string | null;
  description: string;
  total_amount: number;
  payment_status: "awaiting_payment" | "pending" | "confirmed" | "rejected";
  order_status: "created" | "processing" | "ready" | "completed";
  created_at: string;
}

export function useOrders(conversationId: string | null) {
  const [orders, setOrders] = useState<Order[]>([]);
  const supabase = createClient();

  useEffect(() => {
    if (!conversationId) {
      setOrders([]);
      return;
    }

    supabase
      .from("orders")
      .select("*")
      .eq("conversation_id", conversationId)
      .order("created_at", { ascending: true })
      .then(({ data, error }) => {
        if (!error && data) {
          setOrders(data as Order[]);
        }
      });

    const channel = supabase
      .channel(`orders:${conversationId}`)
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "orders", filter: `conversation_id=eq.${conversationId}` },
        (payload) => {
          if (payload.eventType === "INSERT") {
            setOrders((prev) => [...prev, payload.new as Order]);
          } else if (payload.eventType === "UPDATE") {
            setOrders((prev) =>
              prev.map((o) => (o.id === payload.new.id ? (payload.new as Order) : o))
            );
          } else if (payload.eventType === "DELETE") {
            setOrders((prev) => prev.filter((o) => o.id !== payload.old.id));
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [conversationId]);

  return { orders };
}
