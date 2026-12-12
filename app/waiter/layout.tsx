import type { Metadata } from "next";
import React from "react";
import { WaiterLayout } from "@waiter/components/WaiterLayout";

export const metadata: Metadata = {
  title: "Fastta Waiter - The Feast Restaurant",
};

export default function WaiterRouteLayout({
  children,
}: Readonly<{ children: React.ReactNode }>): React.ReactElement {
  return <WaiterLayout>{children}</WaiterLayout>;
}
