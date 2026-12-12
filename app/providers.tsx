"use client";

import React from "react";
import { Provider } from "react-redux";
import { AppStore, makeStore } from "@/store";

export function Providers({
  children,
}: {
  children: React.ReactNode;
}): React.ReactElement {
  const storeRef = React.useRef<AppStore | null>(null);
  if (!storeRef.current) {
    storeRef.current = makeStore();
  }

  return <Provider store={storeRef.current}>{children}</Provider>;
}
