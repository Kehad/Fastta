import { useRouter, NextRouter } from "next/router";
import { MANAGER_ROUTES } from "@/manager/lib/routes";

export interface ManagerRouter extends NextRouter {
  routes: typeof MANAGER_ROUTES;
  goToDashboard: () => Promise<boolean>;
  goToOrders: () => Promise<boolean>;
  goToMenu: () => Promise<boolean>;
  goToTables: () => Promise<boolean>;
  goBack: () => void;
}

/**
 * Custom router hook for the Manager Flow.
 */
export function useManagerRouter(): ManagerRouter {
  const router = useRouter();

  const goToDashboard = (): Promise<boolean> => router.push(MANAGER_ROUTES.DASHBOARD);
  const goToOrders = (): Promise<boolean> => router.push(MANAGER_ROUTES.ORDERS);
  const goToMenu = (): Promise<boolean> => router.push(MANAGER_ROUTES.MENU);
  const goToTables = (): Promise<boolean> => router.push(MANAGER_ROUTES.TABLES);

  const goBack = (): void => {
    if (typeof window !== "undefined" && window.history.length > 1) {
      router.back();
    } else {
      void router.push(MANAGER_ROUTES.DASHBOARD);
    }
  };

  return {
    ...router,
    routes: MANAGER_ROUTES,
    goToDashboard,
    goToOrders,
    goToMenu,
    goToTables,
    goBack,
  };
}
