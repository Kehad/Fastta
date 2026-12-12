import React from "react";
import { ClientRoute } from "@/app/client-route";
import MenuPage from "@customer/screens/index";

export default function Page(): React.ReactElement {
  return (
    <ClientRoute>
      <MenuPage />
    </ClientRoute>
  );
}
