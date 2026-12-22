"use client";

import { Ellipsis } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { useSelector } from "react-redux";
import { RootState } from "@/store";
import { useManager } from "@manager/context/ManagerContext";
import { money, OrdersTable } from "@manager/components/OrdersTable";
import { MANAGER_ROUTES } from "@manager/lib/routes";

export default function ManagerDashboardPage() {
  const { orders } = useManager();
  const menu = useSelector((state: RootState) => state.manager.catalog.items);
  const [period, setPeriod] = useState("Today");
  const today = new Date().toDateString();
  const shown = orders.filter(
    (o) =>
      period === "All time" ||
      o.createdAt.endsWith("ago") ||
      new Date(o.createdAt).toDateString() === today,
  );
  const completed = shown.filter((o) => o.status === "completed");
  const revenue = completed.reduce((sum, o) => sum + o.total, 0);
  const kpis = [
    ["Revenue", money(revenue)],
    ["Total orders", shown.length],
    [
      "Avg order value",
      money(completed.length ? revenue / completed.length : 0),
    ],
    [
      "Order completion rate",
      (shown.length ? (100 * completed.length) / shown.length : 0).toFixed(1) +
        "%",
    ],
  ];
  const sales = new Map<string, { quantity: number; revenue: number }>();
  for (const order of completed) {
    for (const item of order.items) {
      const sale = sales.get(item.name) ?? { quantity: 0, revenue: 0 };
      sale.quantity += item.quantity;
      sale.revenue += item.price * item.quantity;
      sales.set(item.name, sale);
    }
  }
  const best = Array.from(sales)
    .sort((a, b) => b[1].quantity - a[1].quantity)
    .slice(0, 5);
  const periodSelect = (label: string) => (
    <select
      aria-label={label + " reporting period"}
      className="bg-white text-[13px] text-[#98A2B3]"
      value={period}
      onChange={(e) => setPeriod(e.target.value)}
    >
      <option>Today</option>
      <option>All time</option>
    </select>
  );
  return (
    <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_400px]">
      <div className="min-w-0 space-y-4">
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {kpis.map(([label, value]) => (
            <div
              key={label}
              className="rounded-lg border border-[#EDF0F4] bg-white p-4"
            >
              <div className="flex items-start justify-between">
                <p className="text-sm font-bold text-[#667085]">{label}</p>
                <Ellipsis className="h-4 w-4 text-[#B2BAC7]" />
              </div>
              <p className="mt-3 break-words text-[24px] font-black tracking-tight text-[#202A3A]">
                {value}
              </p>
              <div className="mt-3 flex justify-end">
                {periodSelect(String(label))}
              </div>
            </div>
          ))}
        </div>
        <OrdersTable compact />
      </div>
      <aside className="min-w-0 space-y-4">
        <section className="rounded-lg border border-[#EDF0F4] bg-white p-4">
          <h2 className="font-semibold text-[#344054]">Quick actions</h2>
          <div className="mt-3 space-y-2 rounded-lg bg-[#155A99] p-2">
            {[
              [
                "Update Menu",
                "Add food items & prices of your food items",
                MANAGER_ROUTES.MENU,
              ],
              [
                "Invite Staff",
                "Click here to invite new staff to your restaurant",
                MANAGER_ROUTES.STAFF,
              ],
              [
                "Manage QR code",
                "View and print qr codes for tables and your restaurant",
                MANAGER_ROUTES.QR_CODE,
              ],
            ].map(([title, desc, path]) => (
              <Link
                key={path}
                href={path}
                className="block rounded-md bg-white px-3 py-2.5 hover:bg-blue-50"
              >
                <strong className="text-sm text-[#344054]">{title}</strong>
                <span className="mt-1 block truncate text-[13px] text-[#98A2B3]">
                  {desc}
                </span>
              </Link>
            ))}
          </div>
        </section>
        <section className="rounded-lg border border-[#EDF0F4] bg-white p-4">
          <div className="flex items-center justify-between">
            <h2 className="font-bold text-[#344054]">Best sellers</h2>
            {periodSelect("Best sellers")}
          </div>
          {!best.length && (
            <p className="mt-3 text-sm text-gray-500">
              No completed orders yet.
            </p>
          )}
          {best.map(([name, sale], i) => {
            const image =
              menu.find((m) => m.name === name)?.image ??
              "/food-placeholder.svg";
            return (
              <div key={name} className="mt-4 flex items-center gap-2 text-sm">
                <span className="text-gray-500">0{i + 1}</span>
                {image && (
                  <img
                    alt=""
                    src={image}
                    className="h-9 w-9 rounded-md object-cover"
                  />
                )}
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[16px] font-bold text-[#344054]">
                    {name}
                  </p>
                  <p className="mt-1 text-[13px] text-[#98A2B3]">
                    {sale.quantity} sold
                  </p>
                </div>
                <span className="text-[16px] font-black text-[#344054]">
                  {money(sale.revenue)}
                </span>
              </div>
            );
          })}
        </section>
      </aside>
    </div>
  );
}
