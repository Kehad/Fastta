"use client";

import React from "react";
import { useManager, ManagerContextType } from "@manager/context/ManagerContext";
import { ManagerOrder } from "@manager/types";
import { ArrowUpRight, ChevronRight, Ellipsis, MoreHorizontal } from "lucide-react";

export default function ManagerDashboardPage(): React.ReactElement {
  const { stats, orders }: ManagerContextType = useManager();

  const kpis = [
    { label: "Revenue", value: "₦124,000", trend: "-5.2%", positive: false },
    { label: "Total orders", value: "420", trend: "", positive: true },
    { label: "Avg order value", value: "₦3125", trend: "", positive: true },
    { label: "Order Completion rate", value: "96.0%", trend: "", positive: true },
  ];

  const statuses: Record<string, { label: string; color: string }> = {
    confirmed: { label: "In Prep", color: "bg-[#FDECEC] text-[#D95C5C]" },
    processing: { label: "Processing", color: "bg-[#FFF6DA] text-[#C49A32]" },
    ready: { label: "Ready", color: "bg-[#EAF8F1] text-[#1B9A66]" },
    completed: { label: "Completed", color: "bg-[#EBF5FF] text-[#0084FF]" },
  };

  return (
    <div className="grid gap-4 md:grid-cols-[minmax(0,1fr)_260px]">
      <div className="min-w-0 space-y-4">
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {kpis.map((kpi) => (
            <div key={kpi.label} className="min-h-[96px] rounded-lg border border-[#EDF0F4] bg-white p-4">
              <div className="flex items-start justify-between">
                <p className="text-[10px] font-bold text-[#667085]">{kpi.label}</p>
                <Ellipsis className="h-4 w-4 text-[#B2BAC7]" />
              </div>
              <p className="mt-3 text-[17px] font-black tracking-tight text-[#202A3A]">{kpi.value}</p>
              <div className="mt-3 flex items-center justify-between text-[8px]">
                {kpi.trend ? (
                  <span className={`flex items-center font-bold ${kpi.positive ? "text-[#16A36A]" : "text-[#DB5A5A]"}`}>
                    {kpi.positive ? <ArrowUpRight className="h-3 w-3" /> : null}{kpi.trend}
                  </span>
                ) : <span />}
                <span className="text-[#98A2B3]">Today⌄</span>
              </div>
            </div>
          ))}
        </div>

        <section className="overflow-hidden rounded-lg border border-[#EDF0F4] bg-white">
          <div className="flex h-[50px] items-center px-4">
            <h2 className="text-[11px] font-extrabold text-[#344054]">Live orders (14)</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[620px] text-left">
              <thead className="bg-[#FAFBFC] text-[9px] font-bold text-[#98A2B3]">
                <tr><th className="h-9 px-4">Order</th><th>Items</th><th>Type</th><th>Total</th><th>Status</th><th>Staff</th><th className="w-7"></th></tr>
              </thead>
              <tbody className="divide-y divide-[#F0F2F5]">
                {[
                  ["FT - 1462", "Amala, Egusi, 2 chicken, 2 eggs and f...", "Dine-in", "₦6,600", "New", "A Adaji", "blue"],
                  ["FT - 8212", "Jollof rice, Dodo Sauce & Fish", "Delivery", "₦7,200", "New", "O Ose", "blue"],
                  ["FT - 8212", "Jollof rice, Dodo Sauce & Fish", "Delivery", "₦7,200", "Accept Order", "", "primary"],
                  ["FT - 8218", "White Rice and Stew", "Dine-in", "₦4,500", "Processing", "E Ed...", "amber"],
                  ["FT - 1312", "Chinese rice and Chicken, Fanta", "Dine-in", "₦5,800", "Ready", "A Ayo", "green"],
                  ["FT - 1990", "Eba, Egusi, Meat and Chivita", "Delivery", "₦6,200", "Completed", "F Femi", "completed"],
                ].map((row, index) => {
                  const [order, items, type, price, status, staff, tone] = row;
                  const statusClass = tone === "primary" ? "bg-[#0084FF] text-white" : tone === "amber" ? "bg-[#FFF4DE] text-[#C58A20]" : tone === "green" ? "bg-[#E9F7EF] text-[#169B61]" : tone === "completed" ? "bg-[#169B61] text-white" : "bg-[#EBF5FF] text-[#0084FF]";
                  return (
                    <tr key={`${order}-${index}`} className="h-[54px] text-[9px] text-[#667085]">
                      <td className="px-4"><p className="font-black text-[#344054]">{order}</p><p className="mt-1 text-[8px] text-[#98A2B3]">{index === 0 ? "10 min ago" : "2 min ago"}</p></td>
                      <td className="max-w-[170px] truncate pr-3 font-medium text-[#667085]">{items}</td>
                      <td><span className="inline-flex items-center gap-1 rounded-full bg-[#F2F4F7] px-2 py-1"><span className="h-2 w-2 rounded-sm border border-[#98A2B3]" />{type}</span></td>
                      <td className="font-black text-[#344054]">{price}</td>
                      <td><span className={`inline-flex min-h-6 items-center rounded-md px-2 font-bold ${statusClass}`}>{status}</span></td>
                      <td>{staff ? <div className="flex items-center gap-1"><span className="grid h-5 w-5 place-items-center rounded-full bg-[#DDEBFB] text-[8px] font-bold text-[#0084FF]">{staff.slice(0, 1)}</span><span>{staff.slice(2)}</span></div> : null}</td>
                      <td><ChevronRight className="h-3 w-3 text-[#98A2B3]" /></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <div className="flex h-10 items-center justify-between border-t border-[#F0F2F5] px-4 text-[8px] text-[#98A2B3]"><span>Page 1 of 12</span><div className="flex items-center gap-4"><span>‹</span><span>›</span></div></div>
        </section>
      </div>

      <aside className="space-y-4">
        <section className="overflow-hidden rounded-lg border border-[#EDF0F4] bg-white p-4">
          <h2 className="text-[11px] font-extrabold text-[#344054]">Quick actions</h2>
          <div className="mt-3 space-y-2 rounded-lg bg-[#155A99] p-2">
            {[
              ["Update Menu", "Add food items & prices of your food items"],
              ["Invite Staff", "Click here to invite new staff to your restaurant"],
              ["Manage QR code", "View and print qr codes for tables and your restaurant"],
            ].map(([title, description]) => (
              <button key={title} type="button" className="block w-full rounded-md bg-white px-3 py-2.5 text-left">
                <span className="block text-[9px] font-extrabold text-[#344054]">{title}</span>
                <span className="mt-1 block truncate text-[7px] text-[#98A2B3]">{description}</span>
              </button>
            ))}
          </div>
        </section>

        <section className="rounded-lg border border-[#EDF0F4] bg-white p-4">
          <div className="flex items-center justify-between"><h2 className="text-[11px] font-extrabold text-[#344054]">Best sellers</h2><span className="text-[8px] text-[#98A2B3]">Today⌄</span></div>
          <div className="mt-3 space-y-3">
            {[
              ["Jollof Rice & Chicken", "230 orders", "₦228k", "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=80&q=80"],
              ["White Rice and Stew", "214 orders", "₦214k", "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=80&q=80"],
              ["Semovita", "460 orders", "₦48k", "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=80&q=80"],
              ["Amala", "765 orders", "₦78,5k", "https://images.unsplash.com/photo-1541832676-9b763b0239ab?auto=format&fit=crop&w=80&q=80"],
              ["Chinese rice & Turkey", "110 orders", "₦68k", "https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=80&q=80"],
            ].map(([name, count, price, image], index) => (
              <div key={name} className="flex items-center gap-2">
                <span className="w-3 text-[9px] font-bold text-[#98A2B3]">0{index + 1}</span>
                <div className="h-9 w-9 overflow-hidden rounded-md bg-[#F2F4F7]"><img src={image} alt="" className="h-full w-full object-cover" /></div>
                <div className="min-w-0 flex-1"><p className="truncate text-[9px] font-bold text-[#344054]">{name}</p><p className="mt-1 text-[7px] text-[#98A2B3]">{count}</p></div>
                <span className="text-[9px] font-black text-[#344054]">{price}</span>
              </div>
            ))}
          </div>
        </section>
      </aside>
    </div>
  );
}
