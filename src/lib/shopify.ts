/**
 * Shopify Storefront API client.
 *
 * Configure em .env.local:
 *   NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN=s72iz9-jm.myshopify.com
 *   SHOPIFY_STOREFRONT_PUBLIC_TOKEN=...   (token público do canal Headless)
 *   SHOPIFY_STOREFRONT_PRIVATE_TOKEN=...  (token privado — preferido no servidor)
 *
 * Enquanto não houver token, a app usa os dados de exemplo (ver lib/store.ts).
 */
import type { Product } from "./types";

const DOMAIN = process.env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN;
const PRIVATE_TOKEN = process.env.SHOPIFY_STOREFRONT_PRIVATE_TOKEN;
const PUBLIC_TOKEN =
  process.env.SHOPIFY_STOREFRONT_PUBLIC_TOKEN ??
  process.env.SHOPIFY_STOREFRONT_ACCESS_TOKEN; // compat

const API_VERSION = "2025-01";

export function isShopifyConfigured(): boolean {
  return Boolean(DOMAIN && (PRIVATE_TOKEN || PUBLIC_TOKEN));
}

const GRAPHQL_URL = DOMAIN
  ? `https://${DOMAIN}/api/${API_VERSION}/graphql.json`
  : null;

async function shopifyFetch<T>(
  query: string,
  variables?: Record<string, unknown>
): Promise<T> {
  if (!GRAPHQL_URL || !isShopifyConfigured()) {
    throw new Error("SHOPIFY_NOT_CONFIGURED");
  }

  // Private token → server-side header; otherwise the public header.
  const headers: Record<string, string> = { "Content-Type": "application/json" };
  if (PRIVATE_TOKEN) {
    headers["Shopify-Storefront-Private-Token"] = PRIVATE_TOKEN;
  } else if (PUBLIC_TOKEN) {
    headers["X-Shopify-Storefront-Access-Token"] = PUBLIC_TOKEN;
  }

  const res = await fetch(GRAPHQL_URL, {
    method: "POST",
    headers,
    body: JSON.stringify({ query, variables }),
    next: { revalidate: 120 },
  });

  if (!res.ok) {
    throw new Error(`Shopify API error: ${res.status} ${res.statusText}`);
  }

  const json = await res.json();
  if (json.errors?.length) {
    throw new Error(json.errors[0].message);
  }
  return json.data as T;
}

/* ─────────────────────────── Shapes ─────────────────────────── */

interface RawProduct {
  id: string;
  handle: string;
  title: string;
  description: string;
  productType: string;
  tags: string[];
  priceRange: { minVariantPrice: { amount: string } };
  compareAtPriceRange?: { maxVariantPrice: { amount: string } };
  images: { edges: Array<{ node: { url: string; altText: string | null } }> };
  variants: { edges: Array<{ node: { id: string; availableForSale: boolean } }> };
}

const PRODUCT_FIELDS = `
  id
  handle
  title
  description
  productType
  tags
  priceRange { minVariantPrice { amount } }
  compareAtPriceRange { maxVariantPrice { amount } }
  images(first: 8) { edges { node { url altText } } }
  variants(first: 1) { edges { node { id availableForSale } } }
`;

/* slug ↔ productType (a loja usa productType, não collections) */
const SLUG_TO_TYPE: Record<string, string> = {
  pets: "Pets",
  fitness: "Fitness",
  saude: "Saúde",
  cozinha: "Cozinha",
  beleza: "Beleza",
};
const TYPE_TO_SLUG: Record<string, string> = Object.fromEntries(
  Object.entries(SLUG_TO_TYPE).map(([slug, type]) => [type, slug])
);

/* ─────────────────────────── Mapping ─────────────────────────── */

function money(amount: string): string {
  // "24.99" → "24,99"; "24.0" → "24,00"
  const n = parseFloat(amount);
  if (Number.isNaN(n)) return amount;
  return n.toFixed(2).replace(".", ",");
}

function deriveHook(description: string): string {
  // O texto começa tipicamente com a pergunta-gancho terminada em "?".
  const match = description.match(/^(.*?\?)/);
  if (match) return match[1].trim();
  return description.slice(0, 80).trim();
}

