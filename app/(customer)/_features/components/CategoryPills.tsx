import React from "react";

export interface CategoryPillsProps {
  categories: string[];
  selectedCategory: string;
  onSelect: (category: string) => void;
  className?: string;
}

export function CategoryPills({
  categories,
  selectedCategory,
  onSelect,
  className = "",
}: CategoryPillsProps): React.ReactElement {
  return (
    <div
      className={`flex items-center gap-2 overflow-x-auto no-scrollbar scroll-smooth py-1 ${className}`}
      style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
    >
      {categories.map((cat: string): React.ReactElement => {
        const isSelected: boolean = selectedCategory === cat;
        return (
          <button
            key={cat}
            type="button"
            onClick={(): void => onSelect(cat)}
            className={`whitespace-nowrap px-4 py-2 rounded-xl text-xs font-medium transition-all ${
              isSelected
                ? "bg-[#18181B] text-white shadow-sm"
                : "bg-[#F3F4F6] text-gray-600 hover:bg-gray-200/80"
            }`}
          >
            {cat}
          </button>
        );
      })}
    </div>
  );
}
