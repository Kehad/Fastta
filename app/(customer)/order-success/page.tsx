import React from "react";
import { ClientRoute } from "@/app/client-route";
import OrderSuccessPage from "@customer/screens/order-success";

export default function Page(): React.ReactElement {
  return (
    <ClientRoute>
      <OrderSuccessPage />
    </ClientRoute>
  );
}
