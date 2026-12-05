import { MenuItem, RestaurantInfo, DrinkItem, ExtraItem, SoupItem, ProteinItem, ActiveOrder } from "@/user/types";

export const restaurantInfo: RestaurantInfo = {
  name: "The Feast Restaurant",
  subtitle: "Number one restaurant",
  tags: "African • Continental  4.8 (2k+)",
  statusText: "Open 8am - Closes 10pm",
  isOpen: true,
  openingHours: "8:00 AM - 10:00 PM",
  bannerImage: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1000&q=80",
};

export const defaultBankDetails = {
  bankName: "PayAza",
  accountNumber: "9123912391",
  accountName: "The Feast Restaurant",
};

export const categories: string[] = [
  "Popular",
  "Rice & Mains",
  "Swallow",
  "Grills",
  "Sides",
  "Drinks",
  "Pastries",
];

export const drinkSubcategories = [
  "Popular",
  "Water",
  "Soda",
  "Alcohol",
  "Youghurt",
  "Fruit Juice",
] as const;

export const mockSoups: SoupItem[] = [
  {
    id: "soup-1",
    name: "Egusi",
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=300&q=80",
    price: 0,
  },
  {
    id: "soup-2",
    name: "Ogbono",
    image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=300&q=80",
    price: 0,
  },
  {
    id: "soup-3",
    name: "Efo Riro",
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=300&q=80",
    price: 0,
  },
  {
    id: "soup-4",
    name: "Vegetable",
    image: "https://images.unsplash.com/photo-1541832676-9b763b0239ab?auto=format&fit=crop&w=300&q=80",
    price: 0,
  },
  {
    id: "soup-5",
    name: "Oha",
    image: "https://images.unsplash.com/photo-1505253758473-96b30decb899?auto=format&fit=crop&w=300&q=80",
    price: 0,
  },
  {
    id: "soup-6",
    name: "Afang",
    image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=300&q=80",
    price: 0,
  },
  {
    id: "soup-7",
    name: "Ewedu",
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=300&q=80",
    price: 0,
  },
];

export const mockProteins: ProteinItem[] = [
  {
    id: "prot-1",
    name: "Chicken",
    price: 1500,
    image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=300&q=80",
  },
  {
    id: "prot-2",
    name: "Beef",
    price: 1200,
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=300&q=80",
  },
  {
    id: "prot-3",
    name: "Fish",
    price: 1200,
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=300&q=80",
  },
  {
    id: "prot-4",
    name: "Turkey",
    price: 2000,
    image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=300&q=80",
  },
  {
    id: "prot-5",
    name: "Goat meat",
    price: 1800,
    image: "https://images.unsplash.com/photo-1505253758473-96b30decb899?auto=format&fit=crop&w=300&q=80",
  },
  {
    id: "prot-6",
    name: "Egg",
    price: 300,
    image: "https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?auto=format&fit=crop&w=300&q=80",
  },
  {
    id: "prot-7",
    name: "Ponmo",
    price: 400,
    image: "https://images.unsplash.com/photo-1541832676-9b763b0239ab?auto=format&fit=crop&w=300&q=80",
  },
];

export const defaultExtras: ExtraItem[] = [
  { id: "ex-1", name: "Salad", price: 500 },
  { id: "ex-2", name: "Extra chicken", price: 1000 },
  { id: "ex-3", name: "Extra pepper sauce", price: 300 },
  { id: "ex-4", name: "Extra Plantain", price: 450 },
];

export const mockDrinks: DrinkItem[] = [
  {
    id: "dr-1",
    name: "Fanta",
    price: 500,
    image: "https://images.unsplash.com/photo-1624517452488-04869289c4ca?auto=format&fit=crop&w=300&q=80",
    category: "Soda",
  },
  {
    id: "dr-2",
    name: "7up",
    price: 500,
    image: "https://images.unsplash.com/photo-1581636625402-29b2a704ef13?auto=format&fit=crop&w=300&q=80",
    category: "Soda",
  },
  {
    id: "dr-3",
    name: "Coca cola",
    price: 500,
    image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=300&q=80",
    category: "Popular",
  },
  {
    id: "dr-4",
    name: "Pepsi",
    price: 400,
    image: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=300&q=80",
    category: "Popular",
  },
  {
    id: "dr-5",
    name: "Sprite",
    price: 500,
    image: "https://images.unsplash.com/photo-1625772299848-391b6a87d7b3?auto=format&fit=crop&w=300&q=80",
    category: "Soda",
  },
  {
    id: "dr-6",
    name: "5alive",
    price: 1200,
    image: "https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&w=300&q=80",
    category: "Fruit Juice",
  },
  {
    id: "dr-7",
    name: "Maltina",
    price: 800,
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=300&q=80",
    category: "Popular",
  },
  {
    id: "dr-8",
    name: "Bottle water",
    price: 500,
    image: "https://images.unsplash.com/photo-1548839140-29a749e1bc4e?auto=format&fit=crop&w=300&q=80",
    category: "Water",
  },
];

