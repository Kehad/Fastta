import type { Metadata } from "next";
import React from "react";
import { ManagerLayout } from "@manager/components/ManagerLayout";

export const metadata: Metadata = {
  title: "Fastta Manager - The Feast Restaurant",
};

export default function ManagerRouteLayout({
  children,
}: Readonly<{ children: React.ReactNode }>): React.ReactElement {
  return <ManagerLayout>{children}</ManagerLayout>;
}
