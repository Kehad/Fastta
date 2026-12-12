"use client";

import React from "react";
import { useOrder, OrderContextType } from "@customer/context/OrderContext";
import { useOrderRouter, OrderRouter } from "@customer/hooks/useOrderRouter";
import { CartItem, ReceiptLineItem } from "@customer/types";
import { Button } from "@/components/ui/Button";
import { ArrowLeft } from "lucide-react";

export default function CheckoutPage(): React.ReactElement {
  const router: OrderRouter = useOrderRouter();
  const {
    cart,
    subtotal,
    vat,
    total,
    clearOrderForMenu,
    createActiveOrder,
  }: OrderContextType = useOrder();

  const handleGoToMenu = (): void => {
    clearOrderForMenu();
    void router.goToMenu();
  };

  const handleGoBack = (): void => {
    router.goBack();
  };

  const handleConfirmOrder = (): void => {
    createActiveOrder();
    void router.push("/order-success");
  };

  if (cart.length === 0) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-6 text-center bg-white">
        <h2 className="text-lg font-bold text-gray-900 mb-1">Your order is empty</h2>
        <p className="text-xs text-gray-500 mb-6">
          Explore our menu and add your favorite meals.
        </p>
        <Button size="md" onClick={handleGoToMenu} className="rounded-xl">
          Return to Menu
        </Button>
      </div>
    );
  }

  // Flatten lines for receipt
  const lines: ReceiptLineItem[] = [];

  cart.forEach((cartItem: CartItem): void => {
    lines.push({
      label: cartItem.menuItem.name,
      price: cartItem.menuItem.price * cartItem.quantity,
    });

    if (cartItem.selectedSoup) {
      lines.push({
        label: cartItem.selectedSoup.name,
        price: cartItem.selectedSoup.price || 0,
      });
    }

    if (cartItem.selectedProteins) {
      cartItem.selectedProteins.forEach((p): void => {
        lines.push({
          label: p.quantity > 1 ? `${p.quantity} ${p.protein.name}` : p.protein.name,
          price: p.protein.price * p.quantity,
        });
      });
    }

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

  return (
    <div className="flex-1 flex flex-col bg-white">
      {/* Top Header */}
      <div className="px-4 py-4 border-b border-gray-100 flex items-center justify-between">
        <button
          type="button"
          onClick={handleGoBack}
          className="p-1.5 -ml-1.5 rounded-lg text-gray-600 hover:text-gray-900 hover:bg-gray-100 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h1 className="text-sm font-bold text-gray-900">Order Summary</h1>
        <div className="w-6" /> {/* spacer */}
      </div>

      {/* Main Order Content */}
      <div className="flex-1 p-6 flex flex-col justify-between overflow-y-auto no-scrollbar">
        <div>
          {/* Itemized List matching Screen 4 */}
          <div className="space-y-3 text-xs">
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
          <div className="border-t border-gray-100 my-5" />

          {/* Subtotal & VAT */}
          <div className="space-y-2 text-xs">
            <div className="flex justify-between items-center text-gray-500">
              <span>Subtotal</span>
              <span className="font-medium text-gray-800">
                ₦{subtotal.toLocaleString("en-NG", { minimumFractionDigits: 2 })}
              </span>
            </div>
            <div className="flex justify-between items-center text-gray-500">
              <span>VAT</span>
              <span className="font-medium text-gray-800">
                ₦{vat.toLocaleString("en-NG", { minimumFractionDigits: 2 })}
              </span>
            </div>
          </div>

          {/* Total */}
          <div className="flex justify-between items-baseline pt-4 mt-3 border-t border-gray-100">
            <span className="text-sm font-bold text-gray-900">Total</span>
            <span className="text-base font-extrabold text-gray-900">
              ₦{total.toLocaleString("en-NG", { minimumFractionDigits: 2 })}
            </span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-8 space-y-3 pt-4 border-t border-gray-100">
          <Button
            size="lg"
            fullWidth
            onClick={handleConfirmOrder}
            className="rounded-xl shadow-md text-sm font-bold bg-[#0084FF] hover:bg-[#0077E6]"
          >
            Confirm order
          </Button>

          <button
            type="button"
            onClick={handleGoToMenu}
            className="w-full py-2 text-xs font-semibold text-gray-600 hover:text-gray-900 transition-colors cursor-pointer"
          >
            Return to Menu
          </button>
        </div>
      </div>
    </div>
  );
}
