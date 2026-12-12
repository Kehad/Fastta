import React from "react";
import { ClientRoute } from "@/app/client-route";
import CheckoutPage from "@customer/screens/checkout";

export default function Page(): React.ReactElement {
  return (
    <ClientRoute>
      <CheckoutPage />
    </ClientRoute>
  );
}