function cleanDescription(description: string): string {
  // Remove a duplicação em inglês (heurística: corta na primeira frase em inglês comum).
  const cut = description.search(/\b(Does|Your|This|Wake|Cutting|No gym|Post-workout|Muddy|Pet hair|Food going|Impossible|Draining|Puffy|Clogged|Stress,|Daily|Back and|Cardio with|Abs that)\b/);
  const pt = cut > 40 ? description.slice(0, cut) : description;
  return pt.trim();
}

export function mapProduct(raw: RawProduct): Product {
  const numericId = raw.id.split("/").pop() ?? raw.id;
  const images = raw.images.edges.map((e) => e.node.url);
  const compareAmount = raw.compareAtPriceRange?.maxVariantPrice?.amount;
  const price = raw.priceRange.minVariantPrice.amount;
  const hasDiscount = compareAmount && parseFloat(compareAmount) > parseFloat(price);

  return {
    id: numericId,
    handle: raw.handle,
    title: raw.title,
    hook: deriveHook(raw.description),
    description: cleanDescription(raw.description),
    category: raw.productType || "Outros",
    categorySlug: TYPE_TO_SLUG[raw.productType] ?? raw.productType.toLowerCase(),
    price: money(price),
    compareAtPrice: hasDiscount ? money(compareAmount!) : undefined,
    image: images[0] ?? "",
    images: images.length ? images : [""],
    tags: raw.tags,
    inStock: raw.variants.edges[0]?.node.availableForSale ?? true,
  };
}

/* ─────────────────────────── Queries ─────────────────────────── */

export async function fetchAllProducts(limit = 50): Promise<Product[]> {
  const data = await shopifyFetch<{
    products: { edges: Array<{ node: RawProduct }> };
  }>(
    `query Products($first: Int!) {
      products(first: $first, sortKey: CREATED_AT) {
        edges { node { ${PRODUCT_FIELDS} } }
      }
    }`,
    { first: limit }
  );
  return data.products.edges.map((e) => mapProduct(e.node));
}

export async function fetchProductByHandle(handle: string): Promise<Product | null> {
  const data = await shopifyFetch<{ productByHandle: RawProduct | null }>(
    `query ProductByHandle($handle: String!) {
      productByHandle(handle: $handle) { ${PRODUCT_FIELDS} }
    }`,
    { handle }
  );
  return data.productByHandle ? mapProduct(data.productByHandle) : null;
}

export async function fetchProductsByType(productType: string, limit = 20): Promise<Product[]> {
  const data = await shopifyFetch<{
    products: { edges: Array<{ node: RawProduct }> };
  }>(
    `query ProductsByType($query: String!, $first: Int!) {
      products(first: $first, query: $query) {
        edges { node { ${PRODUCT_FIELDS} } }
      }
    }`,
    { query: `product_type:'${productType}'`, first: limit }
  );
  return data.products.edges.map((e) => mapProduct(e.node));
}

export { SLUG_TO_TYPE };

/* ─────────────────────────── Cart / Checkout ─────────────────────────── */

export async function createCheckout(
  lines: Array<{ handle: string; quantity: number }>
): Promise<string | null> {
  if (!isShopifyConfigured() || lines.length === 0) return null;

  // 1. Resolver os variant IDs a partir dos handles.
  const handleToVariant: Record<string, string> = {};
  await Promise.all(
    lines.map(async (l) => {
      const data = await shopifyFetch<{
        productByHandle: { variants: { edges: Array<{ node: { id: string } }> } } | null;
      }>(
        `query VariantByHandle($handle: String!) {
          productByHandle(handle: $handle) {
            variants(first: 1) { edges { node { id } } }
          }
        }`,
        { handle: l.handle }
      );
      const vid = data.productByHandle?.variants.edges[0]?.node.id;
      if (vid) handleToVariant[l.handle] = vid;
    })
  );

  const cartLines = lines
    .filter((l) => handleToVariant[l.handle])
    .map((l) => ({ merchandiseId: handleToVariant[l.handle], quantity: l.quantity }));

  if (cartLines.length === 0) return null;

  // 2. Criar o carrinho e devolver o checkoutUrl.
  const data = await shopifyFetch<{
    cartCreate: { cart: { checkoutUrl: string } | null; userErrors: Array<{ message: string }> };
  }>(
    `mutation CartCreate($lines: [CartLineInput!]!) {
      cartCreate(input: { lines: $lines }) {
        cart { checkoutUrl }
        userErrors { message }
      }
    }`,
    { lines: cartLines }
  );

  return data.cartCreate.cart?.checkoutUrl ?? null;
}
