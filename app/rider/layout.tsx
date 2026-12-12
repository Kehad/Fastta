import type { Metadata } from "next";
import React from "react";
import RiderLayout from "@rider/components/RiderLayout";

export const metadata: Metadata = {
  title: "Fastta Rider - The Feast Restaurant",
};

export default function RiderRouteLayout({ children }: Readonly<{ children: React.ReactNode }>): React.ReactElement {
  return <RiderLayout>{children}</RiderLayout>;
}
