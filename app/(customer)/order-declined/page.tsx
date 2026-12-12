import React from "react";
import { ClientRoute } from "@/app/client-route";
import OrderDeclinedPage from "@customer/screens/order-declined";

export default function Page(): React.ReactElement {
  return (
    <ClientRoute>
      <OrderDeclinedPage />
    </ClientRoute>
  );
}
