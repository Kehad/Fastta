import React from "react";
import { ClientRoute } from "@/app/client-route";
import OrderStatusPage from "@customer/screens/order-status";

export default function Page(): React.ReactElement {
  return (
    <ClientRoute>
      <OrderStatusPage />
    </ClientRoute>
  );
}
