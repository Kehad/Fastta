/**
 * User Ordering Flow Route Constants
 * Defines all pages in the customer ordering flow.
 */
export const ORDER_FLOW_ROUTES = {
  // Screen 1 & 5: Restaurant Menu Catalog
  MENU: "/",

  // Screens 1 - 4: Item & Swallow Customization
  ITEM_CUSTOMIZE: (id: string) => `/item/${encodeURIComponent(id)}`,

  // Standalone review & checkout
  CHECKOUT: "/checkout",

  // Screen 7 & 8: Live Single Order Status & Waiter Notification
  ORDER_STATUS: "/order-status",

  // Screen 10: Dine-in Multi-Order Tracking for Table
  CURRENT_ORDERS: "/current-orders",

  // Order Confirmed Success
  ORDER_SUCCESS: "/order-success",
} as const;

export type OrderFlowRoute = (typeof ORDER_FLOW_ROUTES)[keyof typeof ORDER_FLOW_ROUTES];
