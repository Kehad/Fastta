import { ManagerOrder, ManagerStats } from "@manager/types";

export const initialManagerStats: ManagerStats = {
  activeOrdersCount: 12,
  pendingPaymentCount: 2,
  completedTodayCount: 48,
  todayRevenue: 284500,
};

export const initialManagerOrders: ManagerOrder[] = [
  {
    id: "#FT-1462",
    deliveryCode: "1462",
    orderType: "dine-in",
    status: "confirmed",
    waiter: "Adaji",
    items: [
      { name: "Amala", quantity: 2, price: 1000 },
      { name: "Egusi", quantity: 1, price: 1000 },
      { name: "Chicken", quantity: 2, price: 1500 },
      { name: "Egg", quantity: 2, price: 300 },
    ],
    total: 6600,
    createdAt: "10 mins ago",
  },
  {
    id: "#FT-8212",
    deliveryCode: "8212",
    orderType: "delivery",
    status: "confirmed",
    waiter: "Ose",
    items: [
      { name: "Jollof rice, Dodo Sauce & Fish", quantity: 1, price: 6000 },
    ],
    total: 7200,
    createdAt: "2 mins ago",
  },
  {
    id: "#FT-2022",
    waiter: "Ede",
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
  {
    id: "#FT-1312",
    deliveryCode: "1312",
    orderType: "dine-in",
    status: "ready",
    waiter: "Ayo",
    items: [
      { name: "Chinese rice and Chicken", quantity: 1, price: 4500 },
      { name: "Fanta", quantity: 1, price: 500 },
    ],
    total: 5800,
    createdAt: "12 mins ago",
  },
  {
    id: "#FT-1990",
    deliveryCode: "1990",
    orderType: "dine-in",
    status: "completed",
    waiter: "Femi",
    items: [
      { name: "Eba", quantity: 2, price: 1000 },
      { name: "Egusi", quantity: 1, price: 1000 },
      { name: "Meat", quantity: 2, price: 1200 },
      { name: "Chivita", quantity: 1, price: 800 },
    ],
    total: 6200,
    createdAt: "20 mins ago",
  },
];
