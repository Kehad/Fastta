import { configureStore } from "@reduxjs/toolkit";
import orderReducer from "./orderSlice";
import managerReducer from "./managerSlice";
import waiterReducer from "./waiterSlice";

export function makeStore() {
  return configureStore({
    reducer: {
      order: orderReducer,
      manager: managerReducer,
      waiter: waiterReducer,
    },
  });
}

export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore["getState"]>;
export type AppDispatch = AppStore["dispatch"];
