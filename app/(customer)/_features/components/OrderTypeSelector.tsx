import React from "react";
import { OrderType } from "@customer/types";
import { UtensilsCrossed, ShoppingBag, PersonStanding } from "lucide-react";

export interface OrderTypeSelectorProps {
  value: OrderType;
  onChange: (val: OrderType) => void;
  className?: string;
}

export interface OrderTypeOption {
  id: OrderType;
  label: string;
  icon: React.ReactNode;
}

export function OrderTypeSelector({
  value,
  onChange,
  className = "",
}: OrderTypeSelectorProps): React.ReactElement {
  const options: OrderTypeOption[] = [
    {
      id: "dine-in",
      label: "Dine-in",
      icon: <UtensilsCrossed className="w-3.5 h-3.5" />,
    },
    {
      id: "take-away",
      label: "Take-away",
      icon: <ShoppingBag className="w-3.5 h-3.5" />,
    },
    {
      id: "pickup",
      label: "Pick up",
      icon: <PersonStanding className="w-3.5 h-3.5" />,
    },
  ];

  return (
    <div className={`grid grid-cols-3 gap-2 w-full ${className}`}>
      {options.map((opt: OrderTypeOption): React.ReactElement => {
        const isSelected: boolean = value === opt.id;
        return (
          <button
            key={opt.id}
            type="button"
            onClick={(): void => onChange(opt.id)}
            className={`flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl text-xs font-semibold transition-all duration-150 cursor-pointer ${
              isSelected
                ? "bg-[#EBF5FF] text-[#0084FF] border border-[#0084FF]/30 shadow-sm"
                : "bg-[#F3F4F6] text-gray-600 hover:bg-gray-200/80 border border-transparent"
            }`}
          >
            {opt.icon}
            <span>{opt.label}</span>
          </button>
        );
      })}
    </div>
  );
}
