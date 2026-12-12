import React from "react";
import { SoupItem } from "@customer/types";

export interface SoupCardProps {
  soup: SoupItem;
  isSelected: boolean;
  onSelect: (soup: SoupItem) => void;
}

export function SoupCard({
  soup,
  isSelected,
  onSelect,
}: SoupCardProps): React.ReactElement {
  const handleClick = (): void => {
    onSelect(soup);
  };

  return (
    <div
      onClick={handleClick}
      className={`flex flex-col items-center p-1.5 rounded-xl border transition-all cursor-pointer relative group ${
        isSelected
          ? "border-[#0084FF] bg-blue-50/40 ring-1 ring-[#0084FF]"
          : "border-gray-100 bg-gray-50/70 hover:bg-gray-100/80"
      }`}
    >
      <div className="w-12 h-12 rounded-lg overflow-hidden bg-gray-100 mb-1">
        <img
          src={soup.image}
          alt={soup.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform"
        />
      </div>
      <span className="text-[11px] font-medium text-gray-800 text-center truncate w-full">
        {soup.name}
      </span>
      {soup.price && soup.price > 0 ? (
        <span className="text-[10px] text-gray-500 font-semibold">
          +₦{soup.price.toLocaleString()}
        </span>
      ) : null}
    </div>
  );
}
