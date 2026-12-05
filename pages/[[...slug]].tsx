import React from "react";
import { useRouter, NextRouter } from "next/router";
import {
  MenuPage,
  ItemDetailPage,
  CheckoutPage,
  OrderStatusPage,
  CurrentOrdersPage,
  OrderSuccessPage,
  OrderDeclinedPage,
} from "@/user";
import { ManagerDashboardPage } from "@/manager";

export default function CatchAllRoutePage(): React.ReactElement {
  const router: NextRouter = useRouter();
  const slugParam: string | string[] | undefined = router.query.slug;
  const segments: string[] = Array.isArray(slugParam)
    ? slugParam
    : slugParam
    ? [slugParam]
    : [];

  const [first, second]: string[] = segments;

  // Manager Flow routes (/manager...)
  if (first === "manager") {
    return <ManagerDashboardPage />;
  }

  // User Ordering Flow routes (exported from @/user)
  if (!first) {
    return <MenuPage />;
  }

  if (first === "item" && second) {
    return <ItemDetailPage />;
  }

  if (first === "checkout") {
    return <CheckoutPage />;
  }

  if (first === "order-status") {
    return <OrderStatusPage />;
  }

  if (first === "current-orders") {
    return <CurrentOrdersPage />;
  }

  if (first === "order-success") {
    return <OrderSuccessPage />;
  }

  if (first === "order-declined") {
    return <OrderDeclinedPage />;
  }

  return <MenuPage />;
}
