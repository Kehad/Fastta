import { usePathname, useRouter } from "next/navigation";
import { MANAGER_ROUTES } from "@manager/lib/routes";

export interface ManagerRouter {
  pathname: string;
  routes: typeof MANAGER_ROUTES;
  goToDashboard: () => Promise<boolean>;
  goToOrders: () => Promise<boolean>;
  goToMenu: () => Promise<boolean>;
  goToTables: () => Promise<boolean>;
  goToQrCode: () => Promise<boolean>;
  goToStaff: () => Promise<boolean>;
  goToSales: () => Promise<boolean>;
  goToSettings: () => Promise<boolean>;
  goToProfile: () => Promise<boolean>;
  goBack: () => void;
}

/**
 * Custom router hook for the Manager Flow.
 */
export function useManagerRouter(): ManagerRouter {
  const router = useRouter();
  const pathname: string = usePathname() ?? "";

  const goTo = (path: string): Promise<boolean> => {
    router.push(path);
    return Promise.resolve(true);
  };
  const goToDashboard = (): Promise<boolean> => goTo(MANAGER_ROUTES.DASHBOARD);
  const goToOrders = (): Promise<boolean> => goTo(MANAGER_ROUTES.ORDERS);
  const goToMenu = (): Promise<boolean> => goTo(MANAGER_ROUTES.MENU);
  const goToTables = (): Promise<boolean> => goTo(MANAGER_ROUTES.TABLES);
  const goToQrCode = (): Promise<boolean> => goTo(MANAGER_ROUTES.QR_CODE);
  const goToStaff = (): Promise<boolean> => goTo(MANAGER_ROUTES.STAFF);
  const goToSales = (): Promise<boolean> => goTo(MANAGER_ROUTES.SALES);
  const goToSettings = (): Promise<boolean> => goTo(MANAGER_ROUTES.SETTINGS);
  const goToProfile = (): Promise<boolean> => goTo(MANAGER_ROUTES.PROFILE);

  const goBack = (): void => {
    if (typeof window !== "undefined" && window.history.length > 1) {
      router.back();
    } else {
      router.push(MANAGER_ROUTES.DASHBOARD);
    }
  };

  return {
    pathname,
    routes: MANAGER_ROUTES,
    goToDashboard,
    goToOrders,
    goToMenu,
    goToTables,
    goToQrCode,
    goToStaff,
    goToSales,
    goToSettings,
    goToProfile,
    goBack,
  };
}
