"use client";

import React, { useMemo, useState } from "react";
import { mockMenuItems, categories } from "@customer/data/mockData";
import { MenuItem } from "@customer/types";

export default function ManagerMenuPage(): React.ReactElement {
  const [search, setSearch] = useState<string>("");
  const [category, setCategory] = useState<string>("Popular");
  const [availableIds, setAvailableIds] = useState<Set<string>>(
    (): Set<string> => new Set(mockMenuItems.map((item: MenuItem): string => item.id)),
  );
  const [prices, setPrices] = useState<Record<string, number>>(
    (): Record<string, number> =>
      Object.fromEntries(
        mockMenuItems.map((item: MenuItem): [string, number] => [item.id, item.price]),
      ),
  );

  const visibleItems: MenuItem[] = useMemo((): MenuItem[] => {
    const query: string = search.trim().toLowerCase();
    return mockMenuItems.filter((item: MenuItem): boolean => {
      const matchesCategory: boolean =
        category === "Popular"
          ? Boolean(item.isPopular)
          : item.category === category;
      const matchesSearch: boolean =
        query === "" ||
        item.name.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });
  }, [category, search]);

  const toggleAvailability = (itemId: string): void => {
    setAvailableIds((previous: Set<string>): Set<string> => {
      const next: Set<string> = new Set(previous);
      if (next.has(itemId)) {
        next.delete(itemId);
      } else {
        next.add(itemId);
      }
      return next;
    });
  };

  return (
      <div className="space-y-5">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-lg font-bold text-gray-900">Menu items</h2>
            <p className="text-xs text-gray-500 mt-1">
              Update availability and prices for customer ordering.
            </p>
          </div>
          <input
            type="search"
            value={search}
            onChange={(event: React.ChangeEvent<HTMLInputElement>): void =>
              setSearch(event.target.value)
            }
            placeholder="Search menu..."
            className="h-10 w-full md:w-72 rounded-xl border border-gray-200 bg-white px-3 text-sm outline-none focus:border-[#0084FF]"
          />
        </div>

        <div className="flex gap-2 overflow-x-auto no-scrollbar">
          {categories.map(
            (itemCategory: string): React.ReactElement => (
              <button
                key={itemCategory}
                type="button"
                onClick={(): void => setCategory(itemCategory)}
                className={`whitespace-nowrap rounded-full px-3 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                  category === itemCategory
                    ? "bg-[#0084FF] text-white"
                    : "border border-gray-200 bg-white text-gray-600"
                }`}
              >
                {itemCategory}
              </button>
            ),
          )}
        </div>

        {visibleItems.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-gray-300 bg-white p-10 text-center">
            <p className="text-sm font-semibold text-gray-900">No menu items found</p>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {visibleItems.map(
              (item: MenuItem): React.ReactElement => {
                const isAvailable: boolean = availableIds.has(item.id);
                return (
                  <article
                    key={item.id}
                    className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-40 w-full object-cover"
                    />
                    <div className="p-4">
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <h3 className="text-sm font-bold text-gray-900">{item.name}</h3>
                          <p className="mt-1 text-xs text-gray-500">{item.category}</p>
                        </div>
                        <button
                          type="button"
                          role="switch"
                          aria-checked={isAvailable}
                          onClick={(): void => toggleAvailability(item.id)}
                          className={`relative h-6 w-11 flex-shrink-0 rounded-full transition-colors cursor-pointer ${
                            isAvailable ? "bg-emerald-500" : "bg-gray-300"
                          }`}
                          aria-label={`Toggle ${item.name}`}
                        >
                          <span
                            className={`absolute top-1 h-4 w-4 rounded-full bg-white shadow transition-transform ${
                              isAvailable ? "translate-x-6" : "translate-x-1"
                            }`}
                          />
                        </button>
                      </div>

                      <div className="mt-4">
                        <label className="text-[11px] font-semibold text-gray-500">
                          Price
                        </label>
                        <div className="mt-1 flex h-10 items-center rounded-lg border border-gray-200 px-3">
                          <span className="text-sm font-semibold text-gray-500">₦</span>
                          <input
                            type="number"
                            min={0}
                            value={prices[item.id]}
                            onChange={(event: React.ChangeEvent<HTMLInputElement>): void =>
                              setPrices((previous: Record<string, number>): Record<string, number> => ({
                                ...previous,
                                [item.id]: Number(event.target.value),
                              }))
                            }
                            className="min-w-0 flex-1 px-2 text-sm font-bold text-gray-900 outline-none"
                          />
                        </div>
                      </div>

                      <p
                        className={`mt-3 text-xs font-semibold ${
                          isAvailable ? "text-emerald-600" : "text-red-600"
                        }`}
                      >
                        {isAvailable ? "Available" : "Unavailable"}
                      </p>
                    </div>
                  </article>
                );
              },
            )}
          </div>
        )}
      </div>
  );
}
