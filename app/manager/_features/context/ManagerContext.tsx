import { useDispatch, useSelector } from "react-redux";
import {
  ManagerOrder,
  ManagerOrderStatus,
  ManagerStats,
} from "@manager/types";
import { AppDispatch, RootState } from "@/store";
import {
  setManagerOrders,
  setManagerStats,
  updateOrderStatus as updateOrderStatusAction,
} from "@/store/managerSlice";

export interface ManagerContextType {
  orders: ManagerOrder[];
  stats: ManagerStats;
  updateOrderStatus: (orderId: string, status: ManagerOrderStatus) => void;
  setOrders: (orders: ManagerOrder[]) => void;
  setStats: (stats: ManagerStats) => void;
}

export function useManager(): ManagerContextType {
  const dispatch: AppDispatch = useDispatch<AppDispatch>();
  const { orders, stats } = useSelector(
    (state: RootState): RootState["manager"] => state.manager,
  );

  return {
    orders,
    stats,
    updateOrderStatus: (
      orderId: string,
      status: ManagerOrderStatus,
    ): void => {
      dispatch(updateOrderStatusAction({ orderId, status }));
    },
    setOrders: (nextOrders: ManagerOrder[]): void => {
      dispatch(setManagerOrders(nextOrders));
    },
    setStats: (nextStats: ManagerStats): void => {
      dispatch(setManagerStats(nextStats));
    },
  };
}
