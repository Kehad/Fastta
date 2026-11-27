import React, { useState, useMemo, useEffect } from "react";
import { MenuItem, OrderType } from "@/user/types";
import { restaurantInfo, categories, mockMenuItems } from "@/user/data/mockData";
import { RestaurantHeader } from "@/user/components/RestaurantHeader";
import { SearchBar } from "@/user/components/SearchBar";
import { OrderTypeSelector } from "@/user/components/OrderTypeSelector";
import { CategoryPills } from "@/user/components/CategoryPills";
import { MenuItemCard } from "@/user/components/MenuItemCard";
import { useOrder, OrderContextType } from "@/user/context/OrderContext";
import { useOrderRouter, OrderRouter } from "@/user/hooks/useOrderRouter";
import { ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/Button";

export default function MenuPage(): React.ReactElement {
  const router: OrderRouter = useOrderRouter();
  const { orderType, setOrderType, itemCount, total, activeOrder }: OrderContextType = useOrder();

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
    return mockMenuItems.filter((item: MenuItem): boolean => {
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
  }, [selectedCategory, searchQuery]);

  const handleOrderTypeChange = (nextType: OrderType): void => {
    setOrderType(nextType);
    setSelectedItemId(null);
  };

  const handleSelectItem = (item: MenuItem): void => {
    if (orderType === "dine-in") {
      void router.goToItem(item.id);
      return;
    }

    // For non-dine-in modes, toggle selection so the dish can be selected and deselected
    setSelectedItemId((prev: string | null): string | null =>
      prev === item.id ? null : item.id
    );
  };

  const handleItemButtonClick = (item: MenuItem): void => {
    if (orderType === "dine-in") {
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

  return (
    <div className="flex-1 flex flex-col bg-white">
      {/* Content Area */}
      <div className="p-4 space-y-4 pb-28">
        {/* Restaurant Header */}
        <RestaurantHeader restaurant={restaurantInfo} />

        {/* Search */}
        <SearchBar
          value={searchQuery}
          onChange={(val: string): void => setSearchQuery(val)}
          placeholder="Search Meals"
        />

        {/* Order Mode Tabs */}
        <OrderTypeSelector value={orderType} onChange={handleOrderTypeChange} />

        {/* Category Pills */}
        <CategoryPills
          categories={categories}
          selectedCategory={selectedCategory}
          onSelect={(cat: string): void => setSelectedCategory(cat)}
        />

        {/* Section Heading & Count */}
        <div className="flex items-center justify-between pt-1">
          <h2 className="text-base font-bold text-gray-900 tracking-tight">
            {selectedCategory === "Popular"
              ? "Popular at the Feast"
              : selectedCategory}
          </h2>
          <span className="text-xs font-semibold text-[#0084FF]">
            {filteredItems.length} {filteredItems.length === 1 ? "item" : "items"}
          </span>
        </div>

        {/* Menu Items List */}
        <div className="space-y-1">
          {filteredItems.length > 0 ? (
            filteredItems.map((item: MenuItem): React.ReactElement => (
              <MenuItemCard
                key={item.id}
                item={item}
                isSelected={orderType !== "dine-in" && selectedItemId === item.id}
                onSelect={handleSelectItem}
                onButtonClick={handleItemButtonClick}
              />
            ))
          ) : (
            <div className="text-center py-12 text-gray-400 text-xs">
              No meals found matching your search.
            </div>
          )}
        </div>
      </div>

      {/* Floating Bottom Bar */}
      <div className="sticky bottom-0 inset-x-0 p-4 bg-white/95 backdrop-blur-md border-t border-gray-100 z-30 shadow-lg space-y-2">
        {orderType !== "dine-in" && selectedItemId ? (
          <Button
            size="lg"
            fullWidth
            onClick={handleContinueToCustomize}
            className="rounded-2xl shadow-md text-sm font-bold bg-[#0084FF] hover:bg-[#0077E6]"
          >
            Continue
          </Button>
        ) : activeOrder ? (
          <button
            type="button"
            onClick={handleViewOrderStatus}
            className="w-full py-3.5 px-4 rounded-2xl bg-[#E11D48] hover:bg-[#BE123C] text-white font-bold text-sm shadow-md shadow-pink-500/25 transition-all active:scale-[0.99] flex items-center justify-center cursor-pointer"
          >
            View Order Status
          </button>
        ) : itemCount > 0 ? (
          <button
            type="button"
            onClick={handleGoToCheckout}
            className="w-full flex items-center justify-between px-4 py-3 rounded-2xl bg-[#0084FF] hover:bg-[#0077E6] text-white shadow-md shadow-blue-500/25 transition-all active:scale-[0.99] cursor-pointer"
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
        ) : (
          <button
            type="button"
            onClick={handleViewOrderStatus}
            className="w-full py-3.5 px-4 rounded-2xl bg-[#E11D48] hover:bg-[#BE123C] text-white font-bold text-sm shadow-md shadow-pink-500/25 transition-all active:scale-[0.99] flex items-center justify-center cursor-pointer"
          >
            View Order Status
          </button>
        )}
      </div>
    </div>
  );
}
