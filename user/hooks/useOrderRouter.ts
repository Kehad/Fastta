import { useRouter, NextRouter } from "next/router";
import { ORDER_FLOW_ROUTES } from "@/user/lib/routes";

export interface OrderRouter extends NextRouter {
  tableNumber: string;
  queryOrderType: string | undefined;
  routes: typeof ORDER_FLOW_ROUTES;
  goToMenu: () => Promise<boolean>;
  goToItem: (id: string) => Promise<boolean>;
  goToCheckout: () => Promise<boolean>;
  goToOrderStatus: () => Promise<boolean>;
  goToCurrentOrders: () => Promise<boolean>;
  goToOrderDeclined: () => Promise<boolean>;
  goBack: () => void;
}

/**
 * Custom router hook for the User Ordering Flow.
 * Encapsulates programmatic navigation and query state (e.g., tableNumber, orderType).
 */
export function useOrderRouter(): OrderRouter {
  const router = useRouter();

  const tableNumber: string = (router.query.table as string) || "Table 14";
  const queryOrderType: string | undefined = (router.query.type as string) || undefined;

  const goToMenu = (): Promise<boolean> => router.push(ORDER_FLOW_ROUTES.MENU);
  const goToItem = (id: string): Promise<boolean> => router.push(ORDER_FLOW_ROUTES.ITEM_CUSTOMIZE(id));
  const goToCheckout = (): Promise<boolean> => router.push(ORDER_FLOW_ROUTES.CHECKOUT);
  const goToOrderStatus = (): Promise<boolean> => router.push(ORDER_FLOW_ROUTES.ORDER_STATUS);
  const goToCurrentOrders = (): Promise<boolean> => router.push(ORDER_FLOW_ROUTES.CURRENT_ORDERS);
  const goToOrderDeclined = (): Promise<boolean> => router.push(ORDER_FLOW_ROUTES.ORDER_DECLINED);

  const goBack = (): void => {
    if (typeof window !== "undefined" && window.history.length > 1) {
      router.back();
    } else {
      void router.push(ORDER_FLOW_ROUTES.MENU);
    }
  };

  return {
    ...router,
    tableNumber,
    queryOrderType,
    routes: ORDER_FLOW_ROUTES,
    goToMenu,
    goToItem,
    goToCheckout,
    goToOrderStatus,
    goToCurrentOrders,
    goToOrderDeclined,
    goBack,
  };
}
