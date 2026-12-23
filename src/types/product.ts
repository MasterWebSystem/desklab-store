export type ProductCategory = 'keyboards' | 'audio' | 'lighting' | 'accessories';

export interface ProductVariant {
  id: string;
  name: string;
  hex: string;
  priceDelta: number; 
}

export interface Product {
  id: string;
  title: string;
  category: ProductCategory;
  shortDesc: string;
  description: string;
  basePrice: number;
  rating: number;
  inStock: boolean;
  badge?: string;
  image: string;
  specs: Record<string, string>;
  variants: ProductVariant[];
}

export interface CartEntry {
  key: string; 
  product: Product;
  variant: ProductVariant;
  quantity: number;
}

export interface ProductVariant {
  id: string;
  name: string;
  hex: string;
  priceDelta: number;
  image?: string;
}

