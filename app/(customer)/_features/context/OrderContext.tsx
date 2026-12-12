import { useDispatch, useSelector } from "react-redux";
import {
  ActiveOrder,
  CartItem,
  DeliveryDetails,
  OrderProgressStep,
  OrderType,
} from "@customer/types";
import {
  addPlate,
  addToCart,
  clearActiveOrder,
  clearCart,
  clearCurrentOrders,
  clearOrderForMenu as clearOrderForMenuAction,
  createActiveOrder as createActiveOrderAction,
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
} from "@/store/orderSlice";
import { AppDispatch, RootState } from "@/store";

export interface OrderContextType {
  orderType: OrderType;
  setOrderType: (type: OrderType) => void;
  plateCount: number;
  setPlateCount: (count: number) => void;
  activePlate: number;
  setActivePlate: (plate: number) => void;
  addPlate: () => void;
  hasConfirmedPlateCount: boolean;
  setHasConfirmedPlateCount: (confirmed: boolean) => void;
  deliveryDetails: DeliveryDetails;
  setDeliveryDetails: (details: DeliveryDetails) => void;
  cart: CartItem[];
  addToCart: (item: CartItem) => void;
  removeFromCart: (index: number) => void;
  clearCart: () => void;
  subtotal: number;
  packagingFee: number;
  deliveryFee: number;
  vat: number;
  total: number;
  itemCount: number;
  activeOrder: ActiveOrder | null;
  createActiveOrder: () => ActiveOrder;
  updateOrderStep: (step: OrderProgressStep) => void;
  clearActiveOrder: () => void;
  currentOrders: ActiveOrder[];
  removeCurrentOrder: (orderId: string) => void;
  clearCurrentOrders: () => void;
  clearOrderForMenu: () => void;
  isWaiterModalOpen: boolean;
  setIsWaiterModalOpen: (open: boolean) => void;
  isSummaryModalOpen: boolean;
  setIsSummaryModalOpen: (open: boolean) => void;
  isPaymentModalOpen: boolean;
  setIsPaymentModalOpen: (open: boolean) => void;
}

function calculateSubtotal(cart: CartItem[]): number {
  return cart.reduce((total: number, cartItem: CartItem): number => {
    let itemTotal: number = cartItem.menuItem.price * cartItem.quantity;
    if (cartItem.wrapsCount && cartItem.wrapsCount > 1) {
      itemTotal += (cartItem.wrapsCount - 1) * 500;
    }
    if (cartItem.selectedSoup?.price) {
      itemTotal += cartItem.selectedSoup.price;
    }
    cartItem.selectedProteins?.forEach((protein): void => {
      itemTotal += protein.protein.price * protein.quantity;
    });
    cartItem.selectedExtras.forEach((extra): void => {
      itemTotal += extra.extra.price * extra.quantity;
    });
    cartItem.selectedDrinks.forEach((drink): void => {
      itemTotal += drink.drink.price * drink.quantity;
    });
    return total + itemTotal;
  }, 0);
}

export function useOrder(): OrderContextType {
  const dispatch: AppDispatch = useDispatch<AppDispatch>();
  const state = useSelector((rootState: RootState): RootState["order"] => rootState.order);
  const {
    orderType,
    plateCount,
    activePlate,
    hasConfirmedPlateCount,
    deliveryDetails,
    cart,
    activeOrder,
    currentOrders,
    isWaiterModalOpen,
    isSummaryModalOpen,
    isPaymentModalOpen,
  } = state;
  const subtotal: number = calculateSubtotal(cart);
  const packagingFee: number =
    orderType === "delivery" || orderType === "take-away" ? 350 : 0;
  const deliveryFee: number = orderType === "delivery" ? 500 : 0;
  const vat: number = Math.round(subtotal * 0.075);
  const total: number = subtotal + packagingFee + deliveryFee + vat;
  const itemCount: number = cart.reduce(
    (count: number, cartItem: CartItem): number => count + cartItem.quantity,
    0,
  );

  const createActiveOrder = (): ActiveOrder => {
    const tableNumber: string =
      typeof window !== "undefined"
        ? new URLSearchParams(window.location.search).get("table") ?? ""
        : "";
    const deliveryCode: string = String(
      1000 + Math.floor(Math.random() * 9000),
    );
    const newOrder: ActiveOrder = {
      orderId: `#FT-${Date.now().toString().slice(-6)}`,
      tableNumber,
      deliveryCode,
      queueCount: 0,
      step: "confirmed",
      orderType,
      items: [...cart],
      subtotal,
      packagingFee,
      deliveryFee,
      vat,
      total,
      statusText: "Under Processing",
      deliveryDetails: orderType === "delivery" ? deliveryDetails : undefined,
      paymentDetails: {
        amount: total,
        bankName: "Guaranty Trust Bank",
        accountNumber: "0123456789",
        accountName: "The Feast Restaurant",
      },
    };
    dispatch(createActiveOrderAction(newOrder));
    return newOrder;
  };

  return {
    orderType,
    setOrderType: (type: OrderType): void => {
      dispatch(setOrderType(type));
    },
    plateCount,
    setPlateCount: (count: number): void => {
      dispatch(setPlateCount(count));
    },
    activePlate,
    setActivePlate: (plate: number): void => {
      dispatch(setActivePlate(plate));
    },
    addPlate: (): void => {
      dispatch(addPlate());
    },
    hasConfirmedPlateCount,
    setHasConfirmedPlateCount: (confirmed: boolean): void => {
      dispatch(setHasConfirmedPlateCount(confirmed));
    },
    deliveryDetails,
    setDeliveryDetails: (details: DeliveryDetails): void => {
      dispatch(setDeliveryDetails(details));
    },
    cart,
    addToCart: (item: CartItem): void => {
      dispatch(addToCart(item));
    },
    removeFromCart: (index: number): void => {
      dispatch(removeFromCart(index));
    },
    clearCart: (): void => {
      dispatch(clearCart());
    },
    subtotal,
    packagingFee,
    deliveryFee,
    vat,
    total,
    itemCount,
    activeOrder,
    createActiveOrder,
    updateOrderStep: (step: OrderProgressStep): void => {
      dispatch(updateOrderStep(step));
    },
    clearActiveOrder: (): void => {
      dispatch(clearActiveOrder());
    },
    currentOrders,
    removeCurrentOrder: (orderId: string): void => {
      dispatch(removeCurrentOrder(orderId));
    },
    clearCurrentOrders: (): void => {
      dispatch(clearCurrentOrders());
    },
    clearOrderForMenu: (): void => {
      dispatch(clearOrderForMenuAction());
    },
    isWaiterModalOpen,
    setIsWaiterModalOpen: (open: boolean): void => {
      dispatch(setIsWaiterModalOpen(open));
    },
    isSummaryModalOpen,
    setIsSummaryModalOpen: (open: boolean): void => {
      dispatch(setIsSummaryModalOpen(open));
    },
    isPaymentModalOpen,
    setIsPaymentModalOpen: (open: boolean): void => {
      dispatch(setIsPaymentModalOpen(open));
    },
  };
}
