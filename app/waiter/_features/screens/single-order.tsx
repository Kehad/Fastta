"use client";

import React, { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, Check, MessageSquare } from "lucide-react";
import DeclineOrderModal from "../../modals/decline-order";
import ForwardRiderModal from "../../modals/forward-rider";
import RiderConfirmationModal from "../../modals/rider-confirmation";
import { useWaiter, WaiterContextType } from "@waiter/context/WaiterContext";
import { WaiterOrder } from "@waiter/types";

export default function SingleOrderItem(): React.ReactElement {
  const router = useRouter();
  const params = useParams<{ id: string }>();
  const {
    orders,
    riders,
    acceptOrder,
    markOrderReady,
    serveOrder,
  }: WaiterContextType = useWaiter();
  const routeId = params?.id ? decodeURIComponent(params.id) : "";
  const matchingOrder =
    orders.find((item: WaiterOrder): boolean => item.id === routeId) ??
    orders.find((item: WaiterOrder): boolean => item.deliveryCode === routeId);
  const deliveryCode = matchingOrder?.deliveryCode ?? routeId;
  const isReadyToServe = matchingOrder?.status === "ready";
  const isAccepted =
    matchingOrder?.status === "accepted" ||
    matchingOrder?.status === "processing";
  const order = {
    orderId: matchingOrder?.id ?? `waiter-order-${deliveryCode}`,
    id: deliveryCode,
    table: matchingOrder?.tableNumber ?? "Unknown table",
    displayId: `#FT-${deliveryCode}`,
    type:
      matchingOrder?.orderType === "delivery"
        ? "Delivery"
        : matchingOrder?.orderType === "takeaway"
          ? "Take-away"
          : "Dine-in",
    avatarUrl: matchingOrder?.customerAvatarUrl,
    buyerNote: matchingOrder?.buyerNote,
    onBack: () => router.push("/waiter/orders"),
    onDecline: () => {},
    onAccept: () => {
      if (matchingOrder) {
        acceptOrder({ ...matchingOrder, status: "accepted" });
      }
    },
  };
  const [isDeclineOpen, setIsDeclineOpen] = useState(false);
  const [declineReason, setDeclineReason] = useState("out-of-stock");
  const [availableItems, setAvailableItems] = useState<Record<string, boolean>>(
    {
      amala: true,
      pizza: true,
      eba: true,
    },
  );
  const [declineNote, setDeclineNote] = useState("");
  const [isForwardRiderOpen, setIsForwardRiderOpen] = useState(false);
  const [isRiderConfirmationOpen, setIsRiderConfirmationOpen] = useState(false);
  const [selectedRider, setSelectedRider] = useState(riders[0] ?? "");
  const riderConfirmationCode =
    matchingOrder?.riderConfirmationCode ??
    (deliveryCode ? deliveryCode.slice(-4).padStart(4, "0") : "0000");

  const handleDecline = (): void => {
    order.onDecline();
    setIsDeclineOpen(false);
    router.push("/waiter/orders");
  };

  if (!matchingOrder) {
    return (
      <main className="flex min-h-dvh items-center justify-center bg-gray-100 px-6">
        <div className="w-full max-w-sm rounded-lg bg-surface p-8 text-center">
          <p className="text-sm font-bold text-ink">Order not found</p>
          <p className="mt-2 text-xs text-ink-muted">
            This order is not available in the current session.
          </p>
          <button
            type="button"
            onClick={order.onBack}
            className="mt-5 w-full rounded-lg bg-primary py-3 text-sm font-semibold text-white"
          >
            Back to orders
          </button>
        </div>
      </main>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center">
      {/* Mobile Container */}
      <div className="w-full max-w-md bg-white min-h-screen flex flex-col justify-between px-6 py-7 shadow-sm">
        <div>
          {/* Top Header */}
          <header className="flex items-center justify-between mb-7">
            <button
              onClick={order.onBack}
              className="flex items-center gap-3 text-gray-900 font-semibold text-lg hover:opacity-75 transition-opacity"
            >
              <ArrowLeft className="w-5 h-5 stroke-[2.2]" />
              <span>Order</span>
            </button>

            {order.avatarUrl && (
              <img
                src={order.avatarUrl}
                alt="Customer avatar"
                className="w-10 h-10 rounded-full object-cover bg-rose-200"
              />
            )}
          </header>

          {/* Table & Order Meta */}
          <div className="mb-7">
            <h1 className="text-[22px] font-bold text-gray-900 leading-tight">
              {order.table}
            </h1>
            <p className="text-sm text-gray-500 mt-1 font-medium">
              {order.displayId} &bull; {order.type}
            </p>
          </div>

          {isReadyToServe && (
            <section className="mb-8 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-blue-50 text-3xl font-extrabold text-primary">
                {deliveryCode}
              </div>
              <h2 className="mt-3 text-sm font-bold text-gray-900">
                Delivery Code
              </h2>
              <p className="mx-auto mt-1 max-w-[180px] text-xs text-gray-600">
                Use this code to serve the food.
              </p>
            </section>
          )}

          <section>
            <h2 className="text-[15px] font-bold text-gray-900 mb-3 ml-2">
              {isReadyToServe ? "Confirm before you serve" : "Items"}
            </h2>

            <div className="border border-gray-200/80 rounded-2xl p-4 shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
              <ul className="space-y-3 text-[14px] text-gray-800 font-normal">
                {matchingOrder && matchingOrder.items.length > 0
                  ? matchingOrder.items.map((item) => (
                      <li key={item.name} className="flex items-center gap-2">
                        {isReadyToServe && (
                          <span className="flex h-4 w-4 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                            <Check className="h-3 w-3" />
                          </span>
                        )}
                        <span>
                          {item.quantity}x {item.name}
                        </span>
                      </li>
                    ))
                  : null}
              </ul>

              {order.buyerNote && (
                <div className="mt-4 bg-[#F3F4F6] rounded-xl p-3 flex items-start gap-3">
                  <MessageSquare className="w-4 h-4 text-gray-500 shrink-0 mt-0.5 stroke-[1.75]" />
                  <p className="text-[12px] leading-snug text-gray-500">
                    <span className="font-semibold text-gray-800">
                      Note from the buyer:
                    </span>{" "}
                    {order.buyerNote}
                  </p>
                </div>
              )}
            </div>
          </section>

          {isReadyToServe && (
            <button
              type="button"
              className="mt-10 flex w-full items-center justify-center gap-2 py-3 text-sm font-semibold text-gray-700"
            >
              Notify Customer <MessageSquare className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* Bottom Action Buttons */}
        <footer className="pt-8 pb-2">
          {isReadyToServe ? (
            <>
              <button
                type="button"
                onClick={() => setIsForwardRiderOpen(true)}
                className="w-full rounded-xl bg-primary py-3.5 text-[15px] font-semibold text-white shadow-sm transition-colors hover:bg-primary-hover"
              >
                Mark as delivered
              </button>
              <button
                type="button"
                onClick={order.onBack}
                className="mt-2 w-full py-3 text-sm font-semibold text-gray-700"
              >
                Back to orders
              </button>
            </>
          ) : isAccepted ? (
            <button
              type="button"
              onClick={() => markOrderReady(order.orderId)}
              className="w-full rounded-xl bg-primary py-3.5 text-[15px] font-semibold text-white shadow-sm transition-colors hover:bg-primary-hover"
            >
              Mark as ready
            </button>
          ) : (
            <div className="grid grid-cols-2 gap-4">
              <button
                onClick={() => setIsDeclineOpen(true)}
                className="w-full rounded-xl py-3.5 text-[15px] font-semibold text-gray-900 transition-colors hover:bg-gray-100"
              >
                Decline
              </button>
              <button
                onClick={order.onAccept}
                className="w-full rounded-xl bg-primary py-3.5 text-[15px] font-semibold text-white shadow-sm transition-colors hover:bg-primary-hover"
              >
                Accept
              </button>
            </div>
          )}
        </footer>
      </div>

      <ForwardRiderModal
        isOpen={isForwardRiderOpen}
        selectedRider={selectedRider}
        riders={riders}
        setSelectedRider={setSelectedRider}
        onClose={() => setIsForwardRiderOpen(false)}
        onContinue={() => {
          setIsForwardRiderOpen(false);
          setIsRiderConfirmationOpen(true);
        }}
      />

      <RiderConfirmationModal
        isOpen={isRiderConfirmationOpen}
        confirmationCode={riderConfirmationCode}
        onClose={() => setIsRiderConfirmationOpen(false)}
        onContinue={() => {
          serveOrder(order.orderId);
          setIsRiderConfirmationOpen(false);
          router.push("/waiter/orders");
        }}
      />

      <DeclineOrderModal
        isDeclineOpen={isDeclineOpen}
        setIsDeclineOpen={setIsDeclineOpen}
        order={order}
        declineReason={declineReason}
        setDeclineReason={setDeclineReason}
        availableItems={availableItems}
        setAvailableItems={setAvailableItems}
        declineNote={declineNote}
        setDeclineNote={setDeclineNote}
        handleDecline={handleDecline}
      />
    </div>
  );
}
