import React from "react";
import { ClientRoute } from "@/app/client-route";
import CurrentOrdersPage from "@customer/screens/current-orders";

export default function Page(): React.ReactElement {
  return (
    <ClientRoute>
      <CurrentOrdersPage />
    </ClientRoute>
  );
}
