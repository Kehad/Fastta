"use client";

import React, { useState } from "react";
import { ChevronDown, ChevronUp, Minus, Plus } from "lucide-react";
import Header from "@waiter/components/header";
import { useWaiter, WaiterContextType } from "@waiter/context/WaiterContext";
import { WaiterMenuCategory } from "@waiter/types";

export default function UpdateMenuPage() {
  const [query, setQuery] = useState<string>("");
  const [selectedTag, setSelectedTag] = useState<string>("Popular");
  const { menu: menuData, updateMenu }: WaiterContextType = useWaiter();
  const [expandedCategories, setExpandedCategories] = useState<
    Record<string, boolean>
  >({
    "rice-mains": true,
    swallow: true,
    soups: true,
  });

  const toggleCategory = (categoryId: string) => {
    setExpandedCategories((prev) => ({
      ...prev,
      [categoryId]: !prev[categoryId],
    }));
  };

  const toggleItemSwitch = (categoryId: string, itemId: string) => {
    updateMenu(
      menuData.map((cat) =>
        cat.id !== categoryId
          ? cat
          : {
              ...cat,
              items: cat.items.map((item) =>
                item.id === itemId ? { ...item, enabled: !item.enabled } : item,
              ),
            },
      ) as WaiterMenuCategory[],
    );
  };

  const updateQuantity = (
    categoryId: string,
    itemId: string,
    delta: number,
  ) => {
    updateMenu(
      menuData.map((cat) =>
        cat.id !== categoryId
          ? cat
          : {
              ...cat,
              items: cat.items.map((item) =>
                item.id === itemId
                  ? {
                      ...item,
                      quantity: Math.max(0, (item.quantity ?? 0) + delta),
                    }
                  : item,
              ),
            },
      ) as WaiterMenuCategory[],
    );
  };

  const toggleStockLevel = (categoryId: string, itemId: string) => {
    updateMenu(
      menuData.map((cat) =>
        cat.id !== categoryId
          ? cat
          : {
              ...cat,
              items: cat.items.map((item) =>
                item.id === itemId
                  ? { ...item, stock: item.stock === "High" ? "Low" : "High" }
                  : item,
              ),
            },
      ) as WaiterMenuCategory[],
    );
  };

  const normalizedQuery = query.trim().toLowerCase();
  const visibleMenuData = menuData
    .filter(
      (category) => selectedTag === "Popular" || category.title === selectedTag,
    )
    .map((category) => ({
      ...category,
      items: category.items.filter(
        (item) =>
          !normalizedQuery ||
          item.name.toLowerCase().includes(normalizedQuery) ||
          category.title.toLowerCase().includes(normalizedQuery),
      ),
    }))
    .filter((category) => !normalizedQuery || category.items.length > 0);

  return (
    <div className="min-h-full px-3 pt-3 pb-4">
      <Header
        query={query}
        setQuery={setQuery}
        placeholder="Search menu item..."
        filterLabel="Filter menu"
      />

      {/* Filter Pills */}
      <div className="no-scrollbar mb-3 flex gap-2 overflow-x-auto">
        {["Popular", ...menuData.map((category) => category.title)].map(
          (tag) => {
            const isActive = selectedTag === tag;
            return (
              <button
                key={tag}
                type="button"
                onClick={() => setSelectedTag(tag)}
                className={`h-8 rounded-full px-3 text-[11px] font-bold ${
                  isActive
                    ? "bg-[#dceafa] text-primary"
                    : "border border-brand-border/70 bg-surface text-ink-muted"
                }`}
              >
                {tag}
              </button>
            );
          },
        )}
      </div>

      {/* Accordion Categories */}
      <div className="space-y-2">
        {visibleMenuData.map((category) => {
          const isOpen = !!expandedCategories[category.id];
          return (
            <section
              key={category.id}
              className="rounded-lg bg- px-3 py-2 shadow-[0_1px_2px_rgba(15,23,42,0.04)]"
            >
              {/* Category Header */}
              <button
                type="button"
                onClick={() => toggleCategory(category.id)}
                className="w-full flex items-center justify-between py-2 text-left"
              >
                <span className="text-[13px] font-extrabold text-ink">
                  {category.title}
                </span>
                {isOpen ? (
                  <ChevronUp className="w-4 h-4 text-gray-500" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-gray-500" />
                )}
              </button>

              {/* Category Items */}
              {isOpen && category.items.length > 0 && (
                <div className="mt-1.5 space-y-2.5">
                  {category.items.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between rounded-lg border border-brand-border/60  px-3 py-2.5"
                    >
                      {/* Dish Name */}
                      <span className="text-[13.5px] font-medium text-gray-800 truncate pr-2">
                        {item.name}
                      </span>

                      {/* Right Controls */}
                      <div className="flex items-center gap-3 shrink-0">
                        {/* Quantity Stepper Control */}
                        {item.controlType === "counter" && (
                          <div className="flex items-center gap-2.5">
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(category.id, item.id, -1)
                              }
                              className="w-6 h-6 rounded-full border border-[#007AFF] text-[#007AFF] flex items-center justify-center hover:bg-blue-50 transition"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="text-xs font-semibold text-gray-800 w-3 text-center">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(category.id, item.id, 1)
                              }
                              className="w-6 h-6 rounded-full bg-[#007AFF] text-white flex items-center justify-center hover:bg-blue-600 transition"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        )}

                        {/* High / Low Stock Pill Control */}
                        {item.controlType === "stock" && (
                          <button
                            type="button"
                            onClick={() =>
                              toggleStockLevel(category.id, item.id)
                            }
                            className={`flex items-center justify-between gap-2 px-3 py-1 rounded-full text-xs font-medium min-w-[76px] transition ${
                              item.stock === "High"
                                ? "bg-[#E8F8EE] text-[#28A745]"
                                : "bg-[#FFF3E0] text-[#F59E0B]"
                            }`}
                          >
                            <span>{item.stock}</span>
                            <ChevronDown className="w-3.5 h-3.5 opacity-80" />
                          </button>
                        )}

                        {/* Toggle Switch */}
                        <button
                          type="button"
                          role="switch"
                          aria-checked={item.enabled}
                          onClick={() => toggleItemSwitch(category.id, item.id)}
                          className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-200 ${
                            item.enabled ? "bg-[#007AFF]" : "bg-[#E5F1FF]"
                          }`}
                        >
                          <span
                            className={`inline-block h-5 w-5 transform rounded-full transition-transform duration-200 shadow-sm ${
                              item.enabled
                                ? "translate-x-[22px] bg-white"
                                : "translate-x-[2px] bg-[#007AFF]"
                            }`}
                          />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
}
