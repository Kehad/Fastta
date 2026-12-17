/**
 * Manager Flow Route Constants
 * Completely separated from the User Ordering Flow.
 */
export const MANAGER_ROUTES = {
  DASHBOARD: "/manager",
  ORDERS: "/manager/orders",
  MENU: "/manager/menu",
  TABLES: "/manager/tables",
  QR_CODE: "/manager/qr-code",
  STAFF: "/manager/staff",
  SALES: "/manager/sales",
  SETTINGS: "/manager/settings",
  PROFILE: "/manager/profile",
} as const;

export type ManagerRoute = (typeof MANAGER_ROUTES)[keyof typeof MANAGER_ROUTES];
