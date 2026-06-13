import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { Order } from "./useOrders";

export interface DashboardOrder extends Order {
  conversations: {
    table_number: string | null;
    customer_name: string | null;
  } | null;
}

export function useAllOrders(businessId: string | null) {
  const [orders, setOrders] = useState<DashboardOrder[]>([]);
  const supabase = createClient();

  useEffect(() => {
    if (!businessId) {
      setOrders([]);
      return;
    }

    // Fetch initial orders
    supabase
      .from("orders")
      .select("*, conversations(table_number, customer_name)")
      .eq("business_id", businessId)
      .order("created_at", { ascending: false })
      .then(({ data, error }) => {
        if (!error && data) {
          setOrders(data as unknown as DashboardOrder[]);
        }
      });

    // Realtime subscription
    // Note: Supabase realtime doesn't support joined tables out-of-the-box.
    // For simplicity, we just refetch the specific order when it updates or is inserted.
    const channel = supabase
      .channel(`business_orders:${businessId}`)
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "orders", filter: `business_id=eq.${businessId}` },
        async (payload) => {
          if (payload.eventType === "DELETE") {
            setOrders((prev) => prev.filter((o) => o.id !== payload.old.id));
          } else {
            // Fetch the joined data for the new/updated order
            const { data } = await supabase
              .from("orders")
              .select("*, conversations(table_number, customer_name)")
              .eq("id", payload.new.id)
              .single();
            
            if (data) {
              const newOrder = data as unknown as DashboardOrder;
              if (payload.eventType === "INSERT") {
                setOrders((prev) => [newOrder, ...prev]);
              } else if (payload.eventType === "UPDATE") {
                setOrders((prev) => prev.map((o) => o.id === newOrder.id ? newOrder : o));
              }
            }
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [businessId]);

  return { orders };
}
