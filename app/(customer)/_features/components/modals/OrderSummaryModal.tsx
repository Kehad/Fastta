import React, { useState } from "react";
import { useOrder, OrderContextType } from "@customer/context/OrderContext";
import { ReceiptLineItem, CartItem } from "@customer/types";
import { Button, Modal, Text } from "@/components";
import { ChevronDown, ChevronUp } from "lucide-react";

export interface OrderSummaryModalProps {
  isOpen: boolean;
  onClose: () => void;
  onReturnToMenu: () => void;
  onConfirmOrder: () => void;
}

interface PlateSummaryGroup {
  plateNumber: number;
  lines: ReceiptLineItem[];
  subtotal: number;
  packagingFee: number;
  deliveryFee: number;
  vat: number;
}

export function OrderSummaryModal({
  isOpen,
  onClose,
  onReturnToMenu,
  onConfirmOrder,
}: OrderSummaryModalProps): React.ReactElement | null {
  const { cart, plateCount, packagingFee, deliveryFee }: OrderContextType =
    useOrder();

  const [isConfirming, setIsConfirming] = useState<boolean>(false);
  const [expandedPlates, setExpandedPlates] = useState<Set<number>>(
    (): Set<number> => new Set([1]),
  );

  if (!isOpen) return null;

  const togglePlate = (plateNum: number): void => {
    setExpandedPlates((prev: Set<number>): Set<number> => {
      const next: Set<number> = new Set(prev);
      if (next.has(plateNum)) {
        next.delete(plateNum);
      } else {
        next.add(plateNum);
      }
      return next;
    });
  };

  // Build per-plate summary groups
  const totalPlates: number = Math.max(
    plateCount,
    cart.reduce(
      (max: number, c: CartItem): number => Math.max(max, c.plateIndex || 1),
      1,
    ),
  );

  const plateGroups: PlateSummaryGroup[] = Array.from(
    { length: totalPlates },
    (_: unknown, idx: number): PlateSummaryGroup => {
      const plateNum: number = idx + 1;
      const plateItems: CartItem[] = cart.filter(
        (c: CartItem): boolean => (c.plateIndex || 1) === plateNum,
      );

      const lines: ReceiptLineItem[] = [];
      let plateSubtotal: number = 0;

      if (plateItems.length > 0) {
        plateItems.forEach((cartItem: CartItem): void => {
          const basePrice: number = cartItem.menuItem.price * cartItem.quantity;
          lines.push({ label: cartItem.menuItem.name, price: basePrice });
          plateSubtotal += basePrice;

          if (cartItem.wrapsCount && cartItem.wrapsCount > 1) {
            const wrapsExtra: number = (cartItem.wrapsCount - 1) * 500;
            lines.push({
              label: `Extra Wraps (${cartItem.wrapsCount - 1})`,
              price: wrapsExtra,
            });
            plateSubtotal += wrapsExtra;
          }

          if (cartItem.selectedSoup) {
            const soupPrice: number = cartItem.selectedSoup.price || 0;
            lines.push({ label: cartItem.selectedSoup.name, price: soupPrice });
            plateSubtotal += soupPrice;
          }

          if (cartItem.selectedProteins) {
            cartItem.selectedProteins.forEach((p): void => {
              const pPrice: number = p.protein.price * p.quantity;
              lines.push({
                label:
                  p.quantity > 1
                    ? `${p.quantity} ${p.protein.name}`
                    : p.protein.name,
                price: pPrice,
              });
              plateSubtotal += pPrice;
            });
          }

          cartItem.selectedExtras.forEach((extra): void => {
            const ePrice: number = extra.extra.price * extra.quantity;
            lines.push({
              label:
                extra.quantity > 1
                  ? `${extra.extra.name} (${extra.quantity})`
                  : extra.extra.name,
              price: ePrice,
            });
            plateSubtotal += ePrice;
          });

          cartItem.selectedDrinks.forEach((drink): void => {
            const dPrice: number = drink.drink.price * drink.quantity;
            lines.push({
              label:
                drink.quantity > 1
                  ? `${drink.drink.name} (${drink.quantity})`
                  : drink.drink.name,
              price: dPrice,
            });
            plateSubtotal += dPrice;
          });
        });
      }

      const plateVat: number = Math.round(plateSubtotal * 0.075);

      return {
        plateNumber: plateNum,
        lines,
        subtotal: plateSubtotal,
        packagingFee,
        deliveryFee,
        vat: plateVat,
      };
    },
  );

  const combinedTotal: number = plateGroups.reduce(
    (sum: number, grp: PlateSummaryGroup): number =>
      sum + grp.subtotal + grp.packagingFee + grp.deliveryFee + grp.vat,
    0,
  );

  const handleConfirmClick = (): void => {
    setIsConfirming(true);
    setTimeout((): void => {
      setIsConfirming(false);
      onConfirmOrder();
    }, 600);
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} variant="bottom-sheet">
      {/* Scrollable Plate Accordions (Screens 3 & 4) */}
      <div className="max-h-[55vh] overflow-y-auto no-scrollbar space-y-3 pr-0.5">
        {plateGroups.map((group: PlateSummaryGroup): React.ReactElement => {
          const isExpanded: boolean = expandedPlates.has(group.plateNumber);

          return (
            <div
              key={group.plateNumber}
              className="border-b border-brand-border/60 pb-2.5 last:border-b-0"
            >
              {/* Plate Accordion Header */}
              <button
                type="button"
                onClick={(): void => togglePlate(group.plateNumber)}
                className="w-full flex items-center justify-between py-1.5 text-left cursor-pointer"
              >
                <Text variant="h3" weight="bold">
                  Plate {group.plateNumber}
                </Text>
                {isExpanded ? (
                  <ChevronUp className="w-4 h-4 text-ink-muted" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-ink-muted" />
                )}
              </button>

              {/* Expanded Plate Breakdown (Screen 4) */}
              {isExpanded && (
                <div className="mt-2 space-y-3 animate-in fade-in duration-150">
                  <div>
                    <Text
                      variant="caption"
                      tone="muted"
                      weight="semibold"
                      className="block mb-1.5"
                    >
                      Order details
                    </Text>
                    <div className="space-y-1.5">
                      {group.lines.map(
                        (
                          line: ReceiptLineItem,
                          idx: number,
                        ): React.ReactElement => (
                          <div
                            key={idx}
                            className="flex justify-between items-center"
                          >
                            <Text variant="body" tone="secondary">
                              {line.label}
                            </Text>
                            <Text variant="body" weight="semibold">
                              ₦
                              {line.price.toLocaleString("en-NG", {
                                minimumFractionDigits: 2,
                              })}
                            </Text>
                          </div>
                        ),
                      )}
                    </div>
                  </div>

                  {(group.packagingFee > 0 || group.deliveryFee > 0) && (
                    <div>
                      <Text
                        variant="caption"
                        tone="muted"
                        weight="semibold"
                        className="block mb-1.5"
                      >
                        Order
                      </Text>
                      <div className="space-y-1.5">
                        {group.packagingFee > 0 && (
                          <div className="flex justify-between items-center">
                            <Text variant="body" tone="secondary">
                              Packaging Fee
                            </Text>
                            <Text variant="body" weight="semibold">
                              ₦
                              {group.packagingFee.toLocaleString("en-NG", {
                                minimumFractionDigits: 2,
                              })}
                            </Text>
                          </div>
                        )}
                        {group.deliveryFee > 0 && (
                          <div className="flex justify-between items-center">
                            <Text variant="body" tone="secondary">
                              Delivery Fee
                            </Text>
                            <Text variant="body" weight="semibold">
                              ₦
                              {group.deliveryFee.toLocaleString("en-NG", {
                                minimumFractionDigits: 2,
                              })}
                            </Text>
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  <div className="space-y-1 pt-1 border-t border-brand-border/40">
                    <div className="flex justify-between items-center">
                      <Text variant="body" tone="muted">
                        Subtotal
                      </Text>
                      <Text variant="body" weight="semibold">
                        ₦
                        {group.subtotal.toLocaleString("en-NG", {
                          minimumFractionDigits: 2,
                        })}
                      </Text>
                    </div>
                    <div className="flex justify-between items-center">
                      <Text variant="body" tone="muted">
                        VAT
                      </Text>
                      <Text variant="body" weight="semibold">
                        ₦
                        {group.vat.toLocaleString("en-NG", {
                          minimumFractionDigits: 2,
                        })}
                      </Text>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Combined Total */}
      <div className="flex justify-between items-baseline pt-3 mt-2 border-t border-brand-border/80">
        <Text variant="h3" weight="bold">
          Total
        </Text>
        <Text variant="h2" weight="extrabold">
          ₦{combinedTotal.toLocaleString("en-NG", { minimumFractionDigits: 2 })}
        </Text>
      </div>

      {/* Action Buttons */}
      <div className="mt-5 space-y-2.5">
        <Button
          size="lg"
          fullWidth
          isLoading={isConfirming}
          loadingText="Checking confirmation..."
          onClick={handleConfirmClick}
        >
          Process order
        </Button>

        <button
          type="button"
          onClick={onReturnToMenu}
          disabled={isConfirming}
          className="w-full py-2 text-xs font-semibold text-ink-secondary hover:text-ink transition-colors cursor-pointer disabled:opacity-40 font-sans"
        >
          Return to Menu
        </button>
      </div>
    </Modal>
  );
}
