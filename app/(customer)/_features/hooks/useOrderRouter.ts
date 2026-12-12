import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { ORDER_FLOW_ROUTES } from "@customer/lib/routes";

export interface OrderRouter {
  pathname: string;
  query: {
    code?: string;
  };
  tableNumber: string;
  queryOrderType: string | undefined;
  routes: typeof ORDER_FLOW_ROUTES;
  push: (url: string) => Promise<boolean>;
  goToMenu: () => Promise<boolean>;
  goToItem: (id: string) => Promise<boolean>;
  goToCheckout: () => Promise<boolean>;
  goToOrderStatus: () => Promise<boolean>;
  goToCurrentOrders: () => Promise<boolean>;
  goToOrderDeclined: () => Promise<boolean>;
  goToTrackRider: () => Promise<boolean>;
  goBack: () => void;
}

/**
 * Custom router hook for the User Ordering Flow.
 * Encapsulates programmatic navigation and query state (e.g., tableNumber, orderType).
 */
export function useOrderRouter(): OrderRouter {
  const router = useRouter();
  const pathname: string = usePathname() ?? "";
  const searchParams = useSearchParams();

  const tableNumber: string = searchParams?.get("table") ?? "";
  const queryOrderType: string | undefined =
    searchParams?.get("type") ?? undefined;
  const push = (url: string): Promise<boolean> => {
    router.push(url);
    return Promise.resolve(true);
  };

  const goToMenu = (): Promise<boolean> => push(ORDER_FLOW_ROUTES.MENU);
  const goToItem = (id: string): Promise<boolean> =>
    push(ORDER_FLOW_ROUTES.ITEM_CUSTOMIZE(id));
  const goToCheckout = (): Promise<boolean> =>
    push(ORDER_FLOW_ROUTES.CHECKOUT);
  const goToOrderStatus = (): Promise<boolean> =>
    push(ORDER_FLOW_ROUTES.ORDER_STATUS);
  const goToCurrentOrders = (): Promise<boolean> =>
    push(ORDER_FLOW_ROUTES.CURRENT_ORDERS);
  const goToOrderDeclined = (): Promise<boolean> =>
    push(ORDER_FLOW_ROUTES.ORDER_DECLINED);
  const goToTrackRider = (): Promise<boolean> =>
    push(ORDER_FLOW_ROUTES.TRACK_RIDER);

  const goBack = (): void => {
    if (typeof window !== "undefined" && window.history.length > 1) {
      router.back();
    } else {
      router.push(ORDER_FLOW_ROUTES.MENU);
    }
  };

  return {
    pathname,
    query: { code: searchParams?.get("code") ?? undefined },
    push,
    tableNumber,
    queryOrderType,
    routes: ORDER_FLOW_ROUTES,
    goToMenu,
    goToItem,
    goToCheckout,
    goToOrderStatus,
    goToCurrentOrders,
    goToOrderDeclined,
    goToTrackRider,
    goBack,
  };
}
