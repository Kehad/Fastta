import { Modal } from "@/components";
import React from "react";

interface RiderConfirmationModalProps {
  isOpen: boolean;
  confirmationCode: string;
  onClose: () => void;
  onContinue: () => void;
}

export default function RiderConfirmationModal({
  isOpen,
  confirmationCode,
  onClose,
  onContinue,
}: RiderConfirmationModalProps): React.ReactElement | null {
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

      <div className="mt-5 flex justify-center">
        <div className="flex h-20 w-52 items-center justify-center rounded-lg border border-[#0B84F3]/20 bg-[#F7F9FC]">
          <span className="text-[42px] font-extrabold leading-none text-[#0B84F3]">
            {confirmationCode}
          </span>
        </div>
      </div>

      <p className="mt-3 text-center text-[12px] font-bold text-gray-900">
        Rider Confirmation Code
      </p>
      <p className="mt-1 text-center text-[9.5px] leading-snug text-gray-500">
        Share this code with your rider when they arrive
      </p>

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
