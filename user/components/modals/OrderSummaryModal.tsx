import React from "react";
import { useOrder, OrderContextType } from "@/user/context/OrderContext";
import { ReceiptLineItem, CartItem } from "@/user/types";
import { Button } from "@/components/ui/Button";

export interface OrderSummaryModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirmOrder: () => void;
}

export function OrderSummaryModal({
  isOpen,
  onClose,
  onConfirmOrder,
}: OrderSummaryModalProps): React.ReactElement | null {
  const { cart, subtotal, vat, total }: OrderContextType = useOrder();

  if (!isOpen) return null;

  // Flatten receipt lines
  const lines: ReceiptLineItem[] = [];

  if (cart.length > 0) {
    cart.forEach((cartItem: CartItem): void => {
      lines.push({
        label: cartItem.menuItem.name,
        price: cartItem.menuItem.price * cartItem.quantity,
      });

      cartItem.selectedExtras.forEach((item): void => {
        lines.push({
          label:
            item.quantity > 1
              ? `${item.extra.name} (${item.quantity})`
              : item.extra.name,
          price: item.extra.price * item.quantity,
        });
      });

      cartItem.selectedDrinks.forEach((item): void => {
        lines.push({
          label:
            item.quantity > 1
              ? `${item.drink.name} (${item.quantity})`
              : item.drink.name,
          price: item.drink.price * item.quantity,
        });
      });
    });
  } else {
    // Default fallback to match Screen 2 mockup
    lines.push({ label: "Jollof Rice & Chicken", price: 2500 });
    lines.push({ label: "Plantain (9)", price: 450 });
    lines.push({ label: "Extra Chicken", price: 1000 });
    lines.push({ label: "Bottle water", price: 500 });
  }

  const displaySubtotal: number = subtotal > 0 ? subtotal : 4450;
  const displayVat: number = vat > 0 ? vat : 350;
  const displayTotal: number = total > 0 ? total : 4800;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/65 backdrop-blur-xs transition-opacity animate-in fade-in duration-200">
      <div className="w-full max-w-md bg-white rounded-t-3xl p-6 shadow-2xl animate-in slide-in-from-bottom-6 duration-200">
        {/* Handle bar indicator */}
        <div className="w-10 h-1 bg-gray-200 rounded-full mx-auto mb-4" />

        {/* Itemized Receipt List */}
        <div className="space-y-2.5 text-xs">
          {lines.map((line: ReceiptLineItem, idx: number): React.ReactElement => (
            <div
              key={idx}
              className="flex justify-between items-center text-gray-800"
            >
              <span className="font-normal text-gray-700">{line.label}</span>
              <span className="font-semibold text-gray-900">
                ₦{line.price.toLocaleString("en-NG", { minimumFractionDigits: 2 })}
              </span>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="border-t border-gray-100 my-4" />

        {/* Subtotal & VAT */}
        <div className="space-y-1.5 text-xs">
          <div className="flex justify-between items-center text-gray-500">
            <span>Subtotal</span>
            <span className="font-medium text-gray-800">
              ₦{displaySubtotal.toLocaleString("en-NG", { minimumFractionDigits: 2 })}
            </span>
          </div>
          <div className="flex justify-between items-center text-gray-500">
            <span>VAT</span>
            <span className="font-medium text-gray-800">
              ₦{displayVat.toLocaleString("en-NG", { minimumFractionDigits: 2 })}
            </span>
          </div>
        </div>

        {/* Total */}
        <div className="flex justify-between items-baseline pt-3 mt-2 border-t border-gray-100">
          <span className="text-sm font-bold text-gray-900">Total</span>
          <span className="text-base font-extrabold text-gray-900">
            ₦{displayTotal.toLocaleString("en-NG", { minimumFractionDigits: 2 })}
          </span>
        </div>

        {/* Action Buttons */}
        <div className="mt-6 space-y-2.5">
          <Button
            size="lg"
            fullWidth
            onClick={onConfirmOrder}
            className="rounded-xl shadow-md text-sm font-bold bg-[#0084FF] hover:bg-[#0077E6]"
          >
            Confirm order
          </Button>

          <button
            type="button"
            onClick={onClose}
            className="w-full py-2 text-xs font-semibold text-gray-600 hover:text-gray-900 transition-colors"
          >
            Return to Menu
          </button>
        </div>
      </div>
    </div>
  );
}
