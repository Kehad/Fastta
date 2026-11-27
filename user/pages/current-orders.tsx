import React from "react";
import { useOrder, OrderContextType } from "@/user/context/OrderContext";
import { useOrderRouter, OrderRouter } from "@/user/hooks/useOrderRouter";
import { ActiveOrder, CartItem, ReceiptLineItem } from "@/user/types";
import { ArrowLeft } from "lucide-react";

export default function CurrentOrdersPage(): React.ReactElement {
  const router: OrderRouter = useOrderRouter();
  const { currentOrders }: OrderContextType = useOrder();

  const handleSelectOrder = (deliveryCode: string): void => {
    void router.push(`/order-status?code=${encodeURIComponent(deliveryCode)}`);
  };

  const handleGoBack = (): void => {
    router.goBack();
  };

  const handleGoToMenu = (): void => {
    void router.goToMenu();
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

      {/* Orders List matching Screen 10 */}
      <div className="p-4 space-y-4 pb-20">
        {currentOrders.map((order: ActiveOrder, orderIdx: number): React.ReactElement => {
          const items: ReceiptLineItem[] =
            order.items && order.items.length > 0
              ? order.items.map((ci: CartItem): ReceiptLineItem => ({
                  label: ci.menuItem.name,
                  price: ci.menuItem.price * ci.quantity,
                }))
              : order.deliveryCode === "124"
              ? [
                  { label: "Semovita (1 wrap)", price: 1000 },
                  { label: "Ewedu and Gbegiri", price: 500 },
                  { label: "2 Beef", price: 2400 },
                  { label: "1 Egg", price: 300 },
                  { label: "1 Fanta", price: 500 },
                ]
              : [
                  { label: "Jollof Rice & Chicken", price: 2500 },
                  { label: "Plantain (9)", price: 450 },
                  { label: "Extra Chicken", price: 1000 },
                  { label: "Bottle water", price: 500 },
                ];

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
                <span className="px-3 py-1 rounded-full text-[11px] font-semibold bg-blue-50 text-[#0084FF] border border-blue-100">
                  On Pick Up
                </span>
              </div>

              {/* Itemized lines */}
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
      </div>
    </div>
  );
}
