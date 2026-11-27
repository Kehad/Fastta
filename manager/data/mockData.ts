import { ManagerOrder, ManagerStats } from "@/manager/types";

export const initialManagerStats: ManagerStats = {
  activeOrdersCount: 12,
  pendingPaymentCount: 2,
  completedTodayCount: 48,
  todayRevenue: 284500,
};

export const initialManagerOrders: ManagerOrder[] = [
  {
    id: "#FT-2022",
    deliveryCode: "96",
    tableNumber: "Table 14",
    orderType: "dine-in",
    status: "processing",
    items: [
      { name: "Jollof Rice & Chicken", quantity: 1, price: 2500 },
      { name: "Plantain (9)", quantity: 1, price: 450 },
      { name: "Extra Chicken", quantity: 1, price: 1000 },
      { name: "Bottle water", quantity: 1, price: 500 },
    ],
    total: 4800,
    createdAt: "2 mins ago",
  },
  {
    id: "#FT-2023",
    deliveryCode: "124",
    tableNumber: "Table 14",
    orderType: "dine-in",
    status: "confirmed",
    items: [
      { name: "Semovita (2 wraps)", quantity: 1, price: 1500 },
      { name: "Ewedu and Gbegiri", quantity: 1, price: 500 },
      { name: "Beef", quantity: 2, price: 2400 },
      { name: "Egg", quantity: 1, price: 300 },
      { name: "Fanta", quantity: 1, price: 500 },
    ],
    total: 5550,
    createdAt: "5 mins ago",
  },
];
