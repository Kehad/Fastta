"use client";

import React, { useState } from "react";
import { Plus, Users } from "lucide-react";

export default function ManagerTablesPage(): React.ReactElement {
  const [occupied, setOccupied] = useState(() => new Set([2, 5, 8, 11, 14, 18, 20, 22, 25]));
  const tables = Array.from({ length: 30 }, (_, index) => index + 1);

  const toggleTable = (table: number) => setOccupied((previous) => {
    const next = new Set(previous);
    next.has(table) ? next.delete(table) : next.add(table);
    return next;
  });

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between"><div><h2 className="text-[13px] font-extrabold text-[#344054]">Dining tables</h2><p className="mt-1 text-[9px] text-[#98A2B3]">Manage table availability and assignments</p></div><button type="button" className="flex h-8 items-center gap-1 rounded-md bg-[#0084FF] px-3 text-[10px] font-bold text-white"><Plus className="h-3.5 w-3.5" />Add table</button></div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {tables.map((table) => {
          const isOccupied = occupied.has(table);
          return (
            <button key={table} type="button" onClick={() => toggleTable(table)} className={`h-28 rounded-lg border p-4 text-left transition-colors ${isOccupied ? "border-[#F3CBCB] bg-[#FFF8F8]" : "border-[#D4E8DA] bg-[#F7FCF9]"}`}>
              <div className="flex items-center justify-between"><span className="text-[11px] font-extrabold text-[#344054]">Table {table}</span><Users className={`h-4 w-4 ${isOccupied ? "text-[#D95C5C]" : "text-[#16A36A]"}`} /></div>
              <p className={`mt-6 text-[10px] font-bold ${isOccupied ? "text-[#D95C5C]" : "text-[#16855C]"}`}>{isOccupied ? "Occupied" : "Available"}</p>
              <p className="mt-1 text-[8px] text-[#98A2B3]">{isOccupied ? "Tap to mark available" : "Tap to seat guests"}</p>
            </button>
          );
        })}
      </div>
    </div>
  );
}
