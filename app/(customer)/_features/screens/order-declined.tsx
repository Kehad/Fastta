"use client";

import React from "react";
import { useOrder, OrderContextType } from "@customer/context/OrderContext";
import { useOrderRouter, OrderRouter } from "@customer/hooks/useOrderRouter";
import { Button, Text } from "@/components";
import { ArrowLeft, XCircle, AlertCircle } from "lucide-react";

interface DeclinedOrderItem {
  label: string;
  outOfStock?: boolean;
}

export default function OrderDeclinedPage(): React.ReactElement {
  const router: OrderRouter = useOrderRouter();
  const { activeOrder, cart, clearOrderForMenu }: OrderContextType = useOrder();

  const orderId: string = activeOrder?.orderId ?? "";
  const orderModeLabel: string =
    activeOrder?.orderType === "dine-in"
      ? "Dine-in"
      : activeOrder?.orderType === "pickup"
        ? "Pick up"
        : activeOrder?.orderType === "delivery"
          ? "Delivery"
          : "";

  const items: DeclinedOrderItem[] =
    cart.length > 0
      ? cart.map(
          (c, idx: number): DeclinedOrderItem => ({
            label: c.menuItem.name,
            outOfStock: idx === 0,
          }),
        )
      : [];

  const handleEditAndReorder = (): void => {
    void router.goToMenu();
  };

  const handleCancelOrder = (): void => {
    clearOrderForMenu();
    void router.goToMenu();
  };

  return (
    <div className="flex-1 flex flex-col bg-surface">
      {/* Top Header */}
      <div className="px-4 py-4 border-b border-brand-border/60 flex items-center gap-3 sticky top-0 bg-surface/95 backdrop-blur-md z-10">
        <button
          type="button"
          onClick={(): void => router.goBack()}
          className="p-1.5 -ml-1.5 rounded-lg text-ink-secondary hover:text-ink hover:bg-surface-muted transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <Text as="h1" variant="h3" weight="bold">
          Order
        </Text>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-4 flex flex-col justify-between overflow-y-auto no-scrollbar">
        <div className="space-y-4">
          {/* Order Declined Banner Card */}
          <div className="rounded-2xl border border-brand-border/70 bg-surface p-4 flex items-start gap-3 shadow-xs">
            <div className="w-8 h-8 rounded-full bg-red-50 text-magenta flex items-center justify-center flex-shrink-0 mt-0.5">
              <XCircle className="w-5 h-5" />
            </div>
            <div className="space-y-0.5">
              <Text as="h2" variant="h3" weight="bold" className="block">
                Order declined
              </Text>
              <Text as="p" variant="caption" tone="muted" className="block">
                {orderId} • {orderModeLabel}
              </Text>
              <Text
                as="p"
                variant="caption"
                tone="secondary"
                className="block pt-0.5"
              >
                Your queue number remains the same.
              </Text>
            </div>
          </div>

          {/* Message from the Waiter Card */}
          <div className="space-y-1.5">
            <Text
              variant="caption"
              tone="muted"
              weight="semibold"
              className="block"
            >
              Message from the waiter
            </Text>
            <div className="rounded-2xl bg-surface-muted/80 border border-brand-border/60 p-3.5 flex items-start gap-2.5">
              <AlertCircle className="w-4 h-4 text-ink-secondary flex-shrink-0 mt-0.5" />
              <div className="space-y-1">
                <Text as="h3" variant="label" weight="bold" className="block">
                  Item out of stock
                </Text>
                <Text
                  as="p"
                  variant="caption"
                  tone="secondary"
                  className="block leading-relaxed"
                >
                  Sorry, we&apos;ve run out of Classic Burgers. Spring roll and
                  Chivita are still available. Want to swap?
                </Text>
              </div>
            </div>
          </div>

          {/* Your Order Items List */}
          <div className="rounded-2xl border border-brand-border/70 bg-surface p-4 space-y-3">
            <Text as="h3" variant="label" weight="bold" className="block">
              Your order
            </Text>

            <div className="space-y-2.5">
              {items.map(
                (item: DeclinedOrderItem, idx: number): React.ReactElement => (
                  <div key={idx} className="flex items-center justify-between">
                    <Text
                      variant="body"
                      tone={item.outOfStock ? "default" : "secondary"}
                      weight={item.outOfStock ? "medium" : "normal"}
                    >
                      {item.label}
                    </Text>
                    {item.outOfStock && (
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-red-50 text-magenta border border-red-200 font-sans">
                        Out of stock
                      </span>
                    )}
                  </div>
                ),
              )}
            </div>
          </div>
        </div>

        {/* Bottom Actions */}
        <div className="pt-6 pb-2 space-y-2.5">
          <Button size="lg" fullWidth onClick={handleEditAndReorder}>
            Edit &amp; reorder
          </Button>
          <button
            type="button"
            onClick={handleCancelOrder}
            className="w-full py-2.5 text-xs font-semibold text-ink-secondary hover:text-ink transition-colors cursor-pointer font-sans"
          >
            Cancel order
          </button>
        </div>
      </div>
    </div>
  );
}
