import React from "react";
import { MenuItem } from "@customer/types";
import { Button } from "@/components/ui/Button";
import { Check } from "lucide-react";

export interface MenuItemCardProps {
  item: MenuItem;
  isSelected?: boolean;
  onSelect: (item: MenuItem) => void;
  onButtonClick?: (item: MenuItem) => void;
}

export function MenuItemCard({
  item,
  isSelected = false,
  onSelect,
  onButtonClick,
}: MenuItemCardProps): React.ReactElement {
  const formattedPrice: string = `₦${item.price.toLocaleString()}`;

  const handleCardClick = (): void => {
    onSelect(item);
  };

  const handleActionClick = (e: React.MouseEvent<HTMLButtonElement>): void => {
    e.stopPropagation();
    if (onButtonClick) {
      onButtonClick(item);
    } else {
      onSelect(item);
    }
  };

  return (
    <div
      onClick={handleCardClick}
      className={`flex items-center gap-3.5 p-2.5 rounded-2xl transition-all cursor-pointer group border ${
        isSelected
          ? "border-[#0084FF] bg-blue-50/25 shadow-sm ring-1 ring-[#0084FF]/20"
          : "border-transparent hover:bg-gray-50/80"
      }`}
    >
      {/* Thumbnail */}
      <div className="relative w-20 h-20 rounded-xl overflow-hidden bg-gray-100 flex-shrink-0 shadow-sm">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>

      {/* Details */}
      <div className="flex-1 min-w-0 pr-1">
        <h3 className="text-sm font-semibold text-gray-900 truncate tracking-tight">
          {item.name}
        </h3>
        {item.description && (
          <p className="text-xs text-gray-400 line-clamp-1 mt-0.5">
            {item.description}
          </p>
        )}
        <div className="flex items-baseline gap-1 mt-1.5">
          <span className="text-sm font-bold text-gray-900">{formattedPrice}</span>
          {item.priceUnit && (
            <span className="text-[11px] text-gray-500 font-normal">
              {item.priceUnit}
            </span>
          )}
        </div>
      </div>

      {/* Action Button */}
      <div className="flex-shrink-0">
        <Button
          size="sm"
          onClick={handleActionClick}
          className={`rounded-lg text-xs font-semibold px-3 py-1.5 shadow-none gap-1 ${
            isSelected
              ? "bg-[#0084FF] text-white"
              : "bg-[#0084FF] hover:bg-[#0077E6] text-white"
          }`}
        >
          {isSelected ? (
            <>
              <Check className="w-3.5 h-3.5" />
              <span>Selected</span>
            </>
          ) : (
            item.actionLabel || "Add plate"
          )}
        </Button>
      </div>
    </div>
  );
}
