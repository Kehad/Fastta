import React from "react";
import { ProteinItem } from "@customer/types";
import { Plus } from "lucide-react";

export interface ProteinCardProps {
  protein: ProteinItem;
  quantity?: number;
  onAdd: (protein: ProteinItem) => void;
}

export function ProteinCard({
  protein,
  quantity = 0,
  onAdd,
}: ProteinCardProps): React.ReactElement {
  const handleClick = (): void => {
    onAdd(protein);
  };

  const handlePlusClick = (e: React.MouseEvent<HTMLButtonElement>): void => {
    e.stopPropagation();
    onAdd(protein);
  };

  return (
    <div
      onClick={handleClick}
      className="flex flex-col items-center p-1.5 rounded-xl border border-gray-100 bg-gray-50/70 hover:bg-gray-100/80 transition-all cursor-pointer relative group"
    >
      {/* Plus / Quantity Badge */}
      <button
        type="button"
        onClick={handlePlusClick}
        className={`absolute top-1 right-1 w-4 h-4 rounded-full flex items-center justify-center transition-all ${
          quantity > 0
            ? "bg-[#0084FF] text-white"
            : "bg-white text-gray-400 group-hover:text-blue-600 shadow-xs border border-gray-200"
        }`}
      >
        <Plus className="w-2.5 h-2.5" />
      </button>

      {/* Protein Image */}
      <div className="w-12 h-12 rounded-lg overflow-hidden bg-gray-100 mb-1">
        <img
          src={protein.image}
          alt={protein.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform"
        />
      </div>

      {/* Name and Price */}
      <span className="text-[11px] font-medium text-gray-800 text-center truncate w-full">
        {protein.name}
      </span>
      <span className="text-[10px] font-bold text-gray-900">
        ₦{protein.price.toLocaleString()}
      </span>

      {quantity > 0 && (
        <span className="absolute bottom-1 right-1 bg-blue-600 text-white text-[9px] font-bold rounded-full w-3.5 h-3.5 flex items-center justify-center">
          {quantity}
        </span>
      )}
    </div>
  );
}
