import { CategoryItem } from "./category";

export interface ProductItem {
  id?: number;
  name?: string;
  description?: string;
  price?: number;
  sku?: string;
  stock_quantity?: number;
  category_id?: number;
  image_url?: string;
  status?: number | string;
  created_at?: string;
  updated_at?: string;
  category?: string;
  category_obj?: CategoryItem;

  // Frontend helper properties
  img?: string;
  desc?: string;
  oldPrice?: string;
  sizes?: string[];
  specs?: { label: string; value: string }[];
  variant?: string | Record<string, number>;
  variant_prices?: Record<string, number>;
}

export interface GetProductsParams {
  page?: number;
  limit?: number;
  search?: string;
  category_id?: number;
  status?: number;
}

export interface GetProductsResponse {
  total: number;
  products: ProductItem[];
  items: ProductItem[];
}

export type CollectionType = "top-selling" | "pagdi" | "kundan" | "custom";

export interface ProductCollectionPreset {
  title: string;
  href: string;
  viewAllText: string;
  buttonText: string;
  loadingMessage: string;
  id?: string;
}

export interface ProductCollectionProps {
  /** Pre-configured collection preset type */
  type?: CollectionType;
  /** Section heading title */
  title?: string;
  /** Category name or id to filter from all products */
  category?: string;
  /** Explicit custom product list */
  products?: ProductItem[];
  /** Unified URL for both the header "View All" link and bottom CTA button */
  href?: string;
  /** Text for the top-right header link */
  viewAllText?: string;
  /** Text for the bottom CTA button */
  buttonText?: string;
  /** Custom loading message */
  loadingMessage?: string;
  /** HTML section id attribute */
  id?: string;
  /** Max number of items to display (default: 4) */
  limit?: number;
  /** Additional custom class names for the section */
  className?: string;
}
