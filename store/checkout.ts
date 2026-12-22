import { createAction } from "@reduxjs/toolkit";
import type { ActiveOrder } from "@customer/types";

// Both the customer and manager stores receive the same checkout event.
export const createActiveOrder = createAction(
  "order/createActiveOrder",
  (order: ActiveOrder) => ({
    payload: order,
    meta: { createdAt: new Date().toISOString() },
  }),
);
