import React, { useState } from "react";
import { useOrder, OrderContextType } from "@/user/context/OrderContext";
import { Button } from "@/components/ui/Button";
import { defaultBankDetails } from "@/user/data/mockData";
import { Copy, Check } from "lucide-react";

export interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onPaymentConfirmed: () => void;
}

export function PaymentModal({
  isOpen,
  onClose,
  onPaymentConfirmed,
}: PaymentModalProps): React.ReactElement | null {
  const { total }: OrderContextType = useOrder();
  const [copied, setCopied] = useState<boolean>(false);

  if (!isOpen) return null;

  const displayAmount: number = total > 0 ? total : 4800;

  const handleCopyAccount = (): void => {
    void navigator.clipboard.writeText(defaultBankDetails.accountNumber);
    setCopied(true);
    setTimeout((): void => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-xs transition-opacity animate-in fade-in duration-200">
      <div className="w-full max-w-sm bg-white rounded-3xl p-6 shadow-2xl animate-in zoom-in-95 duration-200 text-gray-900">
        {/* Title */}
        <h3 className="text-center font-bold text-sm text-gray-900 mb-5">
          Make Payment to this Account
        </h3>

        {/* Account Details Box */}
        <div className="space-y-3 text-xs mb-6">
          <div className="flex justify-between items-center text-gray-600">
            <span>Amount</span>
            <span className="font-bold text-gray-900">
              ₦{displayAmount.toLocaleString("en-NG", { minimumFractionDigits: 2 })}
            </span>
          </div>

          <div className="flex justify-between items-center text-gray-600">
            <span>Bank Name</span>
            <span className="font-semibold text-gray-900">
              {defaultBankDetails.bankName}
            </span>
          </div>

          <div className="flex justify-between items-center text-gray-600">
            <span>Account number</span>
            <div className="flex items-center gap-1.5 font-bold text-gray-900">
              <span>{defaultBankDetails.accountNumber}</span>
              <button
                type="button"
                onClick={handleCopyAccount}
                className="p-1 text-gray-400 hover:text-blue-600 transition-colors"
                title="Copy account number"
              >
                {copied ? (
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
              </button>
            </div>
          </div>

          <div className="flex justify-between items-center text-gray-600">
            <span>Account name</span>
            <span className="font-semibold text-gray-900">
              {defaultBankDetails.accountName}
            </span>
          </div>
        </div>

        {/* Buttons */}
        <div className="space-y-2.5">
          <Button
            size="lg"
            fullWidth
            onClick={onPaymentConfirmed}
            className="rounded-xl shadow-md text-sm font-bold bg-[#0084FF] hover:bg-[#0077E6]"
          >
            I&apos;ve made payment
          </Button>

          <button
            type="button"
            onClick={onClose}
            className="w-full py-2 text-xs font-semibold text-gray-600 hover:text-gray-900 transition-colors"
          >
            Go back
          </button>
        </div>
      </div>
    </div>
  );
}
