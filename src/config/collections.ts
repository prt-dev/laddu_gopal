import { ProductCollectionPreset } from "@/types/product";

export const PRODUCT_COLLECTION_PRESETS: Record<string, ProductCollectionPreset> = {
  "top-selling": {
    title: "Our Top Selling Items",
    href: "/shop",
    viewAllText: "View All \u2192",
    buttonText: "See More Products",
    loadingMessage: "Loading Top Selling Items...",
  },
  pagdi: {
    title: "Our Pagdi Collection",
    href: "/shop?category=Pagdi",
    viewAllText: "View All Pagdi \u2192",
    buttonText: "Explore All Pagdi",
    loadingMessage: "Loading Sacred Pagdi Collection...",
    id: "categories",
  },
  kundan: {
    title: "Our Kundan Collection",
    href: "/shop?category=Kundan%20Shringar",
    viewAllText: "View All Kundan \u2192",
    buttonText: "Explore All Kundan Shringar",
    loadingMessage: "Loading Kundan Shringar Collection...",
  },
};
