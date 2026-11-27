"use client";

import React, { createContext, useContext, useState } from "react";
import { ManagerOrder, ManagerOrderStatus, ManagerStats } from "@/manager/types";
import { initialManagerOrders, initialManagerStats } from "@/manager/data/mockData";

export interface ManagerContextType {
  orders: ManagerOrder[];
  stats: ManagerStats;
  updateOrderStatus: (orderId: string, status: ManagerOrderStatus) => void;
}

export interface ManagerProviderProps {
  children: React.ReactNode;
}

const ManagerContext = createContext<ManagerContextType | undefined>(undefined);

export function ManagerProvider({ children }: ManagerProviderProps): React.ReactElement {
  const [orders, setOrders] = useState<ManagerOrder[]>(initialManagerOrders);
  const [stats] = useState<ManagerStats>(initialManagerStats);

  const updateOrderStatus = (orderId: string, status: ManagerOrderStatus): void => {
    setOrders((prev: ManagerOrder[]): ManagerOrder[] =>
      prev.map((order: ManagerOrder): ManagerOrder =>
        order.id === orderId ? { ...order, status } : order
      )
    );
  };

  return (
    <ManagerContext.Provider
      value={{
        orders,
        stats,
        updateOrderStatus,
      }}
    >
      {children}
    </ManagerContext.Provider>
  );
}

export function useManager(): ManagerContextType {
  const context = useContext(ManagerContext);
  if (!context) {
    throw new Error("useManager must be used within a ManagerProvider");
  }
  return context;
}
