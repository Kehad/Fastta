import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/store";
import {
  markAllWaiterNotificationsRead,
  markWaiterNotificationRead,
  updateWaiterMenu,
  updateWaiterOrderStatus,
  updateWaiterProfile,
  upsertWaiterOrder,
} from "@/store/waiterSlice";
import {
  WaiterMenuCategory,
  WaiterNotification,
  WaiterOrder,
  WaiterOrderStatus,
  WaiterProfile,
} from "@waiter/types";

export interface WaiterContextType {
  orders: WaiterOrder[];
  menu: WaiterMenuCategory[];
  riders: string[];
  profile: WaiterProfile;
  notifications: WaiterNotification[];
  unreadCount: number;
  updateOrderStatus: (orderId: string, status: WaiterOrderStatus) => void;
  acceptOrder: (order: WaiterOrder) => void;
  markOrderReady: (orderId: string) => void;
  serveOrder: (orderId: string) => void;
  markNotificationRead: (notificationId: string) => void;
  markAllNotificationsRead: () => void;
  updateMenu: (menu: WaiterMenuCategory[]) => void;
  updateProfile: (profile: WaiterProfile) => void;
}

export function useWaiter(): WaiterContextType {
  const dispatch: AppDispatch = useDispatch<AppDispatch>();
  const { orders, notifications, menu, riders, profile } = useSelector(
    (state: RootState): RootState["waiter"] => state.waiter,
  );

  return {
    orders,
    notifications,
    menu,
    riders,
    profile,
    unreadCount: notifications.filter(
      (notification: WaiterNotification): boolean => !notification.isRead,
    ).length,
    updateOrderStatus: (
      orderId: string,
      status: WaiterOrderStatus,
    ): void => {
      dispatch(updateWaiterOrderStatus({ orderId, status }));
    },
    acceptOrder: (order: WaiterOrder): void => {
      dispatch(upsertWaiterOrder({ ...order, status: "accepted" }));
      const notification = notifications.find(
        (item: WaiterNotification): boolean =>
          item.deliveryCode === order.deliveryCode,
      );
      if (notification) {
        dispatch(markWaiterNotificationRead(notification.id));
      }
    },
    markOrderReady: (orderId: string): void => {
      dispatch(updateWaiterOrderStatus({ orderId, status: "ready" }));
    },
    serveOrder: (orderId: string): void => {
      dispatch(updateWaiterOrderStatus({ orderId, status: "served" }));
    },
    markNotificationRead: (notificationId: string): void => {
      dispatch(markWaiterNotificationRead(notificationId));
    },
    updateMenu: (nextMenu: WaiterMenuCategory[]): void => {
      dispatch(updateWaiterMenu(nextMenu));
    },
    updateProfile: (nextProfile: WaiterProfile): void => {
      dispatch(updateWaiterProfile(nextProfile));
    },
    markAllNotificationsRead: (): void => {
      dispatch(markAllWaiterNotificationsRead());
    },
  };
}
