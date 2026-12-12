import React, { useState } from "react";
import { useOrder, OrderContextType } from "@customer/context/OrderContext";
import { Button, Modal, Text } from "@/components";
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
  const { total, activeOrder }: OrderContextType = useOrder();
  const [copied, setCopied] = useState<boolean>(false);

  if (!isOpen) return null;

  const displayAmount: number = total;
  const paymentDetails = activeOrder?.paymentDetails;

  const handleCopyAccount = (): void => {
    if (!paymentDetails?.accountNumber) return;
    void navigator.clipboard.writeText(paymentDetails.accountNumber);
    setCopied(true);
    setTimeout((): void => setCopied(false), 2000);
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} variant="center">
      {/* Title */}
      <Text
        as="h3"
        variant="h3"
        weight="bold"
        className="block text-center mb-5"
      >
        Make Payment to this Account
      </Text>

      {/* Account Details Box */}
      <div className="space-y-3 mb-6">
        <div className="flex justify-between items-center">
          <Text variant="body" tone="secondary">
            Amount
          </Text>
          <Text variant="body" weight="bold">
            ₦
            {displayAmount.toLocaleString("en-NG", {
              minimumFractionDigits: 2,
            })}
          </Text>
        </div>

        <div className="flex justify-between items-center">
          <Text variant="body" tone="secondary">
            Bank Name
          </Text>
          <Text variant="body" weight="semibold">
            {paymentDetails?.bankName || "Not available"}
          </Text>
        </div>

        <div className="flex justify-between items-center">
          <Text variant="body" tone="secondary">
            Account number
          </Text>
          <div className="flex items-center gap-1.5">
            <Text variant="body" weight="bold">
              {paymentDetails?.accountNumber || "Not available"}
            </Text>
            <button
              type="button"
              onClick={handleCopyAccount}
              className="p-1 text-ink-muted hover:text-primary transition-colors cursor-pointer"
              title="Copy account number"
            >
              {copied ? (
                <Check className="w-3.5 h-3.5 text-brand-green" />
              ) : (
                <Copy className="w-3.5 h-3.5" />
              )}
            </button>
          </div>
        </div>

        <div className="flex justify-between items-center">
          <Text variant="body" tone="secondary">
            Account name
          </Text>
          <Text variant="body" weight="semibold">
            {paymentDetails?.accountName || "Not available"}
          </Text>
        </div>
      </div>

      {/* Buttons */}
      <div className="space-y-2.5">
        <Button size="lg" fullWidth onClick={onPaymentConfirmed}>
          I&apos;ve made payment
        </Button>

        <button
          type="button"
          onClick={onClose}
          className="w-full py-2 text-xs font-semibold text-ink-secondary hover:text-ink transition-colors cursor-pointer font-sans"
        >
          Go back
        </button>
      </div>
    </Modal>
  );
}
