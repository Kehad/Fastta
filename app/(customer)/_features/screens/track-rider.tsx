"use client";

import React from "react";
import { useOrder, OrderContextType } from "@customer/context/OrderContext";
import { useOrderRouter, OrderRouter } from "@customer/hooks/useOrderRouter";
import { ArrowLeft, MapPin } from "lucide-react";

export default function TrackRiderPage(): React.ReactElement {
  const router: OrderRouter = useOrderRouter();
  const { activeOrder }: OrderContextType = useOrder();

  const deliveryCode: string = activeOrder?.deliveryCode ?? "";

  const handleBackToOrder = (): void => {
    void router.goToOrderStatus();
  };

  return (
    <div className="flex-1 flex flex-col bg-white">
      <div className="px-4 py-3 border-b border-gray-100 flex items-center gap-3">
        <button
          type="button"
          onClick={(): void => router.goBack()}
          className="p-1.5 -ml-1.5 rounded-lg text-gray-600 hover:bg-gray-100 cursor-pointer"
          aria-label="Go back"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h1 className="text-sm font-bold text-gray-900">Track rider</h1>
      </div>

      <div className="relative flex-1 min-h-[560px] overflow-hidden bg-[#eef0eb]">
        <svg
          className="absolute inset-0 h-full w-full"
          viewBox="0 0 400 700"
          preserveAspectRatio="none"
          aria-label="Rider delivery map"
        >
          <rect width="400" height="700" fill="#eef0e8" />
          <path d="M-20 90L420 310M-20 250L420 470M35 -20L210 720M250 -20L420 640" stroke="#ffffff" strokeWidth="48" />
          <path d="M-20 90L420 310M-20 250L420 470M35 -20L210 720M250 -20L420 640" stroke="#d9ddd4" strokeWidth="3" />
          <path d="M54 20L132 180L250 250L300 420L192 620" fill="none" stroke="#ff5a24" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
          <g fill="#d7eaf1">
            <rect x="80" y="230" width="74" height="48" rx="4" />
            <rect x="278" y="90" width="86" height="62" rx="4" />
            <rect x="20" y="410" width="92" height="68" rx="4" />
            <rect x="275" y="520" width="112" height="74" rx="4" />
          </g>
          <g fill="#91c96b">
            <path d="M145 20h70l30 80h-90z" />
            <path d="M310 330h65l20 70h-75z" />
            <path d="M40 520h95l35 85H55z" />
          </g>
        </svg>

        <div className="absolute left-[92px] top-[245px] -translate-x-1/2 -translate-y-1/2">
          <div className="relative w-12 h-12 rounded-full bg-[#0084FF] border-4 border-white shadow-lg flex items-center justify-center">
            <MapPin className="w-5 h-5 text-white" />
          </div>
        </div>

        {deliveryCode && (
          <div className="absolute top-4 left-1/2 -translate-x-1/2 rounded-full bg-white px-4 py-2 text-xs font-bold text-gray-800 shadow-md">
            Order {deliveryCode}
          </div>
        )}
      </div>

      <div className="p-4 border-t border-gray-100">
        <button
          type="button"
          onClick={handleBackToOrder}
          className="w-full h-12 rounded-xl bg-[#0084FF] text-white text-sm font-bold cursor-pointer"
        >
          Back to order
        </button>
      </div>
    </div>
  );
}
