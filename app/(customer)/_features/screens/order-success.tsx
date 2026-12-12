"use client";

import React from "react";
import { useOrder, OrderContextType } from "@customer/context/OrderContext";
import { useOrderRouter, OrderRouter } from "@customer/hooks/useOrderRouter";
import { Button } from "@/components/ui/Button";
import { CheckCircle2 } from "lucide-react";

export default function OrderSuccessPage(): React.ReactElement {
  const router: OrderRouter = useOrderRouter();
  const { clearOrderForMenu, total, activeOrder }: OrderContextType = useOrder();

  const handleReturn = (): void => {
    clearOrderForMenu();
    void router.goToMenu();
  };

  const handleTrack = (): void => {
    if (activeOrder?.orderType === "delivery") {
      void router.goToTrackRider();
      return;
    }
    void router.goToOrderStatus();
  };

  const displayTotal: number = activeOrder?.total ?? total;
  const displayCode: string = activeOrder?.deliveryCode ?? "";

  return (
    <div className="flex-1 flex flex-col items-center justify-center p-6 text-center bg-white">
      <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto mb-4 border border-emerald-100 shadow-xs animate-in zoom-in-95 duration-200">
        <CheckCircle2 className="w-9 h-9" />
      </div>

      <h1 className="text-xl font-bold text-gray-900 mb-1">Order Confirmed!</h1>
      <p className="text-xs text-gray-500 mb-6 max-w-xs">
        Your order{" "}
        <span className="font-semibold text-gray-800">
          {activeOrder?.orderId ?? ""}
        </span>{" "}
        (Code <span className="font-bold text-[#0084FF]">{displayCode}</span>)
        has been sent to the kitchen and is being freshly prepared.
      </p>

      <div className="w-full bg-gray-50 rounded-2xl p-4 mb-8 text-left border border-gray-100 space-y-2">
        <div className="flex justify-between text-xs">
          <span className="text-gray-500">Estimated wait:</span>
          <span className="font-semibold text-gray-800">15 - 20 mins</span>
        </div>
        <div className="flex justify-between text-xs">
          <span className="text-gray-500">Order Total:</span>
          <span className="font-semibold text-gray-800">
            ₦{displayTotal.toLocaleString()}
          </span>
        </div>
        <div className="flex justify-between text-xs">
          <span className="text-gray-500">Kitchen Status:</span>
          <span className="font-semibold text-emerald-600">Preparing</span>
        </div>
      </div>

      <div className="w-full space-y-2.5">
        <Button
          size="lg"
          fullWidth
          onClick={handleTrack}
          className="rounded-xl shadow-md bg-[#0084FF] hover:bg-[#0077E6]"
        >
          Track Order Status
        </Button>
        <button
          type="button"
          onClick={handleReturn}
          className="w-full py-2.5 text-xs font-semibold text-gray-600 hover:text-gray-900 transition-colors cursor-pointer"
        >
          Return to Menu
        </button>
      </div>
    </div>
  );
}
