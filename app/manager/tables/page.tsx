"use client";

import React from "react";
import { Grid2X2 } from "lucide-react";

export default function ManagerTablesPage(): React.ReactElement {
  return (
    <div className="rounded-2xl border border-dashed border-gray-300 bg-white p-10 text-center">
      <Grid2X2 className="mx-auto h-6 w-6 text-gray-400" />
      <p className="mt-3 text-sm font-bold text-gray-900">
        No table assignments yet
      </p>
      <p className="mt-1 text-xs text-gray-500">
        Table management can be added here.
      </p>
    </div>
  );
}
