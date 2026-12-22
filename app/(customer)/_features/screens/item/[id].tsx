"use client";

import React, { useState } from "react";
import { useParams } from "next/navigation";
import {
  mockDrinks,
  mockSoups,
  mockProteins,
  drinkSubcategories,
  orderTypeDropdownOptions,
  landmarkOptions,
} from "@customer/data/mockData";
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
  OrderType,
} from "@customer/types";
import { useOrder, OrderContextType } from "@customer/context/OrderContext";
import { useOrderRouter, OrderRouter } from "@customer/hooks/useOrderRouter";
import {
  Button,
  Checkbox,
  QuantityStepper,
  Select,
  Input,
  Text,
} from "@/components";
import {
  DrinkCard,
  ViewAllDrinksCard,
  SoupCard,
  ProteinCard,
  PlateTabs,
  OrderSummaryModal,
  PaymentModal,
} from "@customer/components";
import { ArrowLeft, ChevronDown, ChevronUp } from "lucide-react";

import { useSelector } from "react-redux";
import { RootState } from "@/store";
import { isAvailable } from "@/store/managerSlice";
export default function ItemDetailPage(): React.ReactElement {
  const catalog = useSelector((state:RootState)=>state.manager.catalog);
  const router: OrderRouter = useOrderRouter();
  const params = useParams<{ id: string }>();
  const id: string | undefined = params?.id;

  const {
    orderType,
    setOrderType,
    plateCount,
    activePlate,
    setActivePlate,
    addPlate,
    deliveryDetails,
    setDeliveryDetails,
    addToCart,
    createActiveOrder,
    clearOrderForMenu,
  }: OrderContextType = useOrder();

  const item: MenuItem | undefined = catalog.items.find(
    menuItem => menuItem.id === id && isAvailable(menuItem,catalog),
  );

  const isSwallowItem: boolean = Boolean(
    item?.isSwallow || item?.category === "Swallow",
  );

  // Swallows: Wraps, Soups, Proteins
  const [wrapsCount, setWrapsCount] = useState<number>(2);
  const [soupsExpanded, setSoupsExpanded] = useState<boolean>(true);
  const [proteinsExpanded, setProteinsExpanded] = useState<boolean>(true);
  const [selectedSoup, setSelectedSoup] = useState<SoupItem | null>(null);
  const [selectedProteins, setSelectedProteins] = useState<Map<string, number>>(
    (): Map<string, number> => new Map(),
  );

  // Drinks & Extras
  const [drinksExpanded, setDrinksExpanded] = useState<boolean>(true);
  const [selectedDrinkCategory, setSelectedDrinkCategory] =
    useState<DrinkSubcategory>("Popular");
  const [selectedExtras, setSelectedExtras] = useState<Map<string, number>>(
    new Map<string, number>(),
  );
  const [selectedDrinks, setSelectedDrinks] = useState<Map<string, number>>(
    (): Map<string, number> => new Map(),
  );
  const [kitchenNote, setKitchenNote] = useState<string>("");

  // Modals state
  const [isSummaryOpen, setIsSummaryOpen] = useState<boolean>(false);
  const [isPaymentOpen, setIsPaymentOpen] = useState<boolean>(false);

  const extrasList: ExtraItem[] = item?.availableExtras ?? [];
  const soupsList: SoupItem[] = item?.availableSoups ?? [];
  const proteinsList: ProteinItem[] = item?.availableProteins ?? [];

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
  const handleRemoveDrink = (drink: DrinkItem): void => {
    setSelectedDrinks((prev: Map<string, number>): Map<string, number> => {
      const next: Map<string, number> = new Map(prev);
      const current: number = next.get(drink.id) || 0;
      next.set(drink.id, current - 1);
      return next;
    });
  };

  const filteredDrinks: DrinkItem[] = mockDrinks.filter(
    (d: DrinkItem): boolean => {
      if (selectedDrinkCategory === "Popular") return true;
      return d.category === selectedDrinkCategory;
    },
  );

  const handleContinue = (): void => {
    if (!item) return;

    const formattedExtras: SelectedExtra[] = [];
    selectedExtras.forEach((qty: number, extraId: string): void => {
      const extra: ExtraItem | undefined = extrasList.find(
        (e: ExtraItem): boolean => e.id === extraId,
      );
      if (extra && qty > 0) {
        formattedExtras.push({ extra, quantity: qty });
      }
    });

    const formattedDrinks: SelectedDrink[] = [];
    selectedDrinks.forEach((qty: number, drinkId: string): void => {
      const drink: DrinkItem | undefined = mockDrinks.find(
        (d: DrinkItem): boolean => d.id === drinkId,
      );
      if (drink && qty > 0) {
        formattedDrinks.push({ drink, quantity: qty });
      }
    });

    const formattedProteins: SelectedProtein[] = [];
    selectedProteins.forEach((qty: number, proteinId: string): void => {
      const protein: ProteinItem | undefined = proteinsList.find(
        (p: ProteinItem): boolean => p.id === proteinId,
      );
      if (protein && qty > 0) {
        formattedProteins.push({ protein, quantity: qty });
      }
    });

    addToCart({
      menuItem: item,
      quantity: 1,
      plateIndex: activePlate,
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
    createActiveOrder();
    setIsPaymentOpen(true);
  };

  const handlePaymentConfirmed = (): void => {
    setIsPaymentOpen(false);
    void router.goToOrderStatus();
  };

  const handleReturnToMenu = (): void => {
    clearOrderForMenu();
    void router.goToMenu();
  };

  if (!item) {
    return (
      <div className="p-8 text-center text-sm text-ink-muted">
        Item not found.{" "}
        <button
          type="button"
          onClick={(): void => {
            void router.goToMenu();
          }}
          className="text-primary font-semibold underline cursor-pointer"
        >
          Return to menu
        </button>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col bg-surface relative">
      {/* Top Plate Tabs Header (Screens 3 & 4) */}
      <div className="px-4 pt-3 bg-surface sticky top-0 z-20">
        <div className="flex items-center gap-2 mb-2">
          <button
            type="button"
            onClick={(): void => router.goBack()}
            className="p-1.5 -ml-1.5 rounded-lg text-ink-secondary hover:text-ink hover:bg-surface-muted transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div className="flex-1">
            <PlateTabs
              plateCount={plateCount}
              activePlate={activePlate}
              onSelectPlate={(p: number): void => setActivePlate(p)}
              onAddPlate={addPlate}
              className="border-b-0 pb-2"
            />
          </div>
        </div>
      </div>

      {/* Scrollable Customization Content */}
      <div className="flex-1 overflow-y-auto no-scrollbar pb-24">
        {/* Dish Hero Image */}
        <div className="relative w-full h-52 bg-surface-muted">
          <img
            src={item.image}
            alt={item.name}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="p-4 space-y-4">
          {/* Header Title & Price */}
          <div className="flex items-center justify-between">
            <Text as="h1" variant="h1">
              {item.name}
            </Text>
            <Text variant="h2" weight="bold">
              ₦{item.price.toLocaleString()}
            </Text>
          </div>

          {/* Contains Box (Screens 3 & 4) */}
          {item.contains && item.contains.length > 0 && (
            <div className="border-t border-brand-border/60 pt-3">
              <Text
                variant="caption"
                tone="muted"
                weight="semibold"
                className="block mb-1.5"
              >
                Contains
              </Text>
              <div className="rounded-xl border border-brand-border/70 bg-surface-muted/40 p-3 space-y-1">
                {item.contains.map(
                  (ingredient: string, idx: number): React.ReactElement => (
                    <Text
                      key={idx}
                      as="p"
                      variant="body"
                      weight="medium"
                      className="block"
                    >
                      {ingredient}
                    </Text>
                  ),
                )}
              </div>
            </div>
          )}

          {/* Swallow: Number of Wraps Stepper */}
          {isSwallowItem && (
            <div className="border-t border-brand-border/60 pt-3">
              <Text
                variant="caption"
                tone="muted"
                weight="semibold"
                className="block mb-2"
              >
                Add-ons
              </Text>
              <div className="flex items-center justify-between py-1">
                <Text variant="body" weight="medium">
                  Number of Wraps
                </Text>
                <div className="flex items-center gap-3">
                  <QuantityStepper
                    value={wrapsCount}
                    min={1}
                    max={10}
                    onChange={(val: number): void => setWrapsCount(val)}
                  />
                  <Text variant="label" className="min-w-[50px] text-right">
                    +₦{((wrapsCount - 1) * 500).toLocaleString()}
                  </Text>
                </div>
              </div>
            </div>
          )}

          {/* Swallow: Soups Selection Grid */}
          {isSwallowItem && (
            <div className="border-t border-brand-border/60 pt-3">
              <button
                type="button"
                onClick={(): void => setSoupsExpanded(!soupsExpanded)}
                className="w-full flex items-center justify-between text-sm font-semibold text-ink hover:text-primary transition-colors cursor-pointer"
              >
                <span>Soups</span>
                {soupsExpanded ? (
                  <ChevronUp className="w-4 h-4 text-ink-muted" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-ink-muted" />
                )}
              </button>

              {soupsExpanded && (
                <div className="mt-3 grid grid-cols-4 gap-2 animate-in fade-in duration-150">
                  {soupsList.slice(0, 7).map(
                    (soup: SoupItem): React.ReactElement => (
                      <SoupCard
                        key={soup.id}
                        soup={soup}
                        isSelected={selectedSoup?.id === soup.id}
                        onSelect={(s: SoupItem): void => setSelectedSoup(s)}
                      />
                    ),
                  )}
                  <ViewAllDrinksCard onClick={(): void => {}} />
                </div>
              )}
            </div>
          )}

          {/* Swallow: Proteins Selection Grid */}
          {isSwallowItem && (
            <div className="border-t border-brand-border/60 pt-3">
              <button
                type="button"
                onClick={(): void => setProteinsExpanded(!proteinsExpanded)}
                className="w-full flex items-center justify-between text-sm font-semibold text-ink hover:text-primary transition-colors cursor-pointer"
              >
                <span>Proteins</span>
                {proteinsExpanded ? (
                  <ChevronUp className="w-4 h-4 text-ink-muted" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-ink-muted" />
                )}
              </button>

              {proteinsExpanded && (
                <div className="mt-3 grid grid-cols-4 gap-2 animate-in fade-in duration-150">
                  {proteinsList.slice(0, 7).map(
                    (protein: ProteinItem): React.ReactElement => (
                      <ProteinCard
                        key={protein.id}
                        protein={protein}
                        quantity={selectedProteins.get(protein.id) || 0}
                        onAdd={handleAddProtein}
                      />
                    ),
                  )}
                  <ViewAllDrinksCard onClick={(): void => {}} />
                </div>
              )}
            </div>
          )}

          {/* Drinks Accordion Section */}
          <div className="border-t border-brand-border/60 pt-3">
            <button
              type="button"
              onClick={(): void => setDrinksExpanded(!drinksExpanded)}
              className="w-full flex items-center justify-between text-sm font-semibold text-ink hover:text-primary transition-colors cursor-pointer"
            >
              <span>Drinks</span>
              {drinksExpanded ? (
                <ChevronUp className="w-4 h-4 text-ink-muted" />
              ) : (
                <ChevronDown className="w-4 h-4 text-ink-muted" />
              )}
            </button>

            {drinksExpanded && (
              <div className="mt-3 space-y-3 animate-in fade-in duration-150">
                <div className="flex gap-1.5 overflow-x-auto no-scrollbar py-0.5">
                  {drinkSubcategories.map(
                    (subcat: DrinkSubcategory): React.ReactElement => (
                      <button
                        key={subcat}
                        type="button"
                        onClick={(): void => setSelectedDrinkCategory(subcat)}
                        className={`whitespace-nowrap px-3 py-1 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                          selectedDrinkCategory === subcat
                            ? "bg-dark text-white"
                            : "bg-surface-muted text-ink-secondary hover:bg-gray-200"
                        }`}
                      >
                        {subcat}
                      </button>
                    ),
                  )}
                </div>

                <div className="grid grid-cols-4 gap-2">
                  {filteredDrinks.slice(0, 7).map(
                    (drink: DrinkItem): React.ReactElement => (
                      <DrinkCard
                        key={drink.id}
                        drink={drink}
                        quantity={selectedDrinks.get(drink.id) || 0}
                        onAdd={handleAddDrink}
                        onRemove={handleRemoveDrink}
                      />
                    ),
                  )}
                  <ViewAllDrinksCard onClick={(): void => {}} />
                </div>
              </div>
            )}
          </div>

          {/* Add Extras Checklist */}
          {!isSwallowItem && (
            <div className="border-t border-brand-border/60 pt-3 space-y-2.5">
              <Text as="span" variant="h3" className="block mb-2">
                Add extras
              </Text>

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
                      <Text variant="body" weight="medium">
                        {extra.name}
                      </Text>
                    </div>

                    <div
                      className="flex items-center gap-3"
                      onClick={(e: React.MouseEvent<HTMLDivElement>): void =>
                        e.stopPropagation()
                      }
                    >
                      {isChecked && (
                        <QuantityStepper
                          value={quantity}
                          onChange={(val: number): void =>
                            handleUpdateExtraQty(extra.id, val)
                          }
                        />
                      )}
                      <Text variant="label" className="min-w-[50px] text-right">
                        +₦{extraTotal.toLocaleString()}
                      </Text>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Note for the Kitchen */}
          <div className="border-t border-brand-border/60 pt-3">
            <Input
              type="text"
              value={kitchenNote}
              onChange={(e: React.ChangeEvent<HTMLInputElement>): void =>
                setKitchenNote(e.target.value)
              }
              placeholder="Note for the kitchen (e.g no onions)"
            />
          </div>

          {/* Order Type, Landmark & Address (Screens 3 & 4) */}
          <div className="border-t border-brand-border/60 pt-3 space-y-3">
            <Select
              label="Order type"
              value={orderType}
              options={orderTypeDropdownOptions}
              onChange={(val: string): void => setOrderType(val as OrderType)}
            />

            {orderType === "delivery" && (
              <>
                <Input
                  label="Phone number"
                  type="number"
                  value={deliveryDetails.number}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>): void =>
                    setDeliveryDetails({
                      ...deliveryDetails,
                      number: e.target.value,
                    })
                  }
                  placeholder="07089655363"
                />

                <Select
                  label="Landmark / Location"
                  value={deliveryDetails.landmark}
                  options={landmarkOptions}
                  onChange={(val: string): void =>
                    setDeliveryDetails({ ...deliveryDetails, landmark: val })
                  }
                />

                <Input
                  label="Address"
                  type="text"
                  value={deliveryDetails.address}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>): void =>
                    setDeliveryDetails({
                      ...deliveryDetails,
                      address: e.target.value,
                    })
                  }
                  placeholder="No 12, Alimosho street, Egbeda"
                />
                <Input
                  label="Note for the rider"
                  type="text"
                  value={deliveryDetails.note}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>): void =>
                    setDeliveryDetails({
                      ...deliveryDetails,
                      note: e.target.value,
                    })
                  }
                  placeholder="No 12, Alimosho street, Egbeda"
                />
              </>
            )}
          </div>
        </div>
      </div>

      {/* Sticky Bottom Button */}
      <div className="sticky bottom-0 inset-x-0 p-4 bg-surface/95 backdrop-blur-md border-t border-brand-border/60 z-20 shadow-md">
        <Button size="lg" fullWidth onClick={handleContinue}>
          {isSwallowItem &&
          !soupsExpanded &&
          !proteinsExpanded &&
          !drinksExpanded
            ? "Add plate to order"
            : "Continue"}
        </Button>
      </div>

      {/* Screens 5 & 6: Order Summary Modal */}
      <OrderSummaryModal
        isOpen={isSummaryOpen}
        onClose={(): void => setIsSummaryOpen(false)}
        onReturnToMenu={handleReturnToMenu}
        onConfirmOrder={handleConfirmOrder}
      />

      {/* Screen 7: Bank Payment Modal */}
      <PaymentModal
        isOpen={isPaymentOpen}
        onClose={(): void => setIsPaymentOpen(false)}
        onPaymentConfirmed={handlePaymentConfirmed}
      />
    </div>
  );
}
