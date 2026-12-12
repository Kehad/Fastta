import React from "react";
import { Plus } from "lucide-react";

export interface PlateTabsProps {
  plateCount: number;
  activePlate: number;
  onSelectPlate: (plate: number) => void;
  onAddPlate: () => void;
  className?: string;
}

export function PlateTabs({
  plateCount,
  activePlate,
  onSelectPlate,
  onAddPlate,
  className = "",
}: PlateTabsProps): React.ReactElement {
  const plates: number[] = Array.from(
    { length: Math.max(1, plateCount) },
    (_: unknown, idx: number): number => idx + 1
  );

  return (
    <div
      className={`flex bg-[#E5F3FF] items-center justify-between gap-2 py-3 px-3 rounded-[25px] border-b border-brand-border/70 ${className}`}
    >
      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
        {plates.map((plateNum: number): React.ReactElement => {
          const isActive: boolean = activePlate === plateNum;
          return (
            <button
              key={plateNum}
              type="button"
              onClick={(): void => onSelectPlate(plateNum)}
              className={`whitespace-nowrap px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer font-sans ${
                isActive
                  ? "bg-primary text-white shadow-xs"
                  : "bg-surface-muted text-ink-secondary hover:bg-gray-200"
              }`}
            >
              Plate {plateNum}
            </button>
          );
        })}
      </div>

      <button
        type="button"
        onClick={onAddPlate}
        className="inline-flex items-center gap-1 whitespace-nowrap text-xs font-semibold text-primary hover:text-primary-hover px-2 py-1 rounded-lg hover:bg-primary-light transition-colors cursor-pointer font-sans"
      >
        <Plus className="w-3.5 h-3.5" />
        <span>Add Plate</span>
      </button>
    </div>
  );
}
