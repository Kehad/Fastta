import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import {
  ManagerOrder,
  ManagerOrderStatus,
  ManagerStats,
} from "@manager/types";
import {
  initialManagerOrders,
  initialManagerStats,
} from "@manager/data/mockData";

export interface ManagerState {
  orders: ManagerOrder[];
  stats: ManagerStats;
}

const initialState: ManagerState = {
  orders: initialManagerOrders,
  stats: initialManagerStats,
};

const managerSlice = createSlice({
  name: "manager",
  initialState,
  reducers: {
    updateOrderStatus(
      state,
      action: PayloadAction<{ orderId: string; status: ManagerOrderStatus }>,
    ) {
      const { orderId, status } = action.payload;
      const order: ManagerOrder | undefined = state.orders.find(
        (managerOrder: ManagerOrder): boolean => managerOrder.id === orderId,
      );
      if (order) {
        order.status = status;
      }
    },
    setManagerOrders(state, action: PayloadAction<ManagerOrder[]>) {
      state.orders = action.payload;
    },
    setManagerStats(state, action: PayloadAction<ManagerStats>) {
      state.stats = action.payload;
    },
  },
});

export const {
  setManagerOrders,
  setManagerStats,
  updateOrderStatus,
} = managerSlice.actions;

export default managerSlice.reducer;
