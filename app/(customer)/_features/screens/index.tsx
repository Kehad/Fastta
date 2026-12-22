"use client";

import React, { useState, useMemo, useEffect } from "react";
import { MenuItem, OrderType } from "@customer/types";
import {
  restaurantInfo,

  plateCountOptions,
} from "@customer/data/mockData";
import {
  RestaurantHeader,
  SearchBar,
  OrderTypeSelector,
  CategoryPills,
  MenuItemCard,
  PlateTabs,
} from "@customer/components";
import { useOrder, OrderContextType } from "@customer/context/OrderContext";
import { useOrderRouter, OrderRouter } from "@customer/hooks/useOrderRouter";
import { ShoppingBag, UtensilsCrossed } from "lucide-react";
import { Button, Select, Text } from "@/components";

import { useSelector } from "react-redux";
import { RootState } from "@/store";
import { isAvailable } from "@/store/managerSlice";
export default function MenuPage(): React.ReactElement {
  const catalog = useSelector((state:RootState)=>state.manager.catalog);
  const categories = ["Popular",...catalog.categories.filter(c=>c.available).map(c=>c.name)];
  const router: OrderRouter = useOrderRouter();
  const {
    orderType,
    setOrderType,
    plateCount,
    setPlateCount,
    activePlate,
    setActivePlate,
    addPlate,
    hasConfirmedPlateCount,
    setHasConfirmedPlateCount,
    itemCount,
    total,
    activeOrder,
  }: OrderContextType = useOrder();

  console.log('active order', activeOrder)

  const [selectedCategory, setSelectedCategory] = useState<string>("Popular");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedItemId, setSelectedItemId] = useState<string | null>(null);

  // Sync order type from router query if available (e.g. ?type=take-away)
  useEffect((): void => {
    if (router.queryOrderType) {
      setOrderType(router.queryOrderType as OrderType);
    }
  }, [router.queryOrderType, setOrderType]);

  const filteredItems: MenuItem[] = useMemo((): MenuItem[] => {
    return catalog.items.filter(item => {
      if (!isAvailable(item,catalog)) return false;
      const matchesCategory: boolean =
        selectedCategory === "Popular"
          ? Boolean(item.isPopular)
          : item.category.toLowerCase() === selectedCategory.toLowerCase();

      const matchesSearch: boolean =
        searchQuery.trim() === "" ||
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        Boolean(item.description?.toLowerCase().includes(searchQuery.toLowerCase()));

      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery,catalog]);

  const handleOrderTypeChange = (nextType: OrderType): void => {
    setOrderType(nextType);
    setSelectedItemId(null);
  };

  const handleSelectItem = (item: MenuItem): void => {
    if (orderType === "dine-in" || orderType === "delivery") {
      void router.goToItem(item.id);
      return;
    }

    setSelectedItemId((prev: string | null): string | null =>
      prev === item.id ? null : item.id
    );
  };

  const handleItemButtonClick = (item: MenuItem): void => {
    if (orderType === "dine-in" || orderType === "delivery") {
      void router.goToItem(item.id);
      return;
    }

    setSelectedItemId((prev: string | null): string | null =>
      prev === item.id ? null : item.id
    );
  };

  const handleContinueToCustomize = (): void => {
    if (selectedItemId) {
      void router.goToItem(selectedItemId);
    }
  };

  const handleViewOrderStatus = (): void => {
    void router.goToOrderStatus();
  };

  const handleGoToCheckout = (): void => {
    void router.goToCheckout();
  };

  // Screen 1: Plate Count Selection Intro
  if (!hasConfirmedPlateCount && !activeOrder) {
    return (
      <div className="flex-1 flex flex-col justify-center p-6 bg-surface">
        <div className="w-full space-y-6">
          {/* Restaurant Logo & Name */}
          <div className="text-center space-y-1.5">
            <div className="w-10 h-10 rounded-full bg-dark text-white flex items-center justify-center mx-auto mb-3 shadow-sm">
              <UtensilsCrossed className="w-4 h-4" />
            </div>
            <Text as="h1" variant="h1" className="block">
              {restaurantInfo.name}
            </Text>
            <Text as="p" variant="caption" tone="muted" className="block">
              {restaurantInfo.subtitle}
            </Text>
          </div>

          {/* Plate Count Dropdown */}
          <div className="pt-4 space-y-4">
            <Select
              label="How many plates do you want to order?"
              value={String(plateCount)}
              options={plateCountOptions}
              onChange={(val: string): void => setPlateCount(Number(val) || 1)}
            />

            <Button
              size="lg"
              fullWidth
              onClick={(): void => setHasConfirmedPlateCount(true)}
            >
              Continue
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col bg-surface">
      {/* Content Area */}
      <div className="p-4 space-y-4 pb-28">
        {/* Screen 2: Plate Tabs Header when placing a new order; Screen 9: RestaurantHeader when tracking */}
        {activeOrder ? (
          <>
            <RestaurantHeader restaurant={restaurantInfo} />
            <SearchBar
              value={searchQuery}
              onChange={(val: string): void => setSearchQuery(val)}
              placeholder="Search Meals"
            />
            <OrderTypeSelector value={orderType} onChange={handleOrderTypeChange} />
          </>
        ) : (
          <>
            <PlateTabs
              plateCount={plateCount}
              activePlate={activePlate}
              onSelectPlate={(p: number): void => setActivePlate(p)}
              onAddPlate={addPlate}
            />
            <SearchBar
              value={searchQuery}
              onChange={(val: string): void => setSearchQuery(val)}
              placeholder="Search Meals"
            />
          </>
        )}

        {/* Category Pills */}
        <CategoryPills
          categories={categories}
          selectedCategory={selectedCategory}
          onSelect={(cat: string): void => setSelectedCategory(cat)}
        />

        {/* Section Heading & Count */}
        <div className="flex items-center justify-between pt-1">
          <Text as="h2" variant="h2">
            {selectedCategory === "Popular"
              ? "Popular at the Feast"
              : selectedCategory}
          </Text>
          <Text variant="label" tone="primary">
            {filteredItems.length} {filteredItems.length === 1 ? "item" : "items"}
          </Text>
        </div>

        {/* Menu Items List */}
        <div className="space-y-1">
          {filteredItems.length > 0 ? (
            filteredItems.map((item: MenuItem): React.ReactElement => (
              <MenuItemCard
                key={item.id}
                item={item}
                isSelected={
                  orderType !== "dine-in" &&
                  orderType !== "delivery" &&
                  selectedItemId === item.id
                }
                onSelect={handleSelectItem}
                onButtonClick={handleItemButtonClick}
              />
            ))
          ) : (
            <div className="text-center py-12">
              <Text variant="body" tone="muted">
                No meals found matching your search.
              </Text>
            </div>
          )}
        </div>
      </div>

      {/* Floating Bottom Bar */}
      {(selectedItemId || activeOrder || itemCount > 0) && (
        <div className="sticky bottom-0 inset-x-0 p-4 bg-surface/95 backdrop-blur-md border-t border-brand-border/60 z-30 shadow-lg space-y-2">
          {orderType !== "dine-in" &&
          orderType !== "delivery" &&
          selectedItemId ? (
            <Button size="lg" fullWidth onClick={handleContinueToCustomize}>
              Continue
            </Button>
          ) : activeOrder ? (
            <Button
              variant="magenta"
              size="lg"
              fullWidth
              onClick={handleViewOrderStatus}
              className="rounded-2xl"
            >
              View Order Status
            </Button>
          ) : (
            <button
              type="button"
              onClick={handleGoToCheckout}
              className="w-full flex items-center justify-between px-4 py-3 rounded-2xl bg-primary hover:bg-primary-hover text-white shadow-md shadow-primary/25 transition-all active:scale-[0.99] cursor-pointer font-sans"
            >
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-4 h-4" />
                <span className="text-xs font-semibold">
                  {itemCount} {itemCount === 1 ? "item" : "items"}
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="text-xs text-blue-100 font-normal">View Order</span>
                <span className="text-sm font-bold">₦{total.toLocaleString()}</span>
              </div>
            </button>
          )}
        </div>
      )}
    </div>
  );
}
