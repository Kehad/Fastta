"use client";

import React from "react";
import { Bike, Phone } from "lucide-react";

export interface HeadToPickupSheetProps {
  reference: string;
  pickupName: string;
  pickupSub: string;
  codeDigits: string[];
  onCodeChange: (index: number, value: string) => void;
  onNavigate: () => void;
  onConfirmPickup: () => void;
}

export function HeadToPickupSheet({
  reference,
  pickupName,
  pickupSub,
  codeDigits,
  onCodeChange,
  onNavigate,
  onConfirmPickup,
}: HeadToPickupSheetProps): React.ReactElement {
  const inputRefs = React.useRef<Array<HTMLInputElement | null>>([]);

  const handleDigitChange = (index: number, value: string) => {
    const cleaned = value.replace(/\D/g, "").slice(-1);
    onCodeChange(index, cleaned);
    if (cleaned && index < inputRefs.current.length - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleDigitKeyDown = (
    index: number,
    e: React.KeyboardEvent<HTMLInputElement>,
  ) => {
    if (e.key === "Backspace" && !codeDigits[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  return (
    <div>
      <h1 className="text-[18px] font-bold tracking-tight text-[#101828]">
        Head to pickup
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

        <div className="mt-3.5 flex items-start gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#e6007a] text-white">
            <Bike className="h-4 w-4" strokeWidth={2.2} />
          </div>
          <div className="min-w-0 flex-1 pt-0.5">
            <p className="text-[14px] font-bold text-[#101828]">{pickupName}</p>
            <p className="mt-0.5 text-[11px] text-[#475467]">{pickupSub}</p>
          </div>
        </div>
      </div>

      {/* Handover Code */}
      <div className="mt-5">
        <h2 className="text-[15px] font-bold text-[#101828]">Handover code</h2>
        <p className="mt-0.5 text-[12px] text-[#667085]">
          Ask the staff for the 4-digit code.
        </p>

        <div className="mt-3 flex items-center gap-2.5">
          {codeDigits.map((digit, idx) => (
            <input
              key={idx}
              ref={(el) => {
                inputRefs.current[idx] = el;
              }}
              type="text"
              inputMode="numeric"
              maxLength={1}
              aria-label={`Handover digit ${idx + 1}`}
              value={digit}
              onChange={(e) => handleDigitChange(idx, e.target.value)}
              onKeyDown={(e) => handleDigitKeyDown(idx, e)}
              className={`h-12 w-11 rounded-xl border text-center text-[18px] font-bold text-[#101828] outline-none transition-colors ${
                digit
                  ? "border-[#0d8bf2] bg-white"
                  : "border-[#eaecf0] bg-[#f9fafb] focus:border-[#0d8bf2]"
              }`}
            />
          ))}
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between gap-3 border-t border-[#f2f4f7] pt-3.5">
        <button
          type="button"
          onClick={onNavigate}
          className="flex items-center gap-3 px-2 py-2 text-[14px] font-semibold text-[#101828]"
        >
          <span>Navigate</span>
          <Phone className="h-4 w-4 fill-[#101828] text-[#101828]" />
        </button>

        <button
          type="button"
          onClick={onConfirmPickup}
          className="h-11 rounded-xl bg-[#0d8bf2] px-5 text-[14px] font-semibold text-white transition-colors hover:bg-[#0b7ad6]"
        >
          Confirm pickup
        </button>
      </div>
    </div>
  );
}