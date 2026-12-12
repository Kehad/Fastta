import React from "react";
import { DrinkItem } from "@customer/types";
import { Minus, Plus } from "lucide-react";

export interface DrinkCardProps {
  drink: DrinkItem;
  quantity?: number;
  onAdd: (drink: DrinkItem) => void;
  onRemove: (drink: DrinkItem) => void;
}

export function DrinkCard({
  drink,
  quantity = 0,
  onAdd,
  onRemove
}: DrinkCardProps): React.ReactElement {
  const handleClick = (): void => {
    onAdd(drink);
  };

  const handlePlusClick = (e: React.MouseEvent<HTMLButtonElement>): void => {
    e.stopPropagation();
    onAdd(drink);
  };
  const handleMinusClick = (e: React.MouseEvent<HTMLButtonElement>): void => {
    e.stopPropagation();
    console.log("Removing drink:", drink);
    onRemove(drink);
  };

  return (
    <div
      onClick={handleClick}
      className="flex flex-col items-center justify-between p-2 rounded-xl bg-gray-50/70 hover:bg-gray-100/80 border border-gray-100 transition-all cursor-pointer relative group min-w-[76px]"
    >
      {/* Plus Button */}
      <button
        type="button"
        onClick={handlePlusClick}
        className={`absolute top-1.5 right-1.5 w-4 h-4 rounded-full flex items-center justify-center transition-all ${
          quantity > 0
            ? "bg-[#0084FF] text-white"
            : "bg-white text-gray-400 group-hover:text-blue-600 shadow-xs border border-gray-200"
        }`}
      >
        <Plus className="w-2.5 h-2.5" />
      </button>
      <button
        type="button"
        onClick={handleMinusClick}
        className={`absolute top-1.5 left-1.5 w-4 h-4 rounded-full flex items-center justify-center transition-all ${
          quantity > 0
            ? "bg-[#0084FF] text-white"
            : "bg-white text-gray-400 group-hover:text-blue-600 shadow-xs border border-gray-200"
        }`}
      >
        <Minus className="w-2.5 h-2.5" />
      </button>

      {/* Drink Image */}
      <div className="w-12 h-16 flex items-center justify-center my-1">
        <img
          src={drink.image}
          alt={drink.name}
          className="max-h-full max-w-full object-contain drop-shadow-sm group-hover:scale-105 transition-transform"
        />
      </div>

      {/* Title & Price */}
      <div className="text-center w-full mt-1">
        <h4 className="text-[11px] font-medium text-gray-800 truncate">
          {drink.name}
        </h4>
        <span className="text-[11px] font-semibold text-gray-900 block">
          ₦{drink.price.toLocaleString()}
        </span>
      </div>

      {quantity > 0 && (
        <span className="absolute bottom-1 right-1 bg-blue-600 text-white text-[9px] font-bold rounded-full w-3.5 h-3.5 flex items-center justify-center">
          {quantity}
        </span>
      )}
    </div>
  );
}

export interface ViewAllDrinksCardProps {
  onClick: () => void;
}

export function ViewAllDrinksCard({ onClick }: ViewAllDrinksCardProps): React.ReactElement {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex flex-col items-center justify-center p-3 rounded-xl bg-[#0084FF] hover:bg-[#0077E6] text-white transition-all cursor-pointer min-w-[76px] h-full shadow-sm shadow-blue-500/20"
    >
      <span className="text-xs font-semibold whitespace-nowrap">View all</span>
    </button>
  );
}