export const mockMenuItems: MenuItem[] = [
  {
    id: "item-1",
    name: "Jollof rice, Dodo Sauce & Fish",
    description: "Two portions of jollof rice, A portion of Dodo sa...",
    price: 6000,
    priceUnit: "per plate",
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=400&q=80",
    category: "Rice & Mains",
    isPopular: true,
    actionLabel: "Add plate",
    contains: ["Two portions of Smoky Jollof", "Dodo Sauce", "Fresh Fried Fish"],
    availableExtras: defaultExtras,
  },
  {
    id: "item-2",
    name: "White Rice and Stew",
    description: "3x Classic Burger, 1 Chivita, 1 Spring roll",
    price: 4500,
    priceUnit: "per plate",
    image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=400&q=80",
    category: "Rice & Mains",
    isPopular: true,
    actionLabel: "Add plate",
    contains: ["Steamed Jasmine Rice", "Slow-cooked Beef Stew", "Boiled Egg"],
    availableExtras: defaultExtras,
  },
  {
    id: "item-3",
    name: "Chinese rice and Chicken",
    description: "3x Classic Burger, 1 Chivita, 1 Spring roll",
    price: 4500,
    priceUnit: "per plate",
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=400&q=80",
    category: "Rice & Mains",
    isPopular: true,
    actionLabel: "Add plate",
    contains: ["Chinese Fried Rice", "Glazed Chicken Thigh", "Spring Onions"],
    availableExtras: defaultExtras,
  },
  {
    id: "item-4",
    name: "Semovita",
    description: "1 wrap of Semovita",
    price: 1000,
    image: "https://images.unsplash.com/photo-1541832676-9b763b0239ab?auto=format&fit=crop&w=400&q=80",
    category: "Swallow",
    isPopular: true,
    isSwallow: true,
    actionLabel: "Select",
    availableSoups: mockSoups,
    availableProteins: mockProteins,
    availableExtras: defaultExtras,
  },
  {
    id: "item-5",
    name: "Amala",
    description: "1 wrap of Piping Hot Amala",
    price: 1000,
    image: "https://images.unsplash.com/photo-1505253758473-96b30decb899?auto=format&fit=crop&w=400&q=80",
    category: "Swallow",
    isPopular: true,
    isSwallow: true,
    actionLabel: "Select",
    availableSoups: mockSoups,
    availableProteins: mockProteins,
    availableExtras: defaultExtras,
  },
  {
    id: "item-6",
    name: "Jollof & Chicken",
    description: "A plate of classic Nigerian party jollof served with crispy fried chicken and sweet dodo.",
    price: 2500,
    image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80",
    category: "Rice & Mains",
    isPopular: true,
    actionLabel: "Add plate",
    contains: ["Smoky Jollof", "A piece of chicken", "Dodo"],
    availableExtras: defaultExtras,
  },
];

// Initial mock current orders matching Screen 10
export const initialCurrentOrders: ActiveOrder[] = [
  {
    orderId: "#FT-2022",
    tableNumber: "Table 14",
    deliveryCode: "96",
    queueCount: 10,
    step: "processing",
    orderType: "dine-in",
    statusText: "Under Processing",
    items: [],
    subtotal: 4450,
    vat: 350,
    total: 4800,
    paymentDetails: {
      amount: 4800,
      bankName: "PayAza",
      accountNumber: "9123912391",
      accountName: "The Feast Restaurant",
    },
  },
  {
    orderId: "#FT-2023",
    tableNumber: "Table 14",
    deliveryCode: "124",
    queueCount: 12,
    step: "processing",
    orderType: "dine-in",
    statusText: "Under Processing",
    items: [],
    subtotal: 4700,
    vat: 350,
    total: 5050,
    paymentDetails: {
      amount: 5050,
      bankName: "PayAza",
      accountNumber: "9123912391",
      accountName: "The Feast Restaurant",
    },
  },
];

export const plateCountOptions: { label: string; value: string }[] = [
  { label: "1 Plate", value: "1" },
  { label: "2 Plates", value: "2" },
  { label: "3 Plates", value: "3" },
  { label: "4 Plates", value: "4" },
  { label: "5 Plates", value: "5" },
];

export const orderTypeDropdownOptions: { label: string; value: string }[] = [
  { label: "Delivery", value: "delivery" },
  { label: "Dine-in", value: "dine-in" },
  { label: "Take-away", value: "take-away" },
  { label: "Pick up", value: "pickup" },
];

export const landmarkOptions: { label: string; value: string }[] = [
  { label: "Mayfair", value: "Mayfair" },
  { label: "Mushin", value: "Mushin" },
  { label: "Egbeda", value: "Egbeda" },
  { label: "Ikeja", value: "Ikeja" },
  { label: "Yaba", value: "Yaba" },
  { label: "Surulere", value: "Surulere" },
  { label: "Victoria Island", value: "Victoria Island" },
  { label: "Lekki", value: "Lekki" },
];
