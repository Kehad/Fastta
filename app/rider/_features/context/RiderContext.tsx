import { createContext, useContext } from "react";

export interface RiderContextValue {
  isOnline: boolean;
}

export const RiderContext = createContext<RiderContextValue>({ isOnline: true });

export function useRiderContext(): RiderContextValue {
  return useContext(RiderContext);
}
