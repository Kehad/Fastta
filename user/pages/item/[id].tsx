import React, { useState } from "react";
import {
  mockMenuItems,
  mockDrinks,
  defaultExtras,
  mockSoups,
  mockProteins,
  drinkSubcategories,
} from "@/user/data/mockData";
import {
  MenuItem,
  ExtraItem,
  DrinkItem,
  SoupItem,
  ProteinItem,
  SelectedExtra,
  SelectedDrink,
  SelectedProtein,
  DrinkSubcategory,
} from "@/user/types";
import { useOrder, OrderContextType } from "@/user/context/OrderContext";
import { useOrderRouter, OrderRouter } from "@/user/hooks/useOrderRouter";
import { Checkbox } from "@/components/ui/Checkbox";
import { QuantityStepper } from "@/components/ui/QuantityStepper";
import { Button } from "@/components/ui/Button";
import { DrinkCard, ViewAllDrinksCard } from "@/user/components/DrinkCard";
import { SoupCard } from "@/user/components/SoupCard";
import { ProteinCard } from "@/user/components/ProteinCard";
import { OrderSummaryModal } from "@/user/components/modals/OrderSummaryModal";
import { PaymentModal } from "@/user/components/modals/PaymentModal";
import { ArrowLeft, ChevronDown, ChevronUp } from "lucide-react";

