import React from "react";
import { Button, Modal, Text } from "@/components";
import { Sparkles, Bell } from "lucide-react";

export interface WaiterNotificationModalProps {
  isOpen: boolean;
  onClose: () => void;
  tableNumber?: string;
  orderCode?: string;
}

export function WaiterNotificationModal({
  isOpen,
  onClose,
  tableNumber = "",
  orderCode = "",
}: WaiterNotificationModalProps): React.ReactElement | null {
  if (!isOpen) return null;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      variant="center"
      className="text-center relative overflow-hidden"
    >
      {/* Glow backdrop */}
      <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-48 h-48 bg-primary-light rounded-full blur-2xl pointer-events-none" />

      {/* Animated Happy Dancing Waiter Mascot */}
      <div className="relative mx-auto w-24 h-24 mb-4 flex items-center justify-center">
        <div className="absolute inset-0 rounded-full bg-primary-light animate-ping opacity-30" />
        <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-blue-500 to-primary text-white flex items-center justify-center shadow-lg shadow-primary/30 animate-bounce duration-1000">
          <svg
            className="w-12 h-12 text-white"
            viewBox="0 0 64 64"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M24 20C22 17 24 12 28 12C29 9 34 9 36 12C40 12 42 17 40 20Z"
              fill="white"
              opacity="0.9"
            />
            <path d="M25 20H39V23H25V20Z" fill="white" />
            <circle cx="32" cy="29" r="6" fill="#FED7AA" />
            <circle cx="30" cy="28" r="0.8" fill="#1E293B" />
            <circle cx="34" cy="28" r="0.8" fill="#1E293B" />
            <path
              d="M30.5 31C31 32 33 32 33.5 31"
              stroke="#1E293B"
              strokeWidth="1"
              strokeLinecap="round"
            />
            <path d="M30 35L34 37V33L30 35Z" fill="#EF4444" />
            <path d="M34 35L30 37V33L34 35Z" fill="#EF4444" />
            <path
              d="M27 38C25 43 25 50 25 54H39C39 50 39 43 37 38H27Z"
              fill="#1E293B"
            />
            <path d="M30 38H34L32 46L30 38Z" fill="white" />
            <path
              d="M37 40L46 36"
              stroke="#1E293B"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <path
              d="M42 35H54"
              stroke="#F59E0B"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <path d="M44 35C44 30 52 30 52 35H44Z" fill="#FBBF24" />
            <circle cx="48" cy="29" r="1.5" fill="#D97706" />
          </svg>
        </div>

        <Sparkles className="absolute -top-1 -right-1 w-5 h-5 text-amber-400 animate-spin duration-3000" />
      </div>

      {/* Title & Details */}
      <Text as="h3" variant="h1" className="block mb-1">
        Waiter is on the way!
      </Text>
      <Text as="p" variant="body" tone="muted" className="block mb-4 px-2">
        Your meal for{" "}
        <span className="font-semibold text-ink">{tableNumber}</span> (Code{" "}
        <span className="font-semibold text-primary">{orderCode}</span>) has
        been picked up by the waiter and is being brought to your table.
      </Text>

      {/* Helper Note */}
      <div className="bg-amber-50 border border-amber-200/60 rounded-2xl p-3 mb-5 text-[11px] text-amber-800 flex items-center gap-2 font-sans">
        <Bell className="w-4 h-4 text-amber-600 flex-shrink-0 animate-bounce" />
        <span>Please look out for your server approaching your table!</span>
      </div>

      {/* Dismiss Button */}
      <Button size="lg" fullWidth onClick={onClose}>
        Got it!
      </Button>
    </Modal>
  );
}
