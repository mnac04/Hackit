export interface Product {
  id: string;
  handle: string;
  title: string;
  hook: string;
  description: string;
  category: string;
  categorySlug: string;
  price: string;
  compareAtPrice?: string;
  image: string;
  images: string[];
  tags: string[];
  inStock: boolean;
}

export interface Category {
  id: string;
  slug: string;
  name: string;
  description: string;
  image: string;
  productCount: number;
}

export interface Review {
  id: string;
  author: string;
  productTitle: string;
  rating: number;
  body: string;
  verified: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

/* ─── Shopify Storefront API types (ready to connect) ─── */
export interface ShopifyProduct {
  id: string;
  handle: string;
  title: string;
  description: string;
  priceRange: {
    minVariantPrice: { amount: string; currencyCode: string };
  };
  compareAtPriceRange?: {
    minVariantPrice: { amount: string; currencyCode: string };
  };
  images: {
    edges: Array<{ node: { url: string; altText: string | null } }>;
  };
  tags: string[];
  collections: {
    edges: Array<{ node: { title: string; handle: string } }>;
  };
  variants: {
    edges: Array<{
      node: {
        id: string;
        availableForSale: boolean;
      };
    }>;
  };
}

export interface ShopifyCollection {
  id: string;
  handle: string;
  title: string;
  description: string;
  image: { url: string; altText: string | null } | null;
  products: { edges: Array<{ node: ShopifyProduct }> };
}
