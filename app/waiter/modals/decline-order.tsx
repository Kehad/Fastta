import { Modal } from "@/components";
import React from "react";

interface DeclineOrderProps {
    isDeclineOpen: boolean;
    setIsDeclineOpen: (isOpen: boolean) => void;
    order: any;
    declineReason: string;
    setDeclineReason: (reason: string) => void;
    availableItems: Record<string, boolean>;
    setAvailableItems: React.Dispatch<React.SetStateAction<Record<string, boolean>>>;
    declineNote: string;
    setDeclineNote: (note: string) => void;
    handleDecline: () => void;
}

function DeclineOrderModal({
  isDeclineOpen,
  setIsDeclineOpen,
  order,
  declineReason,
  setDeclineReason,
  availableItems,
  setAvailableItems,
  declineNote,
  setDeclineNote,
  handleDecline,
}: DeclineOrderProps) {
  return (
    <Modal
      isOpen={isDeclineOpen}
      onClose={() => setIsDeclineOpen(false)}
      variant="bottom-sheet"
      className="max-w-[390px] p-5 sm:p-6"
    >
      <h2 className="text-[16px] font-bold text-gray-900">
        Decline order {order.id}
      </h2>
      <p className="mt-1 text-[10.5px] leading-snug text-gray-500">
        The customer sees your reason and note; right away.
      </p>

      <fieldset className="mt-4 space-y-2.5">
        {[
          { value: "out-of-stock", label: "Item out of stock" },
          { value: "kitchen-closed", label: "Kitchen has closed" },
          { value: "others", label: "Others" },
        ].map((reason) => (
          <label
            key={reason.value}
            className="flex cursor-pointer items-center gap-2.5 text-[12px] font-medium text-gray-800"
          >
            <input
              type="radio"
              name="decline-reason"
              value={reason.value}
              checked={declineReason === reason.value}
              onChange={() => setDeclineReason(reason.value)}
              className="h-4 w-4 accent-[#0B84F3]"
            />
            <span>{reason.label}</span>
          </label>
        ))}
      </fieldset>

      {declineReason === "out-of-stock" && (
        <div className="mt-5">
          {[
            { key: "amala" as const, label: "Amala" },
            { key: "pizza" as const, label: "Ogba" },
            { key: "eba" as const, label: "Eba" },
          ].map((item) => (
            <div
              key={item.key}
              className="flex h-11 items-center justify-between border-t border-gray-100"
            >
              <span className="text-[12px] font-medium text-gray-800">
                {item.label}
              </span>
              <button
                type="button"
                role="switch"
                aria-checked={availableItems[item.key]}
                onClick={() =>
                  setAvailableItems((current) => ({
                    ...current,
                    [item.key]: !current[item.key],
                  }))
                }
                className={`relative h-6 w-11 rounded-full transition-colors ${
                  availableItems[item.key] ? "bg-[#0B84F3]" : "bg-gray-300"
                }`}
              >
                <span
                  className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow-sm transition-transform ${
                    availableItems[item.key]
                      ? "translate-x-[22px]"
                      : "translate-x-0.5"
                  }`}
                />
              </button>
            </div>
          ))}

          <div className="mt-1 border-t border-gray-100 pt-3">
            <div className="flex h-11 items-center justify-between">
              <span className="text-[12px] font-medium text-gray-800">
                Rounded yam
              </span>
              <button
                type="button"
                role="switch"
                aria-checked={false}
                className="relative h-6 w-11 rounded-full bg-[#61C0FF]"
              >
                <span className="absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-white shadow-sm" />
              </button>
            </div>

            <label className="mt-2 block">
              <span className="text-[11px] font-semibold text-gray-800">
                Note to customer (compulsory)
              </span>
              <textarea
                value={declineNote}
                onChange={(event) => setDeclineNote(event.target.value)}
                placeholder="Sorry, we've run out of Burgers, Spring roll and Chivita are still available."
                className="mt-2 h-16 w-full resize-none rounded-md border border-gray-200 bg-white px-3 py-2 text-[11px] leading-snug text-gray-700 outline-none placeholder:text-gray-400 focus:border-[#0B84F3]"
              />
            </label>
          </div>
        </div>
      )}

      {declineReason !== "out-of-stock" && (
        <label className="mt-5 block">
          <span className="text-[11px] font-semibold text-gray-800">
            Note to customer (optional)
          </span>
          <textarea
            value={declineNote}
            onChange={(event) => setDeclineNote(event.target.value)}
            placeholder="Add a short reason for the customer."
            className="mt-2 h-20 w-full resize-none rounded-md border border-gray-200 bg-white px-3 py-2 text-[11px] leading-snug text-gray-700 outline-none placeholder:text-gray-400 focus:border-[#0B84F3]"
          />
        </label>
      )}

      <div className="mt-5 grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={() => setIsDeclineOpen(false)}
          className="h-12 rounded-lg bg-gray-100 text-[12px] font-semibold text-gray-900"
        >
          Return to Menu
        </button>
        <button
          type="button"
          onClick={handleDecline}
          className="h-12 rounded-lg bg-[#F03A4A] text-[12px] font-bold text-white hover:bg-red-600"
        >
          Decline order
        </button>
      </div>
    </Modal>
  );
}

export default DeclineOrderModal;
