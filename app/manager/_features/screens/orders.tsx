"use client";

import React from "react";
import { ChevronRight } from "lucide-react";

interface OrdersRow {
  order: string;
  items: string;
  type: "Dine-in" | "Delivery";
  total: string;
  status: "New" | "Accept Order" | "Processing" | "Ready" | "Completed";
  waiter: string;
  waiterName: string;
  waiterTone: "blue" | "amber" | "green" | "purple";
}

export default function ManagerOrdersPage(): React.ReactElement {
  const rows: OrdersRow[] = [
    { order: "FT - 1462", items: "Amala, Egusi, 2 chicken, 2 eggs and f...", type: "Dine-in", total: "₦6,600", status: "New", waiter: "A", waiterName: "Adaji", waiterTone: "blue" },
    { order: "FT - 8212", items: "Jollof rice, Dodo Sauce & Fish", type: "Delivery", total: "₦7,200", status: "New", waiter: "O", waiterName: "Ose", waiterTone: "purple" },
    { order: "FT - 8212", items: "Jollof rice, Dodo Sauce & Fish", type: "Delivery", total: "₦7,200", status: "Accept Order", waiter: "", waiterName: "", waiterTone: "blue" },
    { order: "FT - 8218", items: "White Rice and Stew", type: "Dine-in", total: "₦4,500", status: "Processing", waiter: "E", waiterName: "Ed...", waiterTone: "amber" },
    { order: "FT - 1312", items: "Chinese rice and Chicken, Fanta", type: "Dine-in", total: "₦5,800", status: "Ready", waiter: "A", waiterName: "Ayo", waiterTone: "blue" },
    { order: "FT - 1990", items: "Eba, Egusi, Meat and Chivita", type: "Dine-in", total: "₦6,200", status: "Completed", waiter: "F", waiterName: "Femi", waiterTone: "green" },
    { order: "FT - 1990", items: "Eba, Egusi, Meat and Chivita", type: "Dine-in", total: "₦6,200", status: "Completed", waiter: "F", waiterName: "Femi", waiterTone: "green" },
    { order: "FT - 1990", items: "Eba, Egusi, Meat and Chivita", type: "Dine-in", total: "₦6,200", status: "Completed", waiter: "F", waiterName: "Femi", waiterTone: "green" },
    { order: "FT - 1990", items: "Eba, Egusi, Meat and Chivita", type: "Dine-in", total: "₦6,200", status: "Completed", waiter: "F", waiterName: "Femi", waiterTone: "green" },
    { order: "FT - 1990", items: "Eba, Egusi, Meat and Chivita", type: "Dine-in", total: "₦6,200", status: "Completed", waiter: "F", waiterName: "Femi", waiterTone: "green" },
    { order: "FT - 1990", items: "Eba, Egusi, Meat and Chivita", type: "Dine-in", total: "₦6,200", status: "Completed", waiter: "F", waiterName: "Femi", waiterTone: "green" },
    { order: "FT - 1990", items: "Eba, Egusi, Meat and Chivita", type: "Dine-in", total: "₦6,200", status: "Completed", waiter: "F", waiterName: "Femi", waiterTone: "green" },
  ];

  const statusClass = (status: OrdersRow["status"]): string => {
    if (status === "Accept Order") return "bg-[#0084FF] text-white";
    if (status === "Processing") return "bg-[#FFF4DE] text-[#C58A20]";
    if (status === "Ready") return "bg-[#E9F7EF] text-[#169B61]";
    if (status === "Completed") return "bg-[#169B61] text-white";
    return "bg-[#EBF5FF] text-[#0084FF]";
  };

  const waiterClass = (tone: OrdersRow["waiterTone"]): string => {
    if (tone === "amber") return "bg-[#FFF0CF] text-[#A66D12]";
    if (tone === "green") return "bg-[#DDF4E8] text-[#16855C]";
    if (tone === "purple") return "bg-[#EFEAFB] text-[#7256B7]";
    return "bg-[#DDEBFB] text-[#0084FF]";
  };

  return (
    <section className="overflow-hidden rounded-lg border border-[#EDF0F4] bg-white">
      <div className="flex h-[50px] items-center px-4">
        <h1 className="text-[11px] font-extrabold text-[#344054]">Live orders (14)</h1>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[720px] text-left">
          <thead className="bg-[#FAFBFC] text-[9px] font-bold text-[#98A2B3]">
            <tr>
              <th className="h-9 px-4">Order</th>
              <th>Items</th>
              <th>Type</th>
              <th>Total</th>
              <th>Status</th>
              <th>Waiter</th>
              <th className="w-7"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F0F2F5]">
            {rows.map((row: OrdersRow, index: number): React.ReactElement => (
              <tr key={`${row.order}-${index}`} className="h-[54px] text-[9px] text-[#667085]">
                <td className="px-4">
                  <p className="font-black text-[#344054]">{row.order}</p>
                  <p className="mt-1 text-[8px] text-[#98A2B3]">{index === 0 ? "10 min ago" : "2 min ago"}</p>
                </td>
                <td className="max-w-[220px] truncate pr-3 font-medium">{row.items}</td>
                <td>
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#F2F4F7] px-2 py-1">
                    <span className="h-2 w-2 rounded-sm border border-[#98A2B3]" />
                    {row.type}
                  </span>
                </td>
                <td className="font-black text-[#344054]">{row.total}</td>
                <td>
                  <span className={`inline-flex min-h-6 items-center rounded-md px-2 font-bold ${statusClass(row.status)}`}>
                    {row.status}
                  </span>
                </td>
                <td>
                  {row.waiter ? (
                    <div className="flex items-center gap-1">
                      <span className={`grid h-5 w-5 place-items-center rounded-full text-[8px] font-bold ${waiterClass(row.waiterTone)}`}>{row.waiter}</span>
                      <span>{row.waiterName}</span>
                    </div>
                  ) : null}
                </td>
                <td><ChevronRight className="h-3 w-3 text-[#98A2B3]" /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="flex h-10 items-center justify-between border-t border-[#F0F2F5] px-4 text-[8px] text-[#98A2B3]">
        <span>Page 1 of 12</span>
        <div className="flex items-center gap-4"><span>‹</span><span>›</span></div>
      </div>
    </section>
  );
}
