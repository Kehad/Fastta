import { Modal } from "@/components";
import React from "react";

interface ForwardRiderModalProps {
  isOpen: boolean;
  selectedRider: string;
  riders: string[];
  setSelectedRider: (rider: string) => void;
  onClose: () => void;
  onContinue: () => void;
}

export default function ForwardRiderModal({
  isOpen,
  selectedRider,
  riders,
  setSelectedRider,
  onClose,
  onContinue,
}: ForwardRiderModalProps): React.ReactElement | null {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      variant="bottom-sheet"
      className="max-w-[390px] rounded-t-2xl p-5"
    >
      <h2 className="text-[16px] font-bold text-gray-900">Forward to rider</h2>
      <p className="mt-1 text-[10.5px] text-gray-500">
        The rider sees your order right away.
      </p>

      <label className="mt-5 block">
        <span className="mb-2 block text-[11px] font-semibold text-gray-800">
          Select Rider
        </span>
        <select
          value={selectedRider}
          onChange={(event) => setSelectedRider(event.target.value)}
          className="h-11 w-full rounded-md border border-gray-200 bg-white px-3 text-[12px] text-gray-700 outline-none focus:border-primary"
        >
          {riders.map((rider) => (
            <option key={rider} value={rider}>
              {rider}
            </option>
          ))}
        </select>
      </label>

      <button
        type="button"
        onClick={onContinue}
        className="mt-5 h-12 w-full rounded-lg bg-[#0B84F3] text-[13px] font-semibold text-white"
      >
        Continue
      </button>
    </Modal>
  );
}