export default function ItemDetailPage(): React.ReactElement {
  const router: OrderRouter = useOrderRouter();
  const slug: string | string[] | undefined = router.query.slug;
  const id: string | string[] | undefined =
    router.query.id || (Array.isArray(slug) && slug[0] === "item" ? slug[1] : undefined);
  const { addToCart, createActiveOrder }: OrderContextType = useOrder();

  const item: MenuItem =
    mockMenuItems.find((m: MenuItem): boolean => m.id === id) || mockMenuItems[3];

  const isSwallowItem: boolean = Boolean(item?.isSwallow || item?.category === "Swallow");

  // Swallows: Wraps, Soups, Proteins
  const [wrapsCount, setWrapsCount] = useState<number>(2);
  const [soupsExpanded, setSoupsExpanded] = useState<boolean>(true);
  const [proteinsExpanded, setProteinsExpanded] = useState<boolean>(true);
  const [selectedSoup, setSelectedSoup] = useState<SoupItem | null>(mockSoups[0]);
  const [selectedProteins, setSelectedProteins] = useState<Map<string, number>>(
    (): Map<string, number> => new Map([["prot-2", 2]])
  );

  // Drinks & Extras
  const [drinksExpanded, setDrinksExpanded] = useState<boolean>(true);
  const [selectedDrinkCategory, setSelectedDrinkCategory] = useState<DrinkSubcategory>("Popular");
  const [selectedExtras, setSelectedExtras] = useState<Map<string, number>>(new Map<string, number>());
  const [selectedDrinks, setSelectedDrinks] = useState<Map<string, number>>(
    (): Map<string, number> => new Map([["dr-1", 1]])
  );
  const [kitchenNote, setKitchenNote] = useState<string>("");

  // Modals state
  const [isSummaryOpen, setIsSummaryOpen] = useState<boolean>(false);
  const [isPaymentOpen, setIsPaymentOpen] = useState<boolean>(false);

  const extrasList: ExtraItem[] = item?.availableExtras || defaultExtras;
  const soupsList: SoupItem[] = item?.availableSoups || mockSoups;
  const proteinsList: ProteinItem[] = item?.availableProteins || mockProteins;

  const handleToggleExtra = (extra: ExtraItem): void => {
    setSelectedExtras((prev: Map<string, number>): Map<string, number> => {
      const next: Map<string, number> = new Map(prev);
      if (next.has(extra.id)) {
        next.delete(extra.id);
      } else {
        next.set(extra.id, 1);
      }
      return next;
    });
  };

  const handleUpdateExtraQty = (extraId: string, qty: number): void => {
    setSelectedExtras((prev: Map<string, number>): Map<string, number> => {
      const next: Map<string, number> = new Map(prev);
      if (qty <= 0) {
        next.delete(extraId);
      } else {
        next.set(extraId, qty);
      }
      return next;
    });
  };

  const handleAddProtein = (protein: ProteinItem): void => {
    setSelectedProteins((prev: Map<string, number>): Map<string, number> => {
      const next: Map<string, number> = new Map(prev);
      const current: number = next.get(protein.id) || 0;
      next.set(protein.id, current + 1);
      return next;
    });
  };

  const handleAddDrink = (drink: DrinkItem): void => {
    setSelectedDrinks((prev: Map<string, number>): Map<string, number> => {
      const next: Map<string, number> = new Map(prev);
      const current: number = next.get(drink.id) || 0;
      next.set(drink.id, current + 1);
      return next;
    });
  };

  const filteredDrinks: DrinkItem[] = mockDrinks.filter((d: DrinkItem): boolean => {
    if (selectedDrinkCategory === "Popular") return true;
    return d.category === selectedDrinkCategory;
  });

  const handleContinue = (): void => {
    if (!item) return;

    const formattedExtras: SelectedExtra[] = [];
    selectedExtras.forEach((qty: number, extraId: string): void => {
      const extra: ExtraItem | undefined = extrasList.find((e: ExtraItem): boolean => e.id === extraId);
      if (extra && qty > 0) {
        formattedExtras.push({ extra, quantity: qty });
      }
    });

    const formattedDrinks: SelectedDrink[] = [];
    selectedDrinks.forEach((qty: number, drinkId: string): void => {
      const drink: DrinkItem | undefined = mockDrinks.find((d: DrinkItem): boolean => d.id === drinkId);
      if (drink && qty > 0) {
        formattedDrinks.push({ drink, quantity: qty });
      }
    });

    const formattedProteins: SelectedProtein[] = [];
    selectedProteins.forEach((qty: number, proteinId: string): void => {
      const protein: ProteinItem | undefined = proteinsList.find((p: ProteinItem): boolean => p.id === proteinId);
      if (protein && qty > 0) {
        formattedProteins.push({ protein, quantity: qty });
      }
    });

    addToCart({
      menuItem: item,
      quantity: 1,
      wrapsCount: isSwallowItem ? wrapsCount : undefined,
      selectedSoup: isSwallowItem ? selectedSoup || undefined : undefined,
      selectedProteins: isSwallowItem ? formattedProteins : undefined,
      selectedExtras: formattedExtras,
      selectedDrinks: formattedDrinks,
      kitchenNote: kitchenNote.trim(),
    });

    setIsSummaryOpen(true);
  };

  const handleConfirmOrder = (): void => {
    setIsSummaryOpen(false);
    setIsPaymentOpen(true);
  };

  const handlePaymentConfirmed = (): void => {
    setIsPaymentOpen(false);
    createActiveOrder();
    void router.goToOrderStatus();
  };

  if (!item) {
    return (
      <div className="p-8 text-center text-sm text-gray-500">
        Item not found.{" "}
        <button
          type="button"
          onClick={(): void => {
            void router.goToMenu();
          }}
          className="text-blue-600 font-semibold underline"
        >
          Return to menu
        </button>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col bg-white relative">
      {/* Top Floating Back Button */}
      <button
        type="button"
        onClick={(): void => router.goBack()}
        className="absolute top-4 left-4 z-20 w-8 h-8 rounded-full bg-black/50 text-white flex items-center justify-center hover:bg-black/70 backdrop-blur-md transition-all shadow-sm cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
      </button>

      {/* Scrollable Customization Content */}
      <div className="flex-1 overflow-y-auto no-scrollbar pb-24">
        {/* Dish Hero Image */}
        <div className="relative w-full h-56 bg-gray-100">
          <img
            src={item.image}
            alt={item.name}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="p-4 space-y-4">
          {/* Header Title & Price */}
          <div className="flex items-center justify-between">
            <h1 className="text-xl font-bold text-gray-900 tracking-tight">
              {item.name}
            </h1>
            <span className="text-lg font-bold text-gray-900">
              ₦{item.price.toLocaleString()}
            </span>
          </div>

          {/* Swallow: Number of Wraps Stepper */}
          {isSwallowItem && (
            <div className="border-t border-gray-100 pt-3">
              <span className="text-xs font-semibold text-gray-500 block mb-2">
                Add-ons
              </span>
              <div className="flex items-center justify-between py-1">
                <span className="text-xs font-medium text-gray-800">
                  Number of Wraps
                </span>
                <div className="flex items-center gap-3">
                  <QuantityStepper
                    value={wrapsCount}
                    min={1}
                    max={10}
                    onChange={(val: number): void => setWrapsCount(val)}
                  />
                  <span className="text-xs font-semibold text-gray-900 min-w-[50px] text-right">
                    +₦{((wrapsCount - 1) * 500).toLocaleString()}
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* Swallow: Soups Selection Grid */}
          {isSwallowItem && (
            <div className="border-t border-gray-100 pt-3">
              <button
                type="button"
                onClick={(): void => setSoupsExpanded(!soupsExpanded)}
                className="w-full flex items-center justify-between text-sm font-semibold text-gray-900 hover:text-blue-600 transition-colors cursor-pointer"
              >
                <span>Soups</span>
                {soupsExpanded ? (
                  <ChevronUp className="w-4 h-4 text-gray-500" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-gray-500" />
                )}
              </button>

              {soupsExpanded && (
                <div className="mt-3 grid grid-cols-4 gap-2 animate-in fade-in duration-150">
                  {soupsList.slice(0, 7).map((soup: SoupItem): React.ReactElement => (
                    <SoupCard
                      key={soup.id}
                      soup={soup}
                      isSelected={selectedSoup?.id === soup.id}
                      onSelect={(s: SoupItem): void => setSelectedSoup(s)}
                    />
                  ))}
                  <ViewAllDrinksCard onClick={(): void => {}} />
                </div>
              )}
            </div>
          )}

          {/* Swallow: Proteins Selection Grid */}
          {isSwallowItem && (
            <div className="border-t border-gray-100 pt-3">
              <button
                type="button"
                onClick={(): void => setProteinsExpanded(!proteinsExpanded)}
                className="w-full flex items-center justify-between text-sm font-semibold text-gray-900 hover:text-blue-600 transition-colors cursor-pointer"
              >
                <span>Proteins</span>
                {proteinsExpanded ? (
                  <ChevronUp className="w-4 h-4 text-gray-500" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-gray-500" />
                )}
              </button>

              {proteinsExpanded && (
                <div className="mt-3 grid grid-cols-4 gap-2 animate-in fade-in duration-150">
                  {proteinsList.slice(0, 7).map((protein: ProteinItem): React.ReactElement => (
                    <ProteinCard
                      key={protein.id}
                      protein={protein}
                      quantity={selectedProteins.get(protein.id) || 0}
                      onAdd={handleAddProtein}
                    />
                  ))}
                  <ViewAllDrinksCard onClick={(): void => {}} />
                </div>
              )}
            </div>
          )}

          {/* Drinks Accordion Section */}
          <div className="border-t border-gray-100 pt-3">
            <button
              type="button"
              onClick={(): void => setDrinksExpanded(!drinksExpanded)}
              className="w-full flex items-center justify-between text-sm font-semibold text-gray-900 hover:text-blue-600 transition-colors cursor-pointer"
            >
              <span>Drinks</span>
              {drinksExpanded ? (
                <ChevronUp className="w-4 h-4 text-gray-500" />
              ) : (
                <ChevronDown className="w-4 h-4 text-gray-500" />
              )}
            </button>

            {drinksExpanded && (
              <div className="mt-3 space-y-3 animate-in fade-in duration-150">
                <div className="flex gap-1.5 overflow-x-auto no-scrollbar py-0.5">
                  {drinkSubcategories.map((subcat: DrinkSubcategory): React.ReactElement => (
                    <button
                      key={subcat}
                      type="button"
                      onClick={(): void => setSelectedDrinkCategory(subcat)}
                      className={`whitespace-nowrap px-3 py-1 rounded-lg text-xs font-medium transition-all ${
                        selectedDrinkCategory === subcat
                          ? "bg-[#18181B] text-white"
                          : "bg-[#F3F4F6] text-gray-600 hover:bg-gray-200"
                      }`}
                    >
                      {subcat}
                    </button>
                  ))}
                </div>

                <div className="grid grid-cols-4 gap-2">
                  {filteredDrinks.slice(0, 7).map((drink: DrinkItem): React.ReactElement => (
                    <DrinkCard
                      key={drink.id}
                      drink={drink}
                      quantity={selectedDrinks.get(drink.id) || 0}
                      onAdd={handleAddDrink}
                    />
                  ))}
                  <ViewAllDrinksCard onClick={(): void => {}} />
                </div>
              </div>
            )}
          </div>

          {/* Add Extras Checklist */}
          {!isSwallowItem && (
            <div className="border-t border-gray-100 pt-3 space-y-2.5">
              <span className="text-sm font-semibold text-gray-900 block mb-2">
                Add extras
              </span>

              {extrasList.map((extra: ExtraItem): React.ReactElement => {
                const isChecked: boolean = selectedExtras.has(extra.id);
                const quantity: number = selectedExtras.get(extra.id) || 1;
                const extraTotal: number = extra.price * quantity;

                return (
                  <div
                    key={extra.id}
                    className="flex items-center justify-between py-1.5 group cursor-pointer"
                    onClick={(): void => handleToggleExtra(extra)}
                  >
                    <div className="flex items-center gap-2.5">
                      <Checkbox
                        checked={isChecked}
                        onChange={(): void => handleToggleExtra(extra)}
                      />
                      <span className="text-xs font-medium text-gray-800">
                        {extra.name}
                      </span>
                    </div>

                    <div
                      className="flex items-center gap-3"
                      onClick={(e: React.MouseEvent<HTMLDivElement>): void => e.stopPropagation()}
                    >
                      {isChecked && (
                        <QuantityStepper
                          value={quantity}
                          onChange={(val: number): void => handleUpdateExtraQty(extra.id, val)}
                        />
                      )}
                      <span className="text-xs font-semibold text-gray-900 min-w-[50px] text-right">
                        +₦{extraTotal.toLocaleString()}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Note for the Kitchen */}
          <div className="border-t border-gray-100 pt-3">
            <input
              type="text"
              value={kitchenNote}
              onChange={(e: React.ChangeEvent<HTMLInputElement>): void => setKitchenNote(e.target.value)}
              placeholder="Note for the kitchen (e.g no onions)"
              className="w-full text-xs p-3 rounded-xl border border-gray-200 focus:border-blue-400 focus:outline-none placeholder:text-gray-400 bg-gray-50/50"
            />
          </div>
        </div>
      </div>

      {/* Sticky Bottom Button */}
      <div className="sticky bottom-0 inset-x-0 p-4 bg-white/95 backdrop-blur-md border-t border-gray-100 z-20 shadow-md">
        <Button
          size="lg"
          fullWidth
          onClick={handleContinue}
          className="rounded-xl shadow-md text-sm font-bold bg-[#0084FF] hover:bg-[#0077E6]"
        >
          {isSwallowItem && !soupsExpanded && !proteinsExpanded && !drinksExpanded
            ? "Add plate to order"
            : "Continue"}
        </Button>
      </div>

      {/* Order Summary Modal */}
      <OrderSummaryModal
        isOpen={isSummaryOpen}
        onClose={(): void => setIsSummaryOpen(false)}
        onConfirmOrder={handleConfirmOrder}
      />

      {/* Bank Payment Modal */}
      <PaymentModal
        isOpen={isPaymentOpen}
        onClose={(): void => setIsPaymentOpen(false)}
        onPaymentConfirmed={handlePaymentConfirmed}
      />
    </div>
  );
}
