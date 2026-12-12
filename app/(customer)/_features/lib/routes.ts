/**
 * User Ordering Flow Route Constants
 * Defines all pages in the customer ordering flow.
 */
export const ORDER_FLOW_ROUTES = {
  MENU: "/",
  ITEM_CUSTOMIZE: (id: string) => `/item/${encodeURIComponent(id)}`,
  CHECKOUT: "/checkout",
  ORDER_STATUS: "/order-status",
  CURRENT_ORDERS: "/current-orders",
  ORDER_SUCCESS: "/order-success",
  ORDER_DECLINED: "/order-declined",
  TRACK_RIDER: "/track-rider",
} as const;

export type OrderFlowRoute = (typeof ORDER_FLOW_ROUTES)[keyof typeof ORDER_FLOW_ROUTES];
