"use client";

import { useContext, useState } from "react";
import { ChevronRight } from "lucide-react";
import { DataTable, Modal } from "@/components";
import { useManager } from "@manager/context/ManagerContext";
import { ManagerOrder } from "@manager/types";
import { ManagerSearch } from "./ManagerLayout";

const stages = {
  confirmed: {
    label: "New",
    action: "Accept order",
    next: "processing",
    style: "bg-[#EBF5FF] text-[#0084FF]",
  },
  processing: {
    label: "Processing",
    action: "Mark ready",
    next: "ready",
    style: "bg-[#FFF4DE] text-[#C58A20]",
  },
  ready: {
    label: "Ready",
    action: "Complete order",
    next: "completed",
    style: "bg-[#E9F7EF] text-[#169B61]",
  },
  completed: {
    label: "Completed",
    action: "",
    next: "completed",
    style: "bg-[#169B61] text-white",
  },
} as const;
export const money = (value: number) =>
  "₦" + value.toLocaleString("en-NG", { maximumFractionDigits: 2 });
const summary = (row: ManagerOrder) =>
  row.items.map((i) => i.quantity + " × " + i.name).join(", ");

export function OrdersTable({ compact = false }: { compact?: boolean }) {
  const { orders, updateOrderStatus, setOrders } = useManager();
  const search = useContext(ManagerSearch);
  const [filter, setFilter] = useState("");
  const [selected, setSelected] = useState("");
  const order = orders.find((row) => row.id === selected);
  const rows = orders.filter(
    (row) =>
      (!filter || row.status === filter) &&
      [
        row.id,
        row.tableNumber,
        row.waiter,
        row.orderType,
        summary(row),
        stages[row.status].label,
      ]
        .join(" ")
        .toLowerCase()
        .includes(search)
  );
  function advance(row: ManagerOrder) {
    updateOrderStatus(row.id, stages[row.status].next);
    setSelected("");
  }
  return (
    <section className="overflow-hidden rounded-lg border border-[#EDF0F4] bg-white">
      <div className="flex h-[50px] items-center justify-between gap-2 px-4">
        <h2 className="font-extrabold text-[#344054]">
          Live orders ({rows.length})
        </h2>
        <select
          aria-label="Order status"
          className="bg-white text-xs text-[#667085]"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="">All statuses</option>
          {Object.entries(stages).map(([key, s]) => (
            <option key={key} value={key}>
              {s.label}
            </option>
          ))}
        </select>
      </div>
      <DataTable
        key={JSON.stringify([filter, search])}
        label="Orders"
        rows={rows}
        pageSize={compact ? 6 : 12}
        tableClassName={compact ? "min-w-[620px]" : "min-w-[720px]"}
        headerClassName="bg-[#FAFBFC] text-[14px] font-bold text-[#98A2B3]"
        rowClassName="h-[54px] text-[#667085]"
        rowKey={(r) => r.id}
        columns={[
          {
            header: "Order",
            className: "whitespace-nowrap",
            cell: (r) => (
              <button
                className="text-left hover:underline"
                onClick={() => setSelected(r.id)}
              >
                <strong className="text-[16px] font-black text-[#344054]">
                  {r.id}
                </strong>
                <span className="block text-[13px] text-[#98A2B3]">
                  {r.createdAt.includes("T")
                    ? new Date(r.createdAt).toLocaleString("en-GB", {
                        dateStyle: "short",
                        timeStyle: "short",
                      })
                    : r.createdAt}
                </span>
              </button>
            ),
          },
          {
            header: "Items",
            cell: (r) => (
              <p
                className="max-w-[180px] min-w-[100px] truncate text-[16px] font-medium"
                title={summary(r)}
              >
                {summary(r)}
              </p>
            ),
          },
          {
            header: "Type",
            cell: (r) => (
              <span className="whitespace-nowrap rounded-full bg-[#F2F4F7] px-2 py-1 capitalize">
                <span className="mr-1 inline-block h-2 w-2 rounded-sm border border-[#98A2B3]" />
                {r.orderType}
              </span>
            ),
          },
          {
            header: "Total",
            cell: (r) => (
              <strong className="text-base font-black text-[#344054]">
                {money(r.total)}
              </strong>
            ),
          },
          {
            header: "Status",
            cell: (r) => (
              <button
                disabled={r.status === "completed"}
                onClick={() => setSelected(r.id)}
                className={`whitespace-nowrap rounded-md px-2 py-1 font-bold ${
                  r.status === "confirmed" && !r.waiter
                    ? "bg-[#0084FF] text-white"
                    : stages[r.status].style
                }`}
              >
                {r.status === "confirmed" && !r.waiter
                  ? "Accept Order"
                  : stages[r.status].label}
              </button>
            ),
          },
          {
            header: compact ? "Staff" : "Waiter",
            cell: (r) =>
              r.waiter && (
                <div className="flex items-center gap-1 text-lg">
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#DDEBFB] text-[#0084FF]">
                    {r.waiter[0]}
                  </span>
                  {r.waiter}
                </div>
              ),
          },
          {
            header: "",
            cell: (r) => (
              <button
                aria-label={"View " + r.id}
                onClick={() => setSelected(r.id)}
                className="p-2"
              >
                <ChevronRight className="h-3 w-3 text-[#98A2B3]" />
              </button>
            ),
          },
        ]}
      />
      {order && (
        <Modal
          isOpen
          onClose={() => setSelected("")}
          className="max-h-[85vh] overflow-auto bg-white"
        >
          <div className="flex justify-between">
            <h2 className="text-lg font-bold">{order.id}</h2>
            <button onClick={() => setSelected("")}>Close</button>
          </div>
          <p className="mt-2 text-sm capitalize">
            {order.orderType} · {order.tableNumber && order.tableNumber + " · "}
            {order.waiter && order.waiter + " · "} {stages[order.status].label}
          </p>
          <ul className="my-4 divide-y border-y">
            {order.items.map((item, i) => (
              <li className="py-2" key={i}>
                {item.quantity} × {item.name}
                <small className="block">{item.notes}</small>
              </li>
            ))}
          </ul>
          <strong>Total {money(order.total)}</strong>
          {order.status !== "completed" && (
            <>
              <form
                className="my-4 flex gap-2"
                onSubmit={(e) => {
                  e.preventDefault();
                  const waiter = String(
                    new FormData(e.currentTarget).get("waiter")
                  ).trim();
                  setOrders(
                    orders.map((r) =>
                      r.id === order.id ? { ...r, waiter } : r
                    )
                  );
                }}
              >
                <input
                  className="min-w-0 flex-1 rounded-lg border p-2"
                  aria-label="Waiter name"
                  name="waiter"
                  defaultValue={order.waiter}
                  placeholder="Waiter name"
                />
                <button className="text-blue-700">Save waiter</button>
              </form>
              <button
                className="w-full rounded-lg bg-blue-600 p-3 font-bold text-white"
                onClick={() => advance(order)}
              >
                {stages[order.status].action}
              </button>
            </>
          )}
        </Modal>
      )}
    </section>
  );
}
