export type OrderType = "dine-in" | "take-away" | "pickup" | "delivery";

export interface ExtraItem {
  id: string;
  name: string;
  price: number;
}

export interface SelectedExtra {
  extra: ExtraItem;
  quantity: number;
}

export interface SoupItem {
  id: string;
  name: string;
  image: string;
  price?: number;
}

export interface ProteinItem {
  id: string;
  name: string;
  price: number;
  image: string;
}

export interface SelectedProtein {
  protein: ProteinItem;
  quantity: number;
}

export type DrinkSubcategory =
  | "Popular"
  | "Water"
  | "Soda"
  | "Alcohol"
  | "Youghurt"
  | "Fruit Juice";

export interface DrinkItem {
  id: string;
  name: string;
  price: number;
  image: string;
  category: DrinkSubcategory;
}

export interface SelectedDrink {
  drink: DrinkItem;
  quantity: number;
}

export interface MenuItem {
  id: string;
  name: string;
  description?: string;
  price: number;
  priceUnit?: string;
  image: string;
  category: string;
  isPopular?: boolean;
  contains?: string[];
  actionLabel?: "Add plate" | "Select" | "Add";
  availableExtras?: ExtraItem[];
  availableSoups?: SoupItem[];
  availableProteins?: ProteinItem[];
  isSwallow?: boolean;
}

export interface DeliveryDetails {
  landmark: string;
  address: string;
  number: string;
  note: string;
}

export interface CartItem {
  menuItem: MenuItem;
  quantity: number;
  plateIndex?: number;
  wrapsCount?: number;
  selectedSoup?: SoupItem;
  selectedProteins?: SelectedProtein[];
  selectedExtras: SelectedExtra[];
  selectedDrinks: SelectedDrink[];
  kitchenNote?: string;
}

export interface RestaurantInfo {
  name: string;
  subtitle: string;
  tags?: string;
  statusText: string;
  isOpen: boolean;
  openingHours: string;
  bannerImage: string;
}

export type OrderProgressStep = "confirmed" | "processing" | "ready" | "completed";

export interface BankPaymentDetails {
  amount: number;
  bankName: string;
  accountNumber: string;
  accountName: string;
}

export interface ActiveOrder {
  orderId: string;
  tableNumber: string;
  deliveryCode: string;
  queueCount: number;
  step: OrderProgressStep;
  orderType: OrderType;
  items: CartItem[];
  subtotal: number;
  packagingFee?: number;
  deliveryFee?: number;
  vat: number;
  total: number;
  statusText?: string;
  deliveryDetails?: DeliveryDetails;
  paymentDetails: BankPaymentDetails;
}

export interface ReceiptLineItem {
  label: string;
  price: number;
}
