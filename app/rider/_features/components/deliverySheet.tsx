"use client";

import React from "react";
import { Bike, MessageSquareText, Phone } from "lucide-react";

export interface DeliveringSheetProps {
  reference: string;
  etaAndDistance?: string;
  dropoffAddress: string;
  dropoffPhone: string;
  buyerNote: string;
  onNavigate: () => void;
  onConfirmDelivery: () => void;
}

export function DeliveringSheet({
  reference,
  etaAndDistance = "12 mins · 4.6km",
  dropoffAddress,
  dropoffPhone,
  buyerNote,
  onNavigate,
  onConfirmDelivery,
}: DeliveringSheetProps): React.ReactElement {
  return (
    <div>
      <h1 className="text-[18px] font-bold tracking-tight text-[#101828]">
        Delivering
      </h1>

      <div className="mt-4 rounded-2xl border border-[#eaecf0] bg-white p-4">
        <div className="flex items-center justify-between">
          <span className="text-[12px] font-bold text-[#101828]">
            #{reference}
          </span>
          <span className="text-[11px] font-semibold text-[#0d8bf2]">
            {etaAndDistance}
          </span>
        </div>

        <div className="mt-3.5 flex items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#e6007a] text-white">
              <Bike className="h-4 w-4" strokeWidth={2.2} />
            </div>
            <p className="text-[14px] font-bold leading-snug text-[#101828]">
              {dropoffAddress}
            </p>
          </div>

          <a
            href={`tel:${dropoffPhone}`}
            aria-label="Call buyer"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#eaecf0] bg-white text-[#101828] transition-colors hover:bg-[#f9fafb]"
          >
            <Phone className="h-4 w-4 fill-[#101828] text-[#101828]" />
          </a>
        </div>
      </div>

      {/* Buyer Note */}
      <div className="mt-3.5 flex items-start gap-2.5 rounded-xl bg-[#f2f4f7] p-3.5">
        <MessageSquareText className="mt-0.5 h-4 w-4 shrink-0 text-[#667085]" />
        <p className="text-[12px] leading-relaxed text-[#667085]">
          <span className="font-semibold text-[#475467]">
            Note from the buyer:
          </span>{" "}
          {buyerNote}
        </p>
      </div>

      <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#f2f4f7] pt-3.5">
        <button
          type="button"
          onClick={onNavigate}
          className="px-3 py-2 text-[14px] font-semibold text-[#101828]"
        >
          Navigate
        </button>

        <button
          type="button"
          onClick={onConfirmDelivery}
          className="h-11 rounded-xl bg-[#0d8bf2] px-5 text-[14px] font-semibold text-white transition-colors hover:bg-[#0b7ad6]"
        >
          Confirm pickup
        </button>
      </div>
    </div>
  );
}