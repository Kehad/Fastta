import React from "react";
import { ClientRoute } from "@/app/client-route";
import ItemDetailPage from "@customer/screens/item/[id]";

export default function Page(): React.ReactElement {
  return (
    <ClientRoute>
      <ItemDetailPage />
    </ClientRoute>
  );
}
