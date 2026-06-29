"use server";

import { createCheckout } from "./shopify";

/**
 * Cria um carrinho no Shopify a partir dos itens locais e devolve o checkoutUrl.
 * Devolve null se o Shopify ainda não estiver configurado (a UI trata o fallback).
 */
export async function startCheckout(
  lines: Array<{ handle: string; quantity: number }>
): Promise<{ url: string | null; error?: string }> {
  try {
    const url = await createCheckout(lines);
    return { url };
  } catch (err) {
    console.error("[checkout] erro:", err);
    return { url: null, error: err instanceof Error ? err.message : "Erro desconhecido" };
  }
}
