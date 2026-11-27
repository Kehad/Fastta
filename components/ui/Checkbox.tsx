import React from "react";
import { Check } from "lucide-react";

export interface CheckboxProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  id?: string;
  className?: string;
}

export function Checkbox({
  checked,
  onChange,
  id,
  className = "",
}: CheckboxProps): React.ReactElement {
  const handleClick = (): void => {
    onChange(!checked);
  };

  return (
    <button
      type="button"
      id={id}
      role="checkbox"
      aria-checked={checked}
      onClick={handleClick}
      className={`w-5 h-5 rounded-md border flex items-center justify-center transition-all ${
        checked
          ? "bg-[#0084FF] border-[#0084FF] text-white"
          : "border-gray-300 bg-white hover:border-gray-400"
      } ${className}`}
    >
      {checked && <Check className="w-3.5 h-3.5 stroke-[2.5]" />}
    </button>
  );
}
