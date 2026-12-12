"use client";

import React from "react";
import { Bell, CheckCircle2, CircleHelp } from "lucide-react";
import { useWaiter, WaiterContextType } from "@waiter/context/WaiterContext";
import { WaiterNotification } from "@waiter/types";

export default function WaiterNotificationsPage(): React.ReactElement {
  const {
    notifications,
    unreadCount,
    markNotificationRead,
    markAllNotificationsRead,
  }: WaiterContextType = useWaiter();

  return (
      <div className="p-4 space-y-4">
        <div className="flex items-center justify-between">
          <p className="text-xs text-ink-muted">
            {unreadCount} unread notification{unreadCount === 1 ? "" : "s"}
          </p>
          {unreadCount > 0 && (
            <button
              type="button"
              onClick={markAllNotificationsRead}
              className="text-xs font-semibold text-primary cursor-pointer"
            >
              Mark all read
            </button>
          )}
        </div>

        {notifications.length === 0 ? (
          <div className="rounded-2xl border border-brand-border/70 p-10 text-center">
            <Bell className="mx-auto h-6 w-6 text-ink-muted" />
            <p className="mt-3 text-sm font-bold text-ink">
              No notifications
            </p>
          </div>
        ) : (
          <div className="space-y-2">
            {notifications.map(
              (notification: WaiterNotification): React.ReactElement => (
                <button
                  key={notification.id}
                  type="button"
                  onClick={(): void => markNotificationRead(notification.id)}
                  className={`w-full rounded-2xl border p-4 text-left transition-colors cursor-pointer ${
                    notification.isRead
                      ? "border-brand-border/60 bg-surface"
                      : "border-primary/20 bg-primary-light/40"
                  }`}
                >
                  <div className="flex gap-3">
                    <div
                      className={`mt-0.5 flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full ${
                        notification.type === "ready"
                          ? "bg-emerald-50 text-emerald-600"
                          : notification.type === "help"
                            ? "bg-amber-50 text-amber-600"
                            : "bg-primary-light text-primary"
                      }`}
                    >
                      {notification.type === "help" ? (
                        <CircleHelp className="h-4 w-4" />
                      ) : notification.type === "ready" ? (
                        <CheckCircle2 className="h-4 w-4" />
                      ) : (
                        <Bell className="h-4 w-4" />
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-sm font-bold text-ink">
                          {notification.title}
                        </p>
                        {!notification.isRead && (
                          <span className="mt-1 h-2 w-2 flex-shrink-0 rounded-full bg-primary" />
                        )}
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
                        {notification.message}
                      </p>
                      <div className="mt-2 flex items-center gap-2 text-[10px] font-semibold text-ink-muted">
                        <span>{notification.tableNumber}</span>
                        {notification.deliveryCode && (
                          <>
                            <span>•</span>
                            <span>#{notification.deliveryCode}</span>
                          </>
                        )}
                        <span>•</span>
                        <span>{notification.createdAt}</span>
                      </div>
                    </div>
                  </div>
                </button>
              ),
            )}
          </div>
        )}
      </div>
  );
}
