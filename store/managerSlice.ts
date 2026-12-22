import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { ManagerOrder, ManagerOrderStatus, ManagerStats } from "@manager/types";
import {
  initialManagerOrders,
  initialManagerStats,
} from "@manager/data/mockData";

import { categories, mockMenuItems } from "@customer/data/mockData";
import { MenuItem } from "@customer/types";
import { createActiveOrder } from "./checkout";

export type CatalogItem = MenuItem & { available: boolean };
export interface Catalog {
  items: CatalogItem[];
  categories: { name: string; available: boolean }[];
}
export function isAvailable(item: CatalogItem, catalog: Catalog) {
  return (
    item.available &&
    catalog.categories.some((c) => c.name === item.category && c.available)
  );
}

export interface ManagerState {
  catalog: Catalog;
  orders: ManagerOrder[];
  stats: ManagerStats;
}

const initialState: ManagerState = {
  catalog: {
    items: mockMenuItems.map((item) => ({ ...item, available: true })),
    categories: categories
      .filter((name) => name !== "Popular")
      .map((name) => ({ name, available: true })),
  },
  orders: initialManagerOrders,
  stats: initialManagerStats,
};

const managerSlice = createSlice({
  name: "manager",
  initialState,
  extraReducers(builder) {
    builder.addCase(createActiveOrder, (state, { payload: order, meta }) => {
      state.orders.unshift({
        id: order.orderId,
        deliveryCode: order.deliveryCode,
        tableNumber: order.tableNumber,
        orderType: order.orderType,
        status: order.step,
        total: order.total,
        createdAt: meta.createdAt,
        items: order.items.map((i) => ({
          name: i.menuItem.name,
          quantity: i.quantity,
          price: i.menuItem.price,
          notes: [
            i.selectedSoup?.name,
            ...(i.selectedProteins ?? []).map(
              (p) => p.quantity + " × " + p.protein.name,
            ),
            ...i.selectedExtras.map((e) => e.quantity + " × " + e.extra.name),
            ...i.selectedDrinks.map((d) => d.quantity + " × " + d.drink.name),
            i.kitchenNote,
          ]
            .filter(Boolean)
            .join(", "),
        })),
      });
    });
  },
  reducers: {
    setCatalog(state, action: PayloadAction<Catalog>) {
      state.catalog = action.payload;
    },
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
  setCatalog,
  setManagerOrders,
  setManagerStats,
  updateOrderStatus,
} = managerSlice.actions;

export default managerSlice.reducer;
