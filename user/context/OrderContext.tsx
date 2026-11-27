"use client";

import React, { createContext, useContext, useState } from "react";
import { CartItem, OrderType, ActiveOrder, OrderProgressStep } from "@/user/types";
import { defaultBankDetails, initialCurrentOrders } from "@/user/data/mockData";

export interface OrderContextType {
  orderType: OrderType;
  setOrderType: (type: OrderType) => void;
  cart: CartItem[];
  addToCart: (item: CartItem) => void;
  removeFromCart: (index: number) => void;
  clearCart: () => void;
  subtotal: number;
  vat: number;
  total: number;
  itemCount: number;

  // Active Single Order Tracking (Screen 4 & 7)
  activeOrder: ActiveOrder | null;
  createActiveOrder: () => ActiveOrder;
  updateOrderStep: (step: OrderProgressStep) => void;
  clearActiveOrder: () => void;

  // Current Multi-Orders (Screen 10)
  currentOrders: ActiveOrder[];

  // Waiter Notification Modal (Screen 8)
  isWaiterModalOpen: boolean;
  setIsWaiterModalOpen: (open: boolean) => void;

  // Modals
  isSummaryModalOpen: boolean;
  setIsSummaryModalOpen: (open: boolean) => void;
  isPaymentModalOpen: boolean;
  setIsPaymentModalOpen: (open: boolean) => void;
}

export interface OrderProviderProps {
  children: React.ReactNode;
}

const OrderContext = createContext<OrderContextType | undefined>(undefined);

export function OrderProvider({ children }: OrderProviderProps): React.ReactElement {
  const [orderType, setOrderType] = useState<OrderType>("dine-in");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [activeOrder, setActiveOrder] = useState<ActiveOrder | null>(null);
  const [currentOrders, setCurrentOrders] = useState<ActiveOrder[]>(initialCurrentOrders);

  const [isWaiterModalOpen, setIsWaiterModalOpen] = useState<boolean>(false);
  const [isSummaryModalOpen, setIsSummaryModalOpen] = useState<boolean>(false);
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState<boolean>(false);

  // Pricing calculations
  const subtotal: number = cart.reduce((acc: number, cartItem: CartItem): number => {
    let itemTotal: number = cartItem.menuItem.price * cartItem.quantity;
    cartItem.selectedExtras.forEach((extra): void => {
      itemTotal += extra.extra.price * extra.quantity;
    });
    cartItem.selectedDrinks.forEach((drink): void => {
      itemTotal += drink.drink.price * drink.quantity;
    });
    return acc + itemTotal;
  }, 0);

  const vat: number = Math.round(subtotal * 0.075);
  const total: number = subtotal + vat;
  const itemCount: number = cart.reduce((acc: number, curr: CartItem): number => acc + curr.quantity, 0);

  const addToCart = (newItem: CartItem): void => {
    setCart((prev: CartItem[]): CartItem[] => [...prev, newItem]);
  };

  const removeFromCart = (index: number): void => {
    setCart((prev: CartItem[]): CartItem[] => prev.filter((_, i: number): boolean => i !== index));
  };

  const clearCart = (): void => {
    setCart([]);
  };

  const createActiveOrder = (): ActiveOrder => {
    const newOrder: ActiveOrder = {
      orderId: "#FT-2022",
      tableNumber: "Table 14",
      deliveryCode: "96",
      queueCount: 10,
      step: "confirmed",
      orderType,
      items: [...cart],
      subtotal: subtotal > 0 ? subtotal : 4450,
      vat: vat > 0 ? vat : 350,
      total: total > 0 ? total : 4800,
      statusText: "Under Processing",
      paymentDetails: {
        amount: total > 0 ? total : 4800,
        bankName: defaultBankDetails.bankName,
        accountNumber: defaultBankDetails.accountNumber,
        accountName: defaultBankDetails.accountName,
      },
    };
    setActiveOrder(newOrder);
    setCurrentOrders((prev: ActiveOrder[]): ActiveOrder[] => [
      newOrder,
      ...prev.filter((o: ActiveOrder): boolean => o.deliveryCode !== newOrder.deliveryCode),
    ]);
    return newOrder;
  };

  const updateOrderStep = (step: OrderProgressStep): void => {
    if (activeOrder) {
      setActiveOrder({ ...activeOrder, step });
      if (step === "ready") {
        setIsWaiterModalOpen(true);
      }
    }
  };

  const clearActiveOrder = (): void => {
    setActiveOrder(null);
  };

  return (
    <OrderContext.Provider
      value={{
        orderType,
        setOrderType,
        cart,
        addToCart,
        removeFromCart,
        clearCart,
        subtotal,
        vat,
        total,
        itemCount,

        activeOrder,
        createActiveOrder,
        updateOrderStep,
        clearActiveOrder,

        currentOrders,

        isWaiterModalOpen,
        setIsWaiterModalOpen,

        isSummaryModalOpen,
        setIsSummaryModalOpen,
        isPaymentModalOpen,
        setIsPaymentModalOpen,
      }}
    >
      {children}
    </OrderContext.Provider>
  );
}

export function useOrder(): OrderContextType {
  const context = useContext(OrderContext);
  if (!context) {
    throw new Error("useOrder must be used within an OrderProvider");
  }
  return context;
}
