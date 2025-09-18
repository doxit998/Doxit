export type Deal = {
  id: string;
  category: string;
  title: string;
  description: string;
  price: number;
  originalPrice?: number;
  imageUrl: string;
  imageHint: string;
};

export const deals: Deal[] = [
  // Prepaid Cards
  {
    id: "prepaid-1",
    category: "prepaid",
    title: "Cheapest Card",
    description: "₹32,000 Balance",
    price: 1500,
    originalPrice: 32000,
    imageUrl: "https://picsum.photos/seed/prepaid1/400/300",
    imageHint: "gift card",
  },

  // Smartphones
  {
    id: "phone-1",
    category: "smartphones",
    title: "iPhone 14 Pro",
    description: "256GB, Space Black, Like New",
    price: 4800,
    originalPrice: 90000,
    imageUrl: "https://picsum.photos/seed/iphone1/400/300",
    imageHint: "iphone smartphone",
  },
  {
    id: "phone-5",
    category: "smartphones",
    title: "iPhone 13",
    description: "128GB, Blue, Good Condition",
    price: 4500,
    originalPrice: 70000,
    imageUrl: "https://picsum.photos/seed/iphone2/400/300",
    imageHint: "iphone smartphone",
  },
  {
    id: "phone-6",
    category: "smartphones",
    title: "iPhone 12",
    description: "64GB, White, Used",
    price: 4200,
    originalPrice: 60000,
    imageUrl: "https://picsum.photos/seed/iphone3/400/300",
    imageHint: "iphone smartphone",
  },
  {
    id: "phone-2",
    category: "smartphones",
    title: "Samsung Galaxy S23 Ultra",
    description: "512GB, Phantom Black, Box Opened",
    price: 3800,
    originalPrice: 105000,
    imageUrl: "https://picsum.photos/seed/android1/400/300",
    imageHint: "android smartphone",
  },
  {
    id: "phone-3",
    category: "smartphones",
    title: "Google Pixel 7 Pro",
    description: "128GB, Obsidian, Good Condition",
    price: 3500,
    originalPrice: 60000,
    imageUrl: "https://picsum.photos/seed/android2/400/300",
    imageHint: "google pixel",
  },
  {
    id: "phone-4",
    category: "smartphones",
    title: "OnePlus 11",
    description: "256GB, Titan Black, Mint Condition",
    price: 3200,
    originalPrice: 55000,
    imageUrl: "https://picsum.photos/seed/android3/400/300",
    imageHint: "oneplus phone",
  },

  // PUBG UC
  {
    id: "uc-1",
    category: "uc",
    title: "73,000 UC Pack",
    description: "PUBG Mobile Unknown Cash",
    price: 2200,
    imageUrl: "https://picsum.photos/seed/pubg1/400/300",
    imageHint: "gaming currency",
  },
  {
    id: "uc-2",
    category: "uc",
    title: "100,000 UC Pack",
    description: "PUBG Mobile Unknown Cash",
    price: 2600,
    imageUrl: "https://picsum.photos/seed/pubg2/400/300",
    imageHint: "gaming currency",
  },
  {
    id: "uc-3",
    category: "uc",
    title: "150,000 UC Pack",
    description: "PUBG Mobile Unknown Cash",
    price: 3500,
    imageUrl: "https://picsum.photos/seed/pubg3/400/300",
    imageHint: "gaming currency",
  },

  // Amazon Orders
  {
    id: "amazon-1",
    category: "amazon",
    title: "Amazon Order",
    description: "Order Value: ₹30,000",
    price: 1000,
    originalPrice: 30000,
    imageUrl: "https://picsum.photos/seed/amazon1/400/300",
    imageHint: "shopping box",
  },
  {
    id: "amazon-2",
    category: "amazon",
    title: "Amazon Order",
    description: "Order Value: ₹1,00,000",
    price: 5000,
    originalPrice: 100000,
    imageUrl: "https://picsum.photos/seed/amazon2/400/300",
    imageHint: "delivery package",
  },
  {
    id: "amazon-3",
    category: "amazon",
    title: "Amazon Order",
    description: "Order Value: ₹5,00,000",
    price: 10000,
    originalPrice: 500000,
    imageUrl: "https://picsum.photos/seed/amazon3/400/300",
    imageHint: "shopping box",
  },
  {
    id: "amazon-4",
    category: "amazon",
    title: "Amazon Order",
    description: "Order Value: ₹10,00,000",
    price: 20000,
    originalPrice: 1000000,
    imageUrl: "https://picsum.photos/seed/amazon4/400/300",
    imageHint: "delivery package",
  },

  // In-Game Currency
  {
    id: "game-1",
    category: "game-currency",
    title: "Valorant Points",
    description: "1150 VP",
    price: 790,
    originalPrice: 890,
    imageUrl: "https://picsum.photos/seed/valorant1/400/300",
    imageHint: "game currency",
  },
  {
    id: "game-2",
    category: "game-currency",
    title: "Roblox Robux",
    description: "800 Robux",
    price: 800,
    originalPrice: 950,
    imageUrl: "https://picsum.photos/seed/robux1/400/300",
    imageHint: "game currency",
  },
  {
    id: "game-3",
    category: "game-currency",
    title: "Free Fire Diamonds",
    description: "520 Diamonds",
    price: 380,
    originalPrice: 400,
    imageUrl: "https://picsum.photos/seed/freefire/400/300",
    imageHint: "mobile game",
  },
  {
    id: "game-4",
    category: "game-currency",
    title: "BGMI UC",
    description: "660 UC",
    price: 720,
    originalPrice: 750,
    imageUrl: "https://picsum.photos/seed/bgmi/400/300",
    imageHint: "mobile game",
  },
];
