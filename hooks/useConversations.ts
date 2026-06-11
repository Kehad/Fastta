"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";

export interface Conversation {
  id: string;
  location_id: string;
  customer_name: string | null;
  table_number: string | null;
  session_token: string;
  status: "open" | "resolved";
  created_at: string;
  last_message_at: string;
  locations?: { name: string; businesses?: { name: string } };
  latestMessage?: string;
}

export function useConversations(businessId: string | null) {
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const supabase = createClient();

  useEffect(() => {
    if (!businessId) return;

    const load = async () => {
      const { data } = await supabase
        .from("conversations")
        .select(`*, locations(name, business_id)`)
        .eq("locations.business_id", businessId)
        .order("last_message_at", { ascending: false });
      setConversations(data ?? []);
    };

    load();

    const channel = supabase
      .channel(`conversations:${businessId}`)
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "conversations" },
        () => load()
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [businessId]);

  return { conversations, setConversations };
}
