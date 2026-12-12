import { usePathname, useRouter } from "next/navigation";
import { WAITER_ROUTES } from "@waiter/lib/routes";

export interface WaiterRouter {
  pathname: string;
  routes: typeof WAITER_ROUTES;
  goToOrders: () => Promise<boolean>;
  goToMenu: () => Promise<boolean>;
  goToNotifications: () => Promise<boolean>;
  goBack: () => void;
}

export function useWaiterRouter(): WaiterRouter {
  const router = useRouter();
  const pathname: string = usePathname() ?? "";
  const goTo = (path: string): Promise<boolean> => {
    router.push(path);
    return Promise.resolve(true);
  };

  return {
    pathname,
    routes: WAITER_ROUTES,
    goToOrders: (): Promise<boolean> => goTo(WAITER_ROUTES.ORDERS),
    goToMenu: (): Promise<boolean> => goTo(WAITER_ROUTES.MENU),
    goToNotifications: (): Promise<boolean> => goTo(WAITER_ROUTES.NOTIFICATIONS),
    goBack: (): void => {
      if (typeof window !== "undefined" && window.history.length > 1) {
        router.back();
      } else {
        router.push(WAITER_ROUTES.ORDERS);
      }
    },
  };
}
