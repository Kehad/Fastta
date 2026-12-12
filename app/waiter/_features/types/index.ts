export type WaiterOrderStatus =
  | "new"
  | "accepted"
  | "processing"
  | "ready"
  | "served";

export interface WaiterOrderItem {
  name: string;
  quantity: number;
  price: number;
  notes?: string;
}

export type WaiterOrderType = "dine-in" | "takeaway" | "delivery";

export interface WaiterOrder {
  id: string;
  deliveryCode: string;
  tableNumber: string;
  customerName?: string;
  orderType?: WaiterOrderType;
  status: WaiterOrderStatus;
  items: WaiterOrderItem[];
  subtotal: number;
  vat: number;
  total: number;
  createdAt: string;
  buyerNote?: string;
  customerAvatarUrl?: string;
  riderConfirmationCode?: string;
}

export interface WaiterMenuItem {
  id: string;
  name: string;
  controlType: "counter" | "stock" | "none";
  quantity?: number;
  stock?: "High" | "Low";
  enabled: boolean;
}

export interface WaiterMenuCategory {
  id: string;
  title: string;
  items: WaiterMenuItem[];
}

export interface WaiterProfile {
  firstName: string;
  lastName: string;
  initials: string;
}

export interface WaiterNotification {
  id: string;
  title: string;
  message: string;
  tableNumber: string;
  deliveryCode?: string;
  type: "order" | "ready" | "help";
  createdAt: string;
  isRead: boolean;
}
