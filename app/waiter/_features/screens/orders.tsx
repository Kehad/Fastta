"use client";

import React, { useMemo, useState } from "react";
import { Search, SlidersHorizontal, UtensilsCrossed } from "lucide-react";
import { useRouter } from "next/navigation";
import Header from "@waiter/components/header";
import { useWaiter, WaiterContextType } from "@waiter/context/WaiterContext";
import { WaiterOrder } from "@waiter/types";

type OrderFilter = "new" | "done" | "delivered";

const FILTERS: { label: string; value: OrderFilter }[] = [
  { label: "New orders", value: "new" },
  { label: "Done", value: "done" },
  { label: "Delivered", value: "delivered" },
];

export default function WaiterAssignedOrdersPage(): React.ReactElement {
  const router = useRouter();
  const { orders, updateOrderStatus }: WaiterContextType = useWaiter();
  const [filter, setFilter] = useState<OrderFilter>("new");
  const [query, setQuery] = useState("");

  const visibleOrders: WaiterOrder[] = useMemo((): WaiterOrder[] => {
    const matchesFilter = (order: WaiterOrder): boolean => {
      if (filter === "new")
        return (
          order.status === "new" ||
          order.status === "accepted" ||
          order.status === "processing"
        );
      if (filter === "done") return order.status === "ready";
      return order.status === "served";
    };

    const normalizedQuery = query.trim().toLowerCase();
    return orders.filter((order: WaiterOrder): boolean => {
      if (!matchesFilter(order)) return false;
      if (!normalizedQuery) return true;
      return `${order.deliveryCode} ${order.tableNumber} ${order.customerName ?? ""}`
        .toLowerCase()
        .includes(normalizedQuery);
    });
  }, [filter, orders, query]);

  const completedCount =
    orders.filter((order) => order.status === "served").length || 24;
  const queuedCount =
    orders.filter((order) => order.status !== "served").length || 6;

  return (
    <div className="min-h-full px-3 pt-3 pb-4">
      

      <Header query={query} setQuery={setQuery} />

      <div className="mb-3 grid grid-cols-2 gap-3">
        <article className="relative h-24 overflow-hidden rounded-xl bg-[#0084ff] px-4 py-3 text-white">
          <UtensilsCrossed className="absolute right-3 top-3 h-5 w-5 text-white/70" />
          <div className="mt-7">
            <p className="text-2xl font-black leading-none">{queuedCount}</p>
            <p className="mt-1 text-[10px] font-semibold text-white/80">
              In queue
            </p>
          </div>
        </article>
        <article className="relative h-24 overflow-hidden rounded-xl bg-[#e13b78] px-4 py-3 text-white">
          <UtensilsCrossed className="absolute right-3 top-3 h-5 w-5 text-white/70" />
          <div className="mt-7">
            <p className="text-2xl font-black leading-none">{completedCount}</p>
            <p className="mt-1 text-[10px] font-semibold text-white/80">
              Order Completed
            </p>
          </div>
        </article>
      </div>

      <div className="mb-3 flex gap-2">
        {FILTERS.map((item) => (
          <button
            key={item.value}
            type="button"
            onClick={() => setFilter(item.value)}
            className={`h-8 rounded-full px-3 text-[11px] font-bold ${
              filter === item.value
                ? "bg-[#dceafa] text-primary"
                : "border border-brand-border/70 bg-surface text-ink-muted"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="space-y-2">
        {visibleOrders.map((order) => (
          <article
            key={order.id}
            className="rounded-lg bg-surface px-3 py-3 shadow-[0_1px_2px_rgba(15,23,42,0.04)]"
          >
            <div className="mb-2 flex items-start justify-between">
              <div className="flex items-center gap-2 text-[10px]">
                <span className="font-bold text-ink">
                  #{order.deliveryCode}
                </span>
                <span className="rounded-full bg-[#eef5ff] px-2 py-1 font-bold text-[#5a77aa]">
                  {order.status === "new" ? "New orders" : order.status}
                </span>
              </div>
              <span className="text-[9px] font-semibold text-ink-muted">
                {order.createdAt}
              </span>
            </div>

            <div className="flex items-end justify-between gap-3">
              <div className="min-w-0">
                <p className="text-[13px] font-extrabold text-ink">
                  {order.tableNumber}
                </p>
                <p className="mt-1 truncate text-[10px] text-ink-secondary">
                  {order.items
                    .map((item) => `${item.quantity}x ${item.name}`)
                    .join("; ")}
                </p>
                {order.orderType === "delivery" && (
                  <p className="mt-1 text-[10px] text-[#cf3a73]">
                    Call me when ready 09035704179
                  </p>
                )}
                {order.orderType === "takeaway" && (
                  <p className="mt-1 text-[10px] text-[#3b78b8]">Take-away</p>
                )}
              </div>
              <div className="flex flex-col items-end gap-2">
                {order.status !== "served" ? (
                  <button
                    type="button"
                    onClick={() =>
                      router.push(
                        `/waiter/orders/${encodeURIComponent(order.id)}`,
                      )
                    }
                    className="h-8 min-w-[82px] rounded-lg bg-primary px-3 text-[10px] font-bold text-white"
                  >
                    View order
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() =>
                      router.push(
                        `/waiter/orders/${encodeURIComponent(order.id)}`,
                      )
                    }
                    className="h-8 min-w-[82px] rounded-lg bg-primary-light px-3 text-[10px] font-bold text-primary"
                  >
                    View order
                  </button>
                )}
                <p className="text-[12px] font-black text-ink">
                  ₦{order.total.toLocaleString()}
                </p>
              </div>
            </div>
          </article>
        ))}

        {visibleOrders.length === 0 && (
          <div className="rounded-lg bg-surface p-8 text-center text-xs text-ink-muted">
            No orders in this section
          </div>
        )}
      </div>
    </div>
  );
}
