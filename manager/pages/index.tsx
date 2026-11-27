import React from "react";
import { ManagerLayout } from "@/manager/components/ManagerLayout";
import { useManager, ManagerContextType } from "@/manager/context/ManagerContext";
import { ManagerOrder } from "@/manager/types";

export default function ManagerDashboardPage(): React.ReactElement {
  const { stats, orders }: ManagerContextType = useManager();

  return (
    <ManagerLayout title="Manager Overview">
      <div className="space-y-6">
        {/* KPI Summary Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
          <div className="bg-white rounded-2xl border border-gray-200 p-4">
            <span className="text-xs text-gray-500">Active Orders</span>
            <p className="text-2xl font-extrabold text-gray-900 mt-1">
              {stats.activeOrdersCount}
            </p>
          </div>
          <div className="bg-white rounded-2xl border border-gray-200 p-4">
            <span className="text-xs text-gray-500">Pending Payment</span>
            <p className="text-2xl font-extrabold text-amber-600 mt-1">
              {stats.pendingPaymentCount}
            </p>
          </div>
          <div className="bg-white rounded-2xl border border-gray-200 p-4">
            <span className="text-xs text-gray-500">Completed Today</span>
            <p className="text-2xl font-extrabold text-emerald-600 mt-1">
              {stats.completedTodayCount}
            </p>
          </div>
          <div className="bg-white rounded-2xl border border-gray-200 p-4">
            <span className="text-xs text-gray-500">Today&apos;s Revenue</span>
            <p className="text-2xl font-extrabold text-gray-900 mt-1">
              ₦{stats.todayRevenue.toLocaleString()}
            </p>
          </div>
        </div>

        {/* Recent Incoming Orders Preview */}
        <div className="bg-white rounded-2xl border border-gray-200 p-4 md:p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-bold text-gray-900">Incoming Orders</h2>
            <span className="text-xs text-gray-500">{orders.length} active</span>
          </div>

          <div className="space-y-3">
            {orders.map((order: ManagerOrder): React.ReactElement => (
              <div
                key={order.id}
                className="flex items-center justify-between p-3 rounded-xl border border-gray-100 bg-gray-50/60"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-[#0084FF]">
                      #{order.deliveryCode}
                    </span>
                    <span className="text-xs font-semibold text-gray-900">
                      {order.tableNumber || order.orderType}
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 mt-0.5">
                    {order.items.length} items • {order.createdAt}
                  </p>
                </div>

                <div className="text-right">
                  <span className="text-sm font-bold text-gray-900 block">
                    ₦{order.total.toLocaleString()}
                  </span>
                  <span className="text-[11px] font-semibold uppercase text-amber-600">
                    {order.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </ManagerLayout>
  );
}
