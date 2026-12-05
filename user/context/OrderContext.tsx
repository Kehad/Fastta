"use client";

import React, { createContext, useContext, useState } from "react";
import {
  CartItem,
  OrderType,
  ActiveOrder,
  OrderProgressStep,
  DeliveryDetails,
} from "@/user/types";
import { defaultBankDetails, initialCurrentOrders } from "@/user/data/mockData";

export interface OrderContextType {
  orderType: OrderType;
  setOrderType: (type: OrderType) => void;
  plateCount: number;
  setPlateCount: (count: number) => void;
  activePlate: number;
  setActivePlate: (plate: number) => void;
  addPlate: () => void;
  hasConfirmedPlateCount: boolean;
  setHasConfirmedPlateCount: (confirmed: boolean) => void;
  deliveryDetails: DeliveryDetails;
  setDeliveryDetails: (details: DeliveryDetails) => void;
  cart: CartItem[];
  addToCart: (item: CartItem) => void;
  removeFromCart: (index: number) => void;
  clearCart: () => void;
  subtotal: number;
  packagingFee: number;
  deliveryFee: number;
  vat: number;
  total: number;
  itemCount: number;

  // Active Single Order Tracking
  activeOrder: ActiveOrder | null;
  createActiveOrder: () => ActiveOrder;
  updateOrderStep: (step: OrderProgressStep) => void;
  clearActiveOrder: () => void;

  // Current Multi-Orders
  currentOrders: ActiveOrder[];

  // Modals
  isWaiterModalOpen: boolean;
  setIsWaiterModalOpen: (open: boolean) => void;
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
  const [orderType, setOrderType] = useState<OrderType>("delivery");
  const [plateCount, setPlateCount] = useState<number>(1);
  const [activePlate, setActivePlate] = useState<number>(1);
  const [hasConfirmedPlateCount, setHasConfirmedPlateCount] = useState<boolean>(false);
  const [deliveryDetails, setDeliveryDetails] = useState<DeliveryDetails>({
    landmark: "Mushin",
    address: "No 12, Alimosho street, Egbeda",
  });

  const [cart, setCart] = useState<CartItem[]>([]);
  const [activeOrder, setActiveOrder] = useState<ActiveOrder | null>(null);
  const [currentOrders, setCurrentOrders] = useState<ActiveOrder[]>(initialCurrentOrders);

  const [isWaiterModalOpen, setIsWaiterModalOpen] = useState<boolean>(false);
  const [isSummaryModalOpen, setIsSummaryModalOpen] = useState<boolean>(false);
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState<boolean>(false);

  const addPlate = (): void => {
    setPlateCount((prev: number): number => {
      const next: number = prev + 1;
      setActivePlate(next);
      return next;
    });
  };

  // Pricing calculations
  const subtotal: number = cart.reduce((acc: number, cartItem: CartItem): number => {
    let itemTotal: number = cartItem.menuItem.price * cartItem.quantity;
    if (cartItem.wrapsCount && cartItem.wrapsCount > 1) {
      itemTotal += (cartItem.wrapsCount - 1) * 500;
    }
    if (cartItem.selectedSoup?.price) {
      itemTotal += cartItem.selectedSoup.price;
    }
    if (cartItem.selectedProteins) {
      cartItem.selectedProteins.forEach((p): void => {
        itemTotal += p.protein.price * p.quantity;
      });
    }
    cartItem.selectedExtras.forEach((extra): void => {
      itemTotal += extra.extra.price * extra.quantity;
    });
    cartItem.selectedDrinks.forEach((drink): void => {
      itemTotal += drink.drink.price * drink.quantity;
    });
    return acc + itemTotal;
  }, 0);

  const packagingFee: number =
    orderType === "delivery" || orderType === "take-away" ? 350 : 0;
  const deliveryFee: number = orderType === "delivery" ? 500 : 0;
  const vat: number = Math.round(subtotal * 0.075);
  const total: number = subtotal + packagingFee + deliveryFee + vat;
  const itemCount: number = cart.reduce((acc: number, curr: CartItem): number => acc + curr.quantity, 0);

  const addToCart = (newItem: CartItem): void => {
    setCart((prev: CartItem[]): CartItem[] => [
      ...prev,
      { ...newItem, plateIndex: activePlate },
    ]);
  };

  const removeFromCart = (index: number): void => {
    setCart((prev: CartItem[]): CartItem[] => prev.filter((_, i: number): boolean => i !== index));
  };

  const clearCart = (): void => {
    setCart([]);
  };

  const createActiveOrder = (): ActiveOrder => {
    const fallbackSubtotal: number = 4450;
    const fallbackTotal: number = fallbackSubtotal + packagingFee + deliveryFee + 350;

    const newOrder: ActiveOrder = {
      orderId: "#FT-2022",
      tableNumber: orderType === "dine-in" ? "Table 14" : "Delivery",
      deliveryCode: "96",
      queueCount: 10,
      step: "confirmed",
      orderType,
      items: [...cart],
      subtotal: subtotal > 0 ? subtotal : fallbackSubtotal,
      packagingFee,
      deliveryFee,
      vat: vat > 0 ? vat : 350,
      total: total > 0 ? total : fallbackTotal,
      statusText: "Under Processing",
      deliveryDetails: orderType === "delivery" ? deliveryDetails : undefined,
      paymentDetails: {
        amount: total > 0 ? total : fallbackTotal,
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
        plateCount,
        setPlateCount,
        activePlate,
        setActivePlate,
        addPlate,
        hasConfirmedPlateCount,
        setHasConfirmedPlateCount,
        deliveryDetails,
        setDeliveryDetails,
        cart,
        addToCart,
        removeFromCart,
        clearCart,
        subtotal,
        packagingFee,
        deliveryFee,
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
