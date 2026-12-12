import {
  WaiterMenuCategory,
  WaiterNotification,
  WaiterOrder,
  WaiterProfile,
} from "@waiter/types";

export const initialWaiterOrders: WaiterOrder[] = [
  {
    id: "waiter-order-1",
    deliveryCode: "2022",
    tableNumber: "Table 13",
    customerName: "Daniel A.",
    orderType: "dine-in",
    status: "new",
    items: [
      { name: "Jollof rice & Chicken", quantity: 1, price: 2500 },
      { name: "Plantain", quantity: 1, price: 450 },
      { name: "Bottle water", quantity: 1, price: 500 },
    ],
    subtotal: 3450,
    vat: 259,
    total: 3709,
    createdAt: "2 mins ago",
    buyerNote: "Please serve the rice warm.",
    customerAvatarUrl:
      "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=100&q=80",
  },
  {
    id: "waiter-order-2",
    deliveryCode: "2022",
    tableNumber: "Table 13",
    customerName: "Sarah K.",
    orderType: "delivery",
    status: "ready",
    items: [
      { name: "Semovita", quantity: 2, price: 1000 },
      { name: "Egusi soup", quantity: 1, price: 1500 },
      { name: "Beef", quantity: 2, price: 1200 },
    ],
    subtotal: 4900,
    vat: 368,
    total: 5268,
    createdAt: "8 mins ago",
    buyerNote: "Please call when the rider arrives.",
    customerAvatarUrl:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80",
  },
];

export const initialWaiterMenu: WaiterMenuCategory[] = [
  {
    id: "rice-mains",
    title: "Rice & Mains",
    items: [
      {
        id: "rm-1",
        name: "Classic Burger",
        controlType: "counter",
        quantity: 3,
        enabled: true,
      },
      {
        id: "rm-2",
        name: "White Rice and Stew",
        controlType: "none",
        enabled: false,
      },
      {
        id: "rm-3",
        name: "Yam",
        controlType: "stock",
        stock: "High",
        enabled: true,
      },
      {
        id: "rm-4",
        name: "Porridge",
        controlType: "stock",
        stock: "Low",
        enabled: true,
      },
      {
        id: "rm-5",
        name: "Jollof rice",
        controlType: "stock",
        stock: "High",
        enabled: true,
      },
    ],
  },
  {
    id: "swallow",
    title: "Swallow",
    items: [
      {
        id: "sw-1",
        name: "Amala",
        controlType: "counter",
        quantity: 3,
        enabled: true,
      },
      {
        id: "sw-2",
        name: "Okpa",
        controlType: "stock",
        stock: "High",
        enabled: true,
      },
      {
        id: "sw-3",
        name: "Eba",
        controlType: "stock",
        stock: "Low",
        enabled: true,
      },
      { id: "sw-4", name: "Pounded yam", controlType: "none", enabled: false },
    ],
  },
  {
    id: "soups",
    title: "Soups",
    items: [
      {
        id: "sp-1",
        name: "Banga",
        controlType: "counter",
        quantity: 3,
        enabled: true,
      },
      {
        id: "sp-2",
        name: "Egusi",
        controlType: "stock",
        stock: "Low",
        enabled: true,
      },
      {
        id: "sp-3",
        name: "Gbegiri",
        controlType: "stock",
        stock: "High",
        enabled: true,
      },
      {
        id: "sp-4",
        name: "Ogbono",
        controlType: "stock",
        stock: "Low",
        enabled: true,
      },
      {
        id: "sp-5",
        name: "Efo riro",
        controlType: "stock",
        stock: "Low",
        enabled: true,
      },
    ],
  },
  { id: "drinks", title: "Drinks", items: [] },
  { id: "grills", title: "Grills", items: [] },
  { id: "sides", title: "Sides", items: [] },
  { id: "pastries", title: "Pastries", items: [] },
];

export const initialWaiterRiders: string[] = [
  "AbdulBasit",
  "Musa Ibrahim",
  "David Okafor",
];

export const initialWaiterProfile: WaiterProfile = {
  firstName: "Waiter",
  lastName: "Admin",
  initials: "WA",
};

export const initialWaiterNotifications: WaiterNotification[] = [
  {
    id: "notification-1",
    title: "New order",
    message: "A new order has been placed.",
    tableNumber: "Table 14",
    deliveryCode: "96",
    type: "order",
    createdAt: "2 mins ago",
    isRead: false,
  },
  {
    id: "notification-2",
    title: "Order ready",
    message: "Order 124 is ready for serving.",
    tableNumber: "Table 8",
    deliveryCode: "124",
    type: "ready",
    createdAt: "5 mins ago",
    isRead: false,
  },
  {
    id: "notification-3",
    title: "Customer needs help",
    message: "Please check on the customer.",
    tableNumber: "Table 3",
    type: "help",
    createdAt: "12 mins ago",
    isRead: true,
  },
];
