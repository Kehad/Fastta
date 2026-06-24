"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";

export interface Conversation {
  id: string;
  customer_name: string | null;
  table_number: string | null;
  status: "open" | "resolved";
  created_at: string;
  last_message_at: string;
  location_id: string;
  locations?: {
    name: string;
    business_id: string;
  } | null;
}

export function useConversations(contextId: string | null, contextType: "org" | "branch" = "branch") {
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const supabase = createClient();

  useEffect(() => {
    if (!contextId) {
      setConversations([]);
      return;
    }

    const fetchConvos = async () => {
      let query = supabase
        .from("conversations")
        .select(`*, locations!inner(name, business_id)`)
        .order("last_message_at", { ascending: false });

      if (contextType === "org") {
        query = query.eq("locations.business_id", contextId);
      } else {
        query = query.eq("location_id", contextId);
      }

      const { data, error } = await query;
      if (!error && data) {
        setConversations(data as unknown as Conversation[]);
      }
    };

    fetchConvos();

    // Note: Supabase realtime filters on joined tables are not supported directly in the channel config
    // We listen to all conversations if org (not ideal for massive scale but fine for now), 
    // or specifically location_id if branch.
    
    let filterStr = undefined;
    if (contextType === "branch") {
      filterStr = `location_id=eq.${contextId}`;
    }

    const channel = supabase
      .channel(`conversations:${contextId}`)
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "conversations", filter: filterStr },
        async (payload) => {
          // Re-fetch everything on change for simplicity, or we could handle individual events
          fetchConvos();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [contextId, contextType]);

  return { conversations, setConversations };
}
