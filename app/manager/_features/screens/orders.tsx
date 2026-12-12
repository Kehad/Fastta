"use client";

import React, { useMemo, useState } from "react";
import { useManager, ManagerContextType } from "@manager/context/ManagerContext";
import {
  ManagerOrder,
  ManagerOrderStatus,
} from "@manager/types";

type OrderFilter = "all" | ManagerOrderStatus;

const FILTERS: { label: string; value: OrderFilter }[] = [
  { label: "All", value: "all" },
  { label: "Confirmed", value: "confirmed" },
  { label: "Processing", value: "processing" },
  { label: "Ready", value: "ready" },
  { label: "Completed", value: "completed" },
];

export default function ManagerOrdersPage(): React.ReactElement {
  const { orders, updateOrderStatus }: ManagerContextType = useManager();
  const [filter, setFilter] = useState<OrderFilter>("all");
  const [search, setSearch] = useState<string>("");

  const visibleOrders: ManagerOrder[] = useMemo((): ManagerOrder[] => {
    const query: string = search.trim().toLowerCase();
    return orders.filter((order: ManagerOrder): boolean => {
      const matchesFilter: boolean =
        filter === "all" || order.status === filter;
      const matchesSearch: boolean =
        query === "" ||
        order.deliveryCode.toLowerCase().includes(query) ||
        order.id.toLowerCase().includes(query) ||
        (order.tableNumber?.toLowerCase().includes(query) ?? false);
      return matchesFilter && matchesSearch;
    });
  }, [filter, orders, search]);

  return (
      <div className="space-y-5">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-lg font-bold text-gray-900">Incoming orders</h2>
            <p className="text-xs text-gray-500 mt-1">
              {visibleOrders.length} order{visibleOrders.length === 1 ? "" : "s"}
            </p>
          </div>
          <input
            type="search"
            value={search}
            onChange={(event: React.ChangeEvent<HTMLInputElement>): void =>
              setSearch(event.target.value)
            }
            placeholder="Search code or table..."
            className="h-10 w-full md:w-72 rounded-xl border border-gray-200 bg-white px-3 text-sm outline-none focus:border-[#0084FF]"
          />
        </div>

        <div className="flex gap-2 overflow-x-auto no-scrollbar">
          {FILTERS.map(
            (item: { label: string; value: OrderFilter }): React.ReactElement => (
              <button
                key={item.value}
                type="button"
                onClick={(): void => setFilter(item.value)}
                className={`whitespace-nowrap rounded-full px-3 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                  filter === item.value
                    ? "bg-[#0084FF] text-white"
                    : "border border-gray-200 bg-white text-gray-600 hover:bg-gray-50"
                }`}
              >
                {item.label}
              </button>
            ),
          )}
        </div>

        {visibleOrders.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-gray-300 bg-white p-10 text-center">
            <p className="text-sm font-semibold text-gray-900">No orders found</p>
            <p className="mt-1 text-xs text-gray-500">
              Try a different search or status filter.
            </p>
          </div>
        ) : (
          <div className="grid gap-4 lg:grid-cols-2">
            {visibleOrders.map(
              (order: ManagerOrder): React.ReactElement => (
                <article
                  key={order.id}
                  className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-lg font-black text-[#0084FF]">
                        #{order.deliveryCode}
                      </p>
                      <p className="mt-1 text-xs text-gray-500">
                        {order.tableNumber || order.orderType} · {order.createdAt}
                      </p>
                    </div>
                    <span className="rounded-full bg-amber-50 px-2.5 py-1 text-[11px] font-bold capitalize text-amber-700">
                      {order.status}
                    </span>
                  </div>

                  <div className="mt-4 space-y-2 border-y border-gray-100 py-3">
                    {order.items.map(
                      (item, index): React.ReactElement => (
                        <div
                          key={`${item.name}-${index}`}
                          className="flex items-center justify-between gap-3 text-xs"
                        >
                          <span className="text-gray-700">
                            {item.quantity}x {item.name}
                          </span>
                          <span className="font-semibold text-gray-900">
                            ₦{(item.price * item.quantity).toLocaleString()}
                          </span>
                        </div>
                      ),
                    )}
                  </div>

                  <div className="mt-3 flex items-center justify-between gap-3">
                    <p className="text-sm font-bold text-gray-900">
                      ₦{order.total.toLocaleString()}
                    </p>
                    <select
                      value={order.status}
                      onChange={(event: React.ChangeEvent<HTMLSelectElement>): void =>
                        updateOrderStatus(
                          order.id,
                          event.target.value as ManagerOrderStatus,
                        )
                      }
                      className="h-9 rounded-lg border border-gray-200 bg-white px-2 text-xs font-semibold text-gray-700 outline-none focus:border-[#0084FF]"
                      aria-label={`Update status for order ${order.deliveryCode}`}
                    >
                      <option value="confirmed">Confirmed</option>
                      <option value="processing">Processing</option>
                      <option value="ready">Ready</option>
                      <option value="completed">Completed</option>
                    </select>
                  </div>
                </article>
              ),
            )}
          </div>
        )}
      </div>
  );
}
