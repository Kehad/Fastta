"use client";

import React, { Suspense } from "react";

export function ClientRoute({
  children,
}: {
  children: React.ReactNode;
}): React.ReactElement {
  return <Suspense fallback={<div className="min-h-24" />}>{children}</Suspense>;
}
