/**
 * Camada de dados unificada.
 *
 * Se o Shopify estiver configurado (token em .env.local), busca dados reais.
 * Caso contrário — ou se a chamada falhar — usa os dados de exemplo de data.ts.
 * As páginas importam SEMPRE daqui, nunca diretamente de data.ts nem de shopify.ts.
 */
import "server-only";
import type { Product, Category } from "./types";
import {
  categories as mockCategories,
  products as mockProducts,
  reviews as mockReviews,
} from "./data";
import {
  isShopifyConfigured,
  fetchAllProducts,
  fetchProductByHandle,
  fetchProductsByType,
  SLUG_TO_TYPE,
} from "./shopify";

export const USING_SHOPIFY = isShopifyConfigured();

/** Categorias mantêm-se locais (navegação estável); a contagem é recalculada se houver dados reais. */
export async function getCategories(): Promise<Category[]> {
  if (!USING_SHOPIFY) return mockCategories;
  try {
    const all = await fetchAllProducts(100);
    return mockCategories.map((c) => ({
      ...c,
      productCount: all.filter((p) => p.categorySlug === c.slug).length || c.productCount,
    }));
  } catch {
    return mockCategories;
  }
}

export async function getProducts(): Promise<Product[]> {
  if (!USING_SHOPIFY) return mockProducts;
  try {
    const all = await fetchAllProducts(100);
    return all.length ? all : mockProducts;
  } catch (err) {
    console.warn("[store] Falha ao buscar produtos do Shopify, a usar mock:", err);
    return mockProducts;
  }
}

export async function getFeaturedProducts(limit = 8): Promise<Product[]> {
  const all = await getProducts();
  const viral = all.filter((p) => p.tags.includes("viral"));
  return (viral.length ? viral : all).slice(0, limit);
}

export async function getProductsByCategory(slug: string): Promise<Product[]> {
  if (!USING_SHOPIFY) return mockProducts.filter((p) => p.categorySlug === slug);
  try {
    const type = SLUG_TO_TYPE[slug] ?? slug;
    const products = await fetchProductsByType(type);
    if (products.length) return products;
    // fallback: filtra do conjunto completo
    const all = await fetchAllProducts(100);
    return all.filter((p) => p.categorySlug === slug);
  } catch {
    return mockProducts.filter((p) => p.categorySlug === slug);
  }
}

export async function getProductByHandle(handle: string): Promise<Product | null> {
  if (!USING_SHOPIFY) return mockProducts.find((p) => p.handle === handle) ?? null;
  try {
    const product = await fetchProductByHandle(handle);
    return product ?? mockProducts.find((p) => p.handle === handle) ?? null;
  } catch {
    return mockProducts.find((p) => p.handle === handle) ?? null;
  }
}

export async function getRelatedProducts(product: Product, limit = 4): Promise<Product[]> {
  const all = await getProducts();
  return all
    .filter((p) => p.categorySlug === product.categorySlug && p.id !== product.id)
    .slice(0, limit);
}

export async function getCategoryBySlug(slug: string): Promise<Category | undefined> {
  const cats = await getCategories();
  return cats.find((c) => c.slug === slug);
}

export function getReviews() {
  return mockReviews;
}

/** Para generateStaticParams — handles dos produtos (Shopify ou mock). */
export async function getAllProductHandles(): Promise<string[]> {
  const all = await getProducts();
  return all.map((p) => p.handle);
}
