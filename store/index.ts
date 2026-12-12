import { configureStore } from "@reduxjs/toolkit";
import orderReducer from "./orderSlice";
import managerReducer from "./managerSlice";
import waiterReducer from "./waiterSlice";
import riderReducer from "./riderSlice";

export function makeStore() {
  return configureStore({
    reducer: {
      order: orderReducer,
      manager: managerReducer,
      waiter: waiterReducer,
      rider: riderReducer,
    },
  });
}

export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore["getState"]>;
export type AppDispatch = AppStore["dispatch"];
