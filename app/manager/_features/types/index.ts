export type ManagerOrderStatus = "confirmed" | "processing" | "ready" | "completed";

export type ManagerOrderType = "dine-in" | "take-away" | "pickup" | "delivery";

export interface ManagerOrderItem {
  name: string;
  quantity: number;
  price: number;
  notes?: string;
}

export interface ManagerOrder {
  id: string;
  deliveryCode: string;
  tableNumber?: string;
  waiter?: string;
  orderType: ManagerOrderType;
  status: ManagerOrderStatus;
  items: ManagerOrderItem[];
  total: number;
  createdAt: string;
}

export interface ManagerStats {
  activeOrdersCount: number;
  pendingPaymentCount: number;
  completedTodayCount: number;
  todayRevenue: number;
}
