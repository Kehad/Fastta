/**
 * Waiter Flow Route Constants
 * Completely separated from the User and Manager flows.
 */
export const WAITER_ROUTES = {
  ORDERS: "/waiter/orders",
  NOTIFICATIONS: "/waiter/notifications",
  CREATE_ACCOUNT: "/waiter/create-account",
  MENU: "/waiter/menu",
} as const;

export type WaiterRoute = (typeof WAITER_ROUTES)[keyof typeof WAITER_ROUTES];
