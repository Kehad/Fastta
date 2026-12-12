import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import {
  WaiterMenuCategory,
  WaiterNotification,
  WaiterOrder,
  WaiterOrderStatus,
  WaiterProfile,
} from "@waiter/types";
import {
  initialWaiterMenu,
  initialWaiterNotifications,
  initialWaiterOrders,
  initialWaiterProfile,
  initialWaiterRiders,
} from "@waiter/data/mockData";

export interface WaiterState {
  orders: WaiterOrder[];
  notifications: WaiterNotification[];
  menu: WaiterMenuCategory[];
  riders: string[];
  profile: WaiterProfile;
}

const initialState: WaiterState = {
  orders: initialWaiterOrders,
  notifications: initialWaiterNotifications,
  menu: initialWaiterMenu,
  riders: initialWaiterRiders,
  profile: initialWaiterProfile,
};

const waiterSlice = createSlice({
  name: "waiter",
  initialState,
  reducers: {
    upsertWaiterOrder(state, action: PayloadAction<WaiterOrder>) {
      const existingIndex = state.orders.findIndex(
        (item: WaiterOrder): boolean =>
          item.id === action.payload.id,
      );

      if (existingIndex >= 0) {
        state.orders[existingIndex] = action.payload;
      } else {
        state.orders.unshift(action.payload);
      }
    },
    updateWaiterOrderStatus(
      state,
      action: PayloadAction<{ orderId: string; status: WaiterOrderStatus }>,
    ) {
      const order = state.orders.find(
        (item: WaiterOrder): boolean => item.id === action.payload.orderId,
      );
      if (order) {
        order.status = action.payload.status;
      }
    },
    markWaiterNotificationRead(state, action: PayloadAction<string>) {
      const notification = state.notifications.find(
        (item: WaiterNotification): boolean => item.id === action.payload,
      );
      if (notification) {
        notification.isRead = true;
      }
    },
    updateWaiterMenu(state, action: PayloadAction<WaiterMenuCategory[]>) {
      state.menu = action.payload;
    },
    updateWaiterProfile(state, action: PayloadAction<WaiterProfile>) {
      state.profile = action.payload;
    },
    markAllWaiterNotificationsRead(state) {
      state.notifications.forEach((notification: WaiterNotification): void => {
        notification.isRead = true;
      });
    },
  },
});

export const {
  upsertWaiterOrder,
  updateWaiterOrderStatus,
  markWaiterNotificationRead,
  markAllWaiterNotificationsRead,
  updateWaiterMenu,
  updateWaiterProfile,
} = waiterSlice.actions;

export default waiterSlice.reducer;
