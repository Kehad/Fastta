import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { updateOrderStatus, setManagerOrders } from "./managerSlice";
import { createActiveOrder } from "./checkout";
export { createActiveOrder };
import {
  ActiveOrder,
  CartItem,
  DeliveryDetails,
  OrderProgressStep,
  OrderType,
} from "@customer/types";

export interface OrderState {
  // Stores whether the customer is ordering for delivery or another supported order type.
  orderType: OrderType;
  // Stores the total number of plates selected for this order.
  plateCount: number;
  // Tracks the plate currently being filled with cart items.
  activePlate: number;
  // Records whether the customer has finished selecting the plate count.
  hasConfirmedPlateCount: boolean;
  // Contains the customer's delivery address and delivery instructions.
  deliveryDetails: DeliveryDetails;
  // Holds the items added to the customer's cart.
  cart: CartItem[];
  // Stores the order currently being viewed or progressed; null when none is active.
  activeOrder: ActiveOrder | null;
  // Keeps the list of orders that are still being tracked in the app.
  currentOrders: ActiveOrder[];
  // Controls whether the waiter notification modal is visible.
  isWaiterModalOpen: boolean;
  // Controls whether the order summary modal is visible.
  isSummaryModalOpen: boolean;
  // Controls whether the payment modal is visible.
  isPaymentModalOpen: boolean;
}

// Provides the default values used before the customer changes the order state.
const initialState: OrderState = {
  orderType: "delivery",
  plateCount: 1,
  activePlate: 1,
  hasConfirmedPlateCount: false,
  deliveryDetails: {
    landmark: "",
    address: "",
    number: "",
    note: "",
  },
  cart: [],
  activeOrder: null,
  currentOrders: [],
  isWaiterModalOpen: false,
  isSummaryModalOpen: false,
  isPaymentModalOpen: false,
};

const orderSlice = createSlice({
  // Identifies this slice and prefixes the generated Redux action types.
  name: "order",
  initialState,
  extraReducers(builder) {
    builder.addCase(updateOrderStatus, (state, { payload }) => {
      const current = state.currentOrders.find(
        (order) => order.orderId === payload.orderId,
      );
      if (current) current.step = payload.status;
      if (state.activeOrder?.orderId === payload.orderId)
        state.activeOrder.step = payload.status;
    });
    builder.addCase(setManagerOrders, (state, { payload }) => {
      for (const order of [...state.currentOrders, state.activeOrder]) {
        if (!order) continue;
        const match = payload.find((row) => row.id === order.orderId);
        if (match) order.step = match.status;
      }
    });
    builder.addCase(createActiveOrder, (state, { payload: order }) => {
      state.activeOrder = order;
      state.currentOrders = [
        order,
        ...state.currentOrders.filter(
          (current) => current.deliveryCode !== order.deliveryCode,
        ),
      ];
    });
  },
  reducers: {
    // Updates the selected order type from the supplied action payload.
    setOrderType(state, action: PayloadAction<OrderType>) {
      state.orderType = action.payload;
    },
    // Replaces the total plate count with the value supplied by the action.
    setPlateCount(state, action: PayloadAction<number>) {
      state.plateCount = action.payload;
    },
    // Selects the plate that will receive newly added cart items.
    setActivePlate(state, action: PayloadAction<number>) {
      state.activePlate = action.payload;
    },
    // Increases the plate count and makes the newly added plate active.
    addPlate(state) {
      state.plateCount += 1;
      state.activePlate = state.plateCount;
    },
    // Records whether the plate count has been confirmed by the customer.
    setHasConfirmedPlateCount(state, action: PayloadAction<boolean>) {
      state.hasConfirmedPlateCount = action.payload;
    },
    // Replaces the address and delivery instructions with the supplied details.
    setDeliveryDetails(state, action: PayloadAction<DeliveryDetails>) {
      state.deliveryDetails = action.payload;
    },
    // Adds a cart item to the active plate by copying it with a plate index.
    addToCart(state, action: PayloadAction<CartItem>) {
      state.cart.push({
        ...action.payload,
        plateIndex: state.activePlate,
      });
    },
    // Removes the cart item at the numeric index supplied in the action payload.
    removeFromCart(state, action: PayloadAction<number>) {
      state.cart = state.cart.filter(
        (_item: CartItem, index: number): boolean => index !== action.payload,
      );
    },
    // Clears every item from the cart.
    clearCart(state) {
      state.cart = [];
    },
    // Updates the active order's progress step and opens the waiter modal when ready.
    updateOrderStep(state, action: PayloadAction<OrderProgressStep>) {
      if (state.activeOrder) {
        state.activeOrder.step = action.payload;
        if (action.payload === "ready") {
          state.isWaiterModalOpen = true;
        }
      }
    },
    // Deselects the active order without removing it from currentOrders.
    clearActiveOrder(state) {
      state.activeOrder = null;
    },
    // Removes an order by ID and clears active order/cart state if it was active.
    removeCurrentOrder(state, action: PayloadAction<string>) {
      state.currentOrders = state.currentOrders.filter(
        (order: ActiveOrder): boolean => order.orderId !== action.payload,
      );
      if (state.activeOrder?.orderId === action.payload) {
        state.activeOrder = null;
        state.cart = [];
      }
    },
    // Removes all orders from the tracked currentOrders list.
    clearCurrentOrders(state) {
      state.currentOrders = [];
    },
    // Resets cart, order, and modal state when leaving the menu/order flow.
    clearOrderForMenu(state) {
      state.cart = [];
      state.activeOrder = null;
      state.currentOrders = [];
      state.isSummaryModalOpen = false;
      state.isPaymentModalOpen = false;
      state.isWaiterModalOpen = false;
    },
    // Opens or closes the waiter notification modal.
    setIsWaiterModalOpen(state, action: PayloadAction<boolean>) {
      state.isWaiterModalOpen = action.payload;
    },
    // Opens or closes the order summary modal.
    setIsSummaryModalOpen(state, action: PayloadAction<boolean>) {
      state.isSummaryModalOpen = action.payload;
    },
    // Opens or closes the payment modal.
    setIsPaymentModalOpen(state, action: PayloadAction<boolean>) {
      state.isPaymentModalOpen = action.payload;
    },
  },
});

// Destructure the generated action creators so components can dispatch order updates.
export const {
  addPlate,
  addToCart,
  clearActiveOrder,
  clearCart,
  clearCurrentOrders,
  clearOrderForMenu,
  removeCurrentOrder,
  removeFromCart,
  setActivePlate,
  setDeliveryDetails,
  setHasConfirmedPlateCount,
  setIsPaymentModalOpen,
  setIsSummaryModalOpen,
  setIsWaiterModalOpen,
  setOrderType,
  setPlateCount,
  updateOrderStep,
} = orderSlice.actions;

// Exports the order slice reducer for registration in the Redux store.
export default orderSlice.reducer;
