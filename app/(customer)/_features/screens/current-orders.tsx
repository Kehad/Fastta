"use client";

import React from "react";
import { useOrder, OrderContextType } from "@customer/context/OrderContext";
import { useOrderRouter, OrderRouter } from "@customer/hooks/useOrderRouter";
import { ActiveOrder, CartItem, ReceiptLineItem } from "@customer/types";
import { ArrowLeft, ShoppingBag, Trash2 } from "lucide-react";

export default function CurrentOrdersPage(): React.ReactElement {
  const router: OrderRouter = useOrderRouter();
  const {
    currentOrders,
    clearOrderForMenu,
    removeCurrentOrder,
  }: OrderContextType = useOrder();

  const handleSelectOrder = (deliveryCode: string): void => {
    void router.push(`/order-status?code=${encodeURIComponent(deliveryCode)}`);
  };

  const handleGoBack = (): void => {
    router.goBack();
  };

  const handleGoToMenu = (): void => {
    clearOrderForMenu();
    void router.goToMenu();
  };

  const handleRemoveOrder = (
    event: React.MouseEvent<HTMLButtonElement>,
    orderId: string,
  ): void => {
    event.stopPropagation();
    removeCurrentOrder(orderId);
  };

  return (
    <div className="flex-1 flex flex-col bg-white overflow-y-auto no-scrollbar">
      {/* Top Header */}
      <div className="px-4 py-4 border-b border-gray-100 flex items-center justify-between sticky top-0 bg-white/95 backdrop-blur-md z-20">
        <button
          type="button"
          onClick={handleGoBack}
          className="p-1.5 -ml-1.5 rounded-lg text-gray-600 hover:text-gray-900 hover:bg-gray-100 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h1 className="text-sm font-bold text-gray-900">Current Orders</h1>
        <div className="w-6" /> {/* spacer */}
      </div>

      {/* Orders List */}
      <div className="p-4 space-y-4 pb-20 flex-1 flex flex-col">
        {currentOrders.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center py-16 px-4">
            <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center text-gray-400 mb-3">
              <ShoppingBag className="w-6 h-6" />
            </div>
            <p className="text-sm font-semibold text-gray-900">No active orders</p>
            <p className="text-xs text-gray-500 mt-1 mb-5">
              You don&apos;t have any orders in progress right now.
            </p>
            <button
              type="button"
              onClick={handleGoToMenu}
              className="px-5 py-2.5 rounded-xl bg-[#0084FF] text-white text-xs font-semibold hover:bg-blue-600 transition-colors cursor-pointer"
            >
              Browse Menu
            </button>
          </div>
        ) : (
          <>
            {currentOrders.map((order: ActiveOrder, orderIdx: number): React.ReactElement => {
              const items: ReceiptLineItem[] = (order.items ?? []).map(
                (ci: CartItem): ReceiptLineItem => ({
                  label:
                    ci.quantity > 1
                      ? `${ci.menuItem.name} (${ci.quantity})`
                      : ci.menuItem.name,
                  price: ci.menuItem.price * ci.quantity,
                })
              );

              return (
                <div
                  key={order.orderId || orderIdx}
                  onClick={(): void => handleSelectOrder(order.deliveryCode)}
                  className="bg-white rounded-2xl border border-gray-200/90 shadow-xs p-4 space-y-3 cursor-pointer hover:border-blue-300 transition-all active:scale-[0.99]"
                >
                  {/* Header with Code and Status Pill */}
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-black text-[#0084FF] tracking-tight">
                      {order.deliveryCode}
                    </span>
                    <div className="flex items-center gap-2">
                      <span className="px-3 py-1 rounded-full text-[11px] font-semibold bg-blue-50 text-[#0084FF] border border-blue-100">
                        On Pick Up
                      </span>
                      <button
                        type="button"
                        aria-label={`Remove order ${order.deliveryCode}`}
                        onClick={(event: React.MouseEvent<HTMLButtonElement>): void =>
                          handleRemoveOrder(event, order.orderId)
                        }
                        className="p-2 rounded-lg text-gray-500 hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Itemized lines */}
                  {items.length > 0 && (
                    <div className="space-y-1.5 text-xs text-gray-700">
                      {items.map((it: ReceiptLineItem, idx: number): React.ReactElement => (
                        <div key={idx} className="flex justify-between items-center">
                          <span>{it.label}</span>
                          <span className="font-semibold text-gray-900">
                            ₦{it.price.toLocaleString("en-NG", { minimumFractionDigits: 2 })}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Subtotal & VAT */}
                  <div className="border-t border-gray-100 pt-2.5 space-y-1 text-xs text-gray-500">
                    <div className="flex justify-between">
                      <span>Subtotal</span>
                      <span className="font-medium text-gray-800">
                        ₦{order.subtotal.toLocaleString("en-NG", { minimumFractionDigits: 2 })}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>VAT</span>
                      <span className="font-medium text-gray-800">
                        ₦{order.vat.toLocaleString("en-NG", { minimumFractionDigits: 2 })}
                      </span>
                    </div>
                  </div>

                  {/* Total */}
                  <div className="flex justify-between items-baseline pt-2 border-t border-gray-100">
                    <span className="text-xs font-bold text-gray-900">Total</span>
                    <span className="text-sm font-black text-gray-900">
                      ₦{order.total.toLocaleString("en-NG", { minimumFractionDigits: 2 })}
                    </span>
                  </div>

                  {/* Status Bar / Strip */}
                  <div className="pt-2">
                    <div className="w-full py-1.5 px-3 rounded-lg bg-amber-500 text-white text-[11px] font-bold text-center tracking-wide">
                      {order.statusText || "Under Processing"}
                    </div>
                  </div>
                </div>
              );
            })}

            {/* Go to Menu Link */}
            <div className="pt-2 text-center">
              <button
                type="button"
                onClick={handleGoToMenu}
                className="text-xs font-semibold text-gray-600 hover:text-gray-900 transition-colors py-2 cursor-pointer"
              >
                Go to Menu
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}