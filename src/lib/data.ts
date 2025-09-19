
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
  // credit-cards Cards
  {
    id: "credit-card-1",
    category: "credit-cards",
    title: "Cheapest Card",
    description: "₹32,000 Balance",
    price: 1500,
    originalPrice: 32000,
    imageUrl: "/Cheapest Card.jpg",
    imageHint: "gift card",
  },
  {
    id: "credit-card-2",
    category: "credit-cards",
    title: "Best Value",
    description: "Get ₹40,000 Balance",
    price: 2000,
    originalPrice: 40000,
    imageUrl: "/Cheapest Card.jpg",
    imageHint: "gift card",
  },

  // Smartphones
  {
    id: "phone-7",
    category: "smartphones",
    title: "iPhone 17 Pro Max",
    description: "any specification",
    price: 4800,
    originalPrice: 180000,
    imageUrl: "/iPhone 17 Pro Max.jpg",
    imageHint: "iphone smartphone",
  },
  {
    id: "phone-1",
    category: "smartphones",
    title: "iPhone 14 Pro",
    description: "256GB, Space Black",
    price: 4800,
    originalPrice: 90000,
    imageUrl: "/iPhone 14 Pro.jpg",
    imageHint: "iphone smartphone",
  },
  {
    id: "phone-5",
    category: "smartphones",
    title: "iPhone 13",
    description: "128GB, Blue",
    price: 4500,
    originalPrice: 70000,
    imageUrl: "/iPhone 13.jpg",
    imageHint: "iphone smartphone",
  },
  {
    id: "phone-6",
    category: "smartphones",
    title: "iPhone 12",
    description: "64GB, White",
    price: 4200,
    originalPrice: 60000,
    imageUrl: "/iPhone 12.jpg",
    imageHint: "iphone smartphone",
  },
  {
    id: "phone-2",
    category: "smartphones",
    title: "Samsung Galaxy S25 Ultra",
    description: "512GB, Phantom Black",
    price: 3800,
    originalPrice: 105000,
    imageUrl: "/Samsung Galaxy S25 Ultra.jpg",
    imageHint: "android smartphone",
  },
  {
    id: "phone-3",
    category: "smartphones",
    title: "Google Pixel 7 Pro",
    description: "128GB, Obsidian",
    price: 3500,
    originalPrice: 60000,
    imageUrl: "/Google Pixel 7 Pro.jpeg",
    imageHint: "google pixel",
  },
  {
    id: "phone-4",
    category: "smartphones",
    title: "OnePlus 11",
    description: "256GB, Titan Black",
    price: 3200,
    originalPrice: 55000,
    imageUrl: "/OnePlus 11.jpeg",
    imageHint: "oneplus phone",
  },

  // Game Currency
  {
    id: "uc-1",
    category: "game-currency",
    title: "73,000 UC Pack",
    description: "PUBG Mobile Unknown Cash",
    price: 2200,
    imageUrl: "/73,000 UC Pack.webp",
    imageHint: "gaming currency",
  },
  {
    id: "uc-2",
    category: "game-currency",
    title: "100,000 UC Pack",
    description: "PUBG Mobile Unknown Cash",
    price: 2600,
    imageUrl: "/100,000 UC Pack.webp",
    imageHint: "gaming currency",
  },
  {
    id: "uc-3",
    category: "game-currency",
    title: "150,000 UC Pack",
    description: "PUBG Mobile Unknown Cash",
    price: 3500,
    imageUrl: "/150,000 UC Pack.webp",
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
    imageUrl: "/Amazon Order.png",
    imageHint: "shopping box",
  },
  {
    id: "amazon-2",
    category: "amazon",
    title: "Amazon Order",
    description: "Order Value: ₹1,00,000",
    price: 5000,
    originalPrice: 100000,
    imageUrl: "/Amazon Order.png",
    imageHint: "delivery package",
  },
  {
    id: "amazon-3",
    category: "amazon",
    title: "Amazon Order",
    description: "Order Value: ₹5,00,000",
    price: 10000,
    originalPrice: 500000,
    imageUrl: "/Amazon Order.png",
    imageHint: "shopping box",
  },
  {
    id: "amazon-4",
    category: "amazon",
    title: "Amazon Order",
    description: "Order Value: ₹10,00,000",
    price: 20000,
    originalPrice: 1000000,
    imageUrl: "/Amazon Order.png",
    imageHint: "delivery package",
  },
];
