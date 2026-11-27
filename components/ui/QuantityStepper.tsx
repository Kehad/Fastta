import React from "react";
import { Minus, Plus } from "lucide-react";

export interface QuantityStepperProps {
  value: number;
  min?: number;
  max?: number;
  onChange: (val: number) => void;
  className?: string;
}

export function QuantityStepper({
  value,
  min = 1,
  max = 99,
  onChange,
  className = "",
}: QuantityStepperProps): React.ReactElement {
  const handleDecrement = (e: React.MouseEvent<HTMLButtonElement>): void => {
    e.stopPropagation();
    if (value > min) onChange(value - 1);
  };

  const handleIncrement = (e: React.MouseEvent<HTMLButtonElement>): void => {
    e.stopPropagation();
    if (value < max) onChange(value + 1);
  };

  return (
    <div className={`inline-flex items-center gap-2 ${className}`}>
      <button
        type="button"
        onClick={handleDecrement}
        disabled={value <= min}
        className="w-6 h-6 rounded-full border border-blue-400 text-[#0084FF] flex items-center justify-center hover:bg-blue-50 active:scale-95 transition-all disabled:opacity-30 disabled:border-gray-300 disabled:text-gray-400 cursor-pointer"
      >
        <Minus className="w-3 h-3" />
      </button>

      <span className="text-xs font-semibold text-gray-900 min-w-[14px] text-center">
        {value}
      </span>

      <button
        type="button"
        onClick={handleIncrement}
        disabled={value >= max}
        className="w-6 h-6 rounded-full bg-[#0084FF] text-white flex items-center justify-center hover:bg-[#0077E6] active:scale-95 transition-all shadow-sm shadow-blue-500/20 cursor-pointer"
      >
        <Plus className="w-3 h-3" />
      </button>
    </div>
  );
}
