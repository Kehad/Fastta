"use client";

import React from "react";
import { useOrder, OrderContextType } from "@customer/context/OrderContext";
import { useOrderRouter, OrderRouter } from "@customer/hooks/useOrderRouter";
import {
  OrderProgressStep,
  ReceiptLineItem,
  ActiveOrder,
  CartItem,
} from "@customer/types";
import { WaiterNotificationModal } from "@customer/components/modals/WaiterNotificationModal";
import { Utensils, Users, Bell } from "lucide-react";

export default function OrderStatusPage(): React.ReactElement {
  const router: OrderRouter = useOrderRouter();
  const {
    activeOrder,
    currentOrders,
    updateOrderStep,
    cart,
    subtotal,
    vat,
    total,
    isWaiterModalOpen,
    setIsWaiterModalOpen,
    clearOrderForMenu,
  }: OrderContextType = useOrder();

  // If a specific order code was passed via router
  const targetCode: string | undefined =
    (router.query.code as string) || undefined;
  const matchedOrder: ActiveOrder | undefined = targetCode
    ? currentOrders.find(
        (o: ActiveOrder): boolean => o.deliveryCode === targetCode,
      )
    : activeOrder || currentOrders[0];

  const tableNumber: string = matchedOrder?.tableNumber ?? router.tableNumber;
  const orderId: string = matchedOrder?.orderId ?? "";
  const deliveryCode: string = matchedOrder?.deliveryCode ?? "";
  const queueCount: number = matchedOrder?.queueCount ?? 0;
  const currentStep: OrderProgressStep = matchedOrder?.step || "confirmed";

  // Build items list
  const lines: ReceiptLineItem[] = [];
  const itemsSource: CartItem[] =
    matchedOrder?.items && matchedOrder.items.length > 0
      ? matchedOrder.items
      : cart;

  if (itemsSource.length > 0) {
    itemsSource.forEach((cartItem: CartItem): void => {
      lines.push({
        label: cartItem.menuItem.name,
        price: cartItem.menuItem.price * cartItem.quantity,
      });

      if (cartItem.selectedSoup) {
        lines.push({
          label: cartItem.selectedSoup.name,
          price: cartItem.selectedSoup.price || 0,
        });
      }

      if (cartItem.selectedProteins) {
        cartItem.selectedProteins.forEach((p): void => {
          lines.push({
            label:
              p.quantity > 1
                ? `${p.quantity} ${p.protein.name}`
                : p.protein.name,
            price: p.protein.price * p.quantity,
          });
        });
      }

      cartItem.selectedExtras.forEach((item): void => {
        lines.push({
          label:
            item.quantity > 1
              ? `${item.extra.name} (${item.quantity})`
              : item.extra.name,
          price: item.extra.price * item.quantity,
        });
      });

      cartItem.selectedDrinks.forEach((item): void => {
        lines.push({
          label:
            item.quantity > 1
              ? `${item.drink.name} (${item.quantity})`
              : item.drink.name,
          price: item.drink.price * item.quantity,
        });
      });
    });
  }

  const displaySubtotal: number = matchedOrder?.subtotal ?? subtotal;
  const displayVat: number = matchedOrder?.vat ?? vat;
  const displayTotal: number = matchedOrder?.total ?? total;

  // Stepper state definitions
  const steps: {
    key: OrderProgressStep;
    label: string;
    color: string;
    activeColor: string;
  }[] = [
    {
      key: "confirmed",
      label: "Order Confirmed",
      color: "bg-blue-500",
      activeColor: "border-blue-500 bg-blue-500 text-white",
    },
    {
      key: "processing",
      label: "Order Processing",
      color: "bg-amber-500",
      activeColor: "border-amber-500 bg-amber-500 text-white",
    },
    {
      key: "ready",
      label: "Order Ready",
      color: "bg-teal-500",
      activeColor: "border-teal-500 bg-teal-500 text-white",
    },
    {
      key: "completed",
      label: "Order Completed",
      color: "bg-emerald-500",
      activeColor: "border-emerald-500 bg-emerald-500 text-white",
    },
  ];

  const currentStepIndex: number = steps.findIndex(
    (s): boolean => s.key === currentStep,
  );

  const handleStepSelect = (stepKey: OrderProgressStep): void => {
    updateOrderStep(stepKey);
  };

  const handleGoToMenu = (): void => {
    // clearOrderForMenu();
    void router.goToMenu();
  };

  const handleGoToCurrentOrders = (): void => {
    void router.goToCurrentOrders();
  };

  const handleTrackRider = (): void => {
    void router.goToTrackRider();
  };

  return (
    <div className="flex-1 flex flex-col bg-white overflow-y-auto no-scrollbar">
      {/* Top Header */}
      <div className="px-4 py-3.5 border-b border-gray-100 flex items-center justify-between sticky top-0 bg-white/95 backdrop-blur-md z-10">
        <div className="flex items-center gap-2">
          <div>
            <h1 className="text-sm font-bold text-gray-900 leading-tight">
              {tableNumber}
            </h1>
            <span className="text-[11px] text-gray-400 font-medium">
              {orderId}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-gray-100 text-gray-700">
            <Utensils className="w-3 h-3 text-gray-500" />
            Dine-in
          </span>
          <button
            type="button"
            onClick={handleGoToCurrentOrders}
            className="text-[11px] font-semibold text-[#0084FF] hover:underline"
          >
            All Orders
          </button>
        </div>
      </div>

      <div className="p-6 space-y-6 flex-1 flex flex-col justify-between">
        <div>
          {/* Circular Delivery Code */}
          <div className="text-center py-2">
            <div className="w-24 h-24 rounded-full bg-blue-50/70 border-4 border-blue-100 flex items-center justify-center mx-auto mb-3 shadow-inner">
              <span className="text-4xl font-black text-[#0084FF] tracking-tighter">
                {deliveryCode}
              </span>
            </div>
            <h2 className="text-sm font-bold text-gray-900">Delivery Code</h2>
            <p className="text-xs text-gray-400 mt-0.5">
              Use this code to confirm your menu
            </p>
          </div>

          {/* Queue Count Pill Banner (Screen 4: "10 people on queue") */}
          <div className="my-2">
            <div className="w-full py-2.5 px-4 rounded-xl bg-[#E11D48] text-white flex items-center justify-center gap-2 text-xs font-semibold shadow-sm shadow-pink-500/20">
              <Users className="w-4 h-4 text-white" />
              <span>{queueCount} people on queue</span>
            </div>
          </div>

          {/* Stepper Progress Bar (Screen 4) */}
          <div className="pt-4">
            <span className="text-xs font-semibold text-gray-900 block mb-4">
              Order Status
            </span>

            {/* Stepper Dots & Line */}
            <div className="relative flex items-center justify-between px-2 mb-2">
              <div className="absolute top-1/2 left-4 right-4 h-0.5 bg-gray-200 -translate-y-1/2 z-0" />
              {steps.map((st, idx: number): React.ReactElement => {
                const isPassed: boolean = idx <= currentStepIndex;
                const isCurrent: boolean = idx === currentStepIndex;

                return (
                  <button
                    key={st.key}
                    type="button"
                    onClick={(): void => handleStepSelect(st.key)}
                    title={`Click to simulate status: ${st.label}`}
                    className={`relative z-10 w-4 h-4 rounded-full border-2 transition-all cursor-pointer ${
                      isCurrent
                        ? `${st.color} border-white ring-2 ring-blue-400 scale-125`
                        : isPassed
                          ? `${st.color} border-white`
                          : "bg-gray-200 border-white"
                    }`}
                  />
                );
              })}
            </div>

            {/* Step Labels */}
            <div className="grid grid-cols-4 gap-1 text-center pt-1">
              {steps.map((st, idx: number): React.ReactElement => {
                const isCurrent: boolean = idx === currentStepIndex;
                return (
                  <button
                    key={st.key}
                    type="button"
                    onClick={(): void => handleStepSelect(st.key)}
                    className={`text-[10px] leading-tight text-center cursor-pointer transition-colors ${
                      isCurrent
                        ? "font-bold text-gray-900"
                        : "font-normal text-gray-400"
                    }`}
                  >
                    {st.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Trigger Dancing Waiter Notification & Out-of-Stock Demo */}
          <div className="pt-3 space-y-2">
            {matchedOrder?.orderType === "delivery" && (
              <button
                type="button"
                onClick={handleTrackRider}
                className="w-full py-2.5 px-3 rounded-xl bg-[#0084FF] text-white text-xs font-semibold transition-all cursor-pointer"
              >
                Track rider
              </button>
            )}
            <button
              type="button"
              onClick={(): void => setIsWaiterModalOpen(true)}
              className="w-full py-2 px-3 rounded-xl border border-dashed border-blue-300 text-blue-600 bg-blue-50/50 hover:bg-blue-50 text-[11px] font-semibold flex items-center justify-center gap-1.5 transition-all cursor-pointer"
            >
              <Bell className="w-3.5 h-3.5 text-blue-600 animate-bounce" />
              <span>Simulate Waiter Approaching Table Notification</span>
            </button>
            <button
              type="button"
              onClick={(): void => {
                void router.goToOrderDeclined();
              }}
              className="w-full py-2 px-3 rounded-xl border border-dashed border-red-200 text-magenta bg-red-50/50 hover:bg-red-50 text-[11px] font-semibold flex items-center justify-center gap-1.5 transition-all cursor-pointer"
            >
              <span>Simulate Order Declined (Out of Stock)</span>
            </button>
          </div>

          {/* Order Summary Itemized Breakdown (Screen 4) */}
          <div className="border-t border-gray-100 pt-5 mt-5">
            <span className="text-xs font-semibold text-gray-900 block mb-3">
              Order Summary
            </span>

            <div className="space-y-2 text-xs">
              {lines.map(
                (line: ReceiptLineItem, idx: number): React.ReactElement => (
                  <div
                    key={idx}
                    className="flex justify-between items-center text-gray-700"
                  >
                    <span className="font-normal">{line.label}</span>
                    <span className="font-semibold text-gray-900">
                      ₦
                      {line.price.toLocaleString("en-NG", {
                        minimumFractionDigits: 2,
                      })}
                    </span>
                  </div>
                ),
              )}
            </div>

            {/* Subtotal, VAT, Total */}
            <div className="border-t border-gray-100 pt-3 mt-3 space-y-1.5 text-xs text-gray-500">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-medium text-gray-800">
                  ₦
                  {displaySubtotal.toLocaleString("en-NG", {
                    minimumFractionDigits: 2,
                  })}
                </span>
              </div>
              <div className="flex justify-between">
                <span>VAT</span>
                <span className="font-medium text-gray-800">
                  ₦
                  {displayVat.toLocaleString("en-NG", {
                    minimumFractionDigits: 2,
                  })}
                </span>
              </div>
            </div>

            <div className="flex justify-between items-baseline pt-3 mt-2 border-t border-gray-100">
              <span className="text-xs font-bold text-gray-900">Total</span>
              <span className="text-sm font-extrabold text-gray-900">
                ₦
                {displayTotal.toLocaleString("en-NG", {
                  minimumFractionDigits: 2,
                })}
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Menu Link */}
        <div className="pt-6 pb-2 text-center">
          <button
            type="button"
            onClick={handleGoToMenu}
            className="text-xs font-semibold text-gray-600 hover:text-gray-900 transition-colors py-2 cursor-pointer"
          >
            Go to Menu
          </button>
        </div>
      </div>

      {/* Screen 8: Animated Dancing Waiter Notification Modal */}
      <WaiterNotificationModal
        isOpen={isWaiterModalOpen}
        onClose={(): void => setIsWaiterModalOpen(false)}
        tableNumber={tableNumber}
        orderCode={deliveryCode}
      />
    </div>
  );
}
