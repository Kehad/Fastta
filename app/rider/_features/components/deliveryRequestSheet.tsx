"use client";

import React from "react";
import { Bike, Utensils } from "lucide-react";

export interface DeliveryRequestSheetProps {
  reference: string;
  pickupName: string;
  pickupSub: string;
  dropoffPhone: string;
  dropoffAddress: string;
  price: string;
  totalTrip: string;
  onDecline: () => void;
  onAccept: () => void;
}

export function DeliveryRequestSheet({
  reference,
  pickupName,
  pickupSub,
  dropoffPhone,
  dropoffAddress,
  price,
  totalTrip,
  onDecline,
  onAccept,
}: DeliveryRequestSheetProps): React.ReactElement {
  return (
    <div>
      <h1 className="text-[18px] font-bold tracking-tight text-[#101828]">
        New Delivery Request
      </h1>

      <div className="mt-4 rounded-2xl border border-[#eaecf0] bg-white p-4">
        <div className="flex items-center justify-between">
          <span className="text-[12px] font-bold text-[#101828]">
            #{reference}
          </span>
          <span className="text-[11px] font-medium text-[#98a2b3]">
            12 mins ago
          </span>
        </div>

        <div className="relative mt-3.5 space-y-4">
          <div
            aria-hidden="true"
            className="absolute bottom-6 left-[17px] top-8 w-[1.5px] bg-[#18181b]"
          />

          <div className="relative flex items-start gap-3">
            <div className="z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#e6007a] text-white">
              <Bike className="h-4 w-4" strokeWidth={2.2} />
            </div>
            <div className="min-w-0 flex-1 pt-0.5">
              <p className="text-[14px] font-bold text-[#101828]">
                {pickupName}
              </p>
              <p className="mt-0.5 text-[11px] text-[#475467]">{pickupSub}</p>
            </div>
          </div>

          <div className="relative flex items-start gap-3">
            <div className="z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#18181b] text-white">
              <Utensils className="h-4 w-4" strokeWidth={2} />
            </div>
            <div className="min-w-0 flex-1 pt-0.5">
              <p className="text-[14px] font-bold text-[#101828]">
                Drop off <span className="mx-0.5 text-[#98a2b3]">·</span>{" "}
                {dropoffPhone}
              </p>
              <p className="mt-0.5 truncate text-[11px] text-[#475467]">
                {dropoffAddress}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2.5">
          <div className="rounded-xl bg-[#fafafa] px-3.5 py-2.5">
            <p className="text-[15px] font-bold text-[#101828]">{price}</p>
            <p className="mt-0.5 text-[11px] text-[#667085]">Price</p>
          </div>
          <div className="rounded-xl bg-[#fafafa] px-3.5 py-2.5">
            <p className="text-[15px] font-bold text-[#101828]">{totalTrip}</p>
            <p className="mt-0.5 text-[11px] text-[#667085]">Total trip</p>
          </div>
        </div>
      </div>

      <div className="mt-4 flex items-center gap-3 border-t border-[#f2f4f7] pt-3.5">
        <button
          type="button"
          onClick={onDecline}
          className="h-11 flex-1 rounded-xl text-[14px] font-semibold text-[#1d2939] transition-colors hover:bg-[#f9fafb]"
        >
          Decline
        </button>
        <button
          type="button"
          onClick={onAccept}
          className="h-11 flex-1 rounded-xl bg-[#0d8bf2] text-[14px] font-semibold text-white transition-colors hover:bg-[#0b7ad6]"
        >
          Accept delivery
        </button>
      </div>
    </div>
  );
}