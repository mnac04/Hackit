"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useCart } from "@/lib/cart-context";
import { startCheckout } from "@/lib/actions";

export default function CartDrawer() {
  const { items, count, total, isOpen, closeCart, remove, updateQty } = useCart();
  const [checkingOut, setCheckingOut] = useState(false);
  const [checkoutError, setCheckoutError] = useState<string | null>(null);

  async function handleCheckout() {
    setCheckoutError(null);
    setCheckingOut(true);
    try {
      const lines = items.map((i) => ({ handle: i.product.handle, quantity: i.quantity }));
      const { url } = await startCheckout(lines);
      if (url) {
        window.location.href = url;
      } else {
        setCheckoutError("Checkout disponível assim que a loja Shopify estiver ligada.");
        setCheckingOut(false);
      }
    } catch {
      setCheckoutError("Não foi possível iniciar o checkout. Tenta novamente.");
      setCheckingOut(false);
    }
  }

  /* Lock body scroll when open */
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  /* Close on Escape */
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") closeCart();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [closeCart]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-[var(--z-modal-bg)]"
            style={{ background: "rgba(0,0,0,.6)", backdropFilter: "blur(3px)" }}
            onClick={closeCart}
            aria-hidden="true"
          />

          {/* Drawer */}
          <motion.aside
            key="drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Carrinho de compras"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", duration: 0.45, bounce: 0 }}
            className="fixed right-0 top-0 z-[var(--z-modal)] flex h-full w-full max-w-[420px] flex-col"
            style={{
              background: "#13141a",
              borderLeft: "1px solid rgba(255,255,255,.1)",
              boxShadow: "-20px 0 60px rgba(0,0,0,.7)",
            }}
          >
            {/* Header */}
            <div
              className="flex items-center justify-between px-6 py-5"
              style={{ borderBottom: "1px solid rgba(255,255,255,.08)" }}
            >
              <h2 className="font-display text-[20px] font-bold tracking-tight">
                Carrinho
                {count > 0 && (
                  <motion.span
                    key={count}
                    initial={{ scale: 0.7, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: "spring", duration: 0.35, bounce: 0.3 }}
                    className="ml-2.5 inline-grid min-w-[22px] h-[22px] place-items-center rounded-full font-mono text-[11px] font-bold"
                    style={{ background: "var(--gold)", color: "#221a06" }}
                  >
                    {count}
                  </motion.span>
                )}
              </h2>
              <button
                onClick={closeCart}
                className="flex h-8 w-8 items-center justify-center rounded-full text-[18px] transition-colors duration-150"
                style={{ background: "rgba(255,255,255,.07)", color: "var(--muted)" }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "var(--ink)")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "var(--muted)")}
                aria-label="Fechar carrinho"
              >
                ✕
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-4">
              {items.length === 0 ? (
                <EmptyState />
              ) : (
                <motion.ul className="flex flex-col gap-4" layout>
                  <AnimatePresence initial={false}>
                    {items.map((item) => (
                      <motion.li
                        key={item.product.id}
                        layout
                        initial={{ opacity: 0, y: 12, filter: "blur(4px)" }}
                        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                        exit={{ opacity: 0, x: 40, filter: "blur(4px)" }}
                        transition={{ type: "spring", duration: 0.4, bounce: 0 }}
                        className="flex gap-4"
                      >
                        {/* Thumbnail */}
                        <div className="relative h-[80px] w-[80px] shrink-0 overflow-hidden rounded-xl"
                          style={{ background: "var(--tile)" }}>
                          <Image
                            src={item.product.image}
                            alt={item.product.title}
                            fill
                            className="object-cover"
                            sizes="80px"
                          />
                        </div>

                        {/* Info */}
                        <div className="flex flex-1 flex-col justify-between">
                          <div>
                            <p className="text-[13px] font-medium leading-snug">{item.product.title}</p>
                            <p className="mt-0.5 font-mono text-[13px] font-bold" style={{ color: "var(--gold)" }}>
                              {item.product.price}€
                            </p>
                          </div>

                          {/* Qty controls + remove */}
                          <div className="flex items-center justify-between">
                            <QtyControl
                              qty={item.quantity}
                              onDecrement={() => updateQty(item.product.id, item.quantity - 1)}
                              onIncrement={() => updateQty(item.product.id, item.quantity + 1)}
                            />
                            <button
                              onClick={() => remove(item.product.id)}
                              className="font-mono text-[10px] uppercase tracking-[.1em] transition-colors duration-150"
                              style={{ color: "rgba(244,243,239,.35)" }}
                              onMouseEnter={(e) => (e.currentTarget.style.color = "rgba(244,243,239,.7)")}
                              onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(244,243,239,.35)")}
                              aria-label={`Remover ${item.product.title}`}
                            >
                              remover
                            </button>
                          </div>
                        </div>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </motion.ul>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div
                className="px-6 py-5"
                style={{ borderTop: "1px solid rgba(255,255,255,.08)" }}
              >
                <div className="mb-4 flex items-center justify-between">
                  <span className="text-[14px]" style={{ color: "var(--muted)" }}>Subtotal</span>
                  <span className="font-mono text-[18px] font-bold" style={{ color: "var(--gold)" }}>
                    {total}€
                  </span>
                </div>
                <button
                  onClick={handleCheckout}
                  disabled={checkingOut}
                  className="flex w-full items-center justify-center gap-2 rounded-full py-4 text-[15px] font-semibold transition-[box-shadow,transform] duration-200 active:scale-[.98] disabled:cursor-wait disabled:opacity-80"
                  style={{
                    background: "var(--gold)",
                    color: "#221a06",
                    boxShadow: "0 8px 24px -8px rgba(231,194,119,.55)",
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.boxShadow = "0 12px 28px -6px rgba(231,194,119,.75)")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.boxShadow = "0 8px 24px -8px rgba(231,194,119,.55)")
                  }
                >
                  {checkingOut && (
                    <span
                      className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-[#221a06] border-t-transparent"
                      aria-hidden
                    />
                  )}
                  {checkingOut ? "A preparar…" : "Finalizar a compra"}
                </button>
                {checkoutError ? (
                  <p className="mt-3 text-center text-[12px]" style={{ color: "#e7a877" }}>
                    {checkoutError}
                  </p>
                ) : (
                  <p className="mt-3 text-center font-mono text-[10px] uppercase tracking-[.1em]"
                    style={{ color: "var(--muted)" }}>
                    Portes calculados no checkout
                  </p>
                )}
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

function QtyControl({
  qty,
  onDecrement,
  onIncrement,
}: {
  qty: number;
  onDecrement: () => void;
  onIncrement: () => void;
}) {
  return (
    <div
      className="flex items-center gap-0 overflow-hidden rounded-full"
      style={{ border: "1px solid rgba(255,255,255,.14)" }}
    >
      <button
        onClick={onDecrement}
        className="flex h-7 w-7 items-center justify-center text-[15px] transition-colors duration-150"
        style={{ color: "var(--muted)" }}
        onMouseEnter={(e) => (e.currentTarget.style.color = "var(--ink)")}
        onMouseLeave={(e) => (e.currentTarget.style.color = "var(--muted)")}
        aria-label="Diminuir quantidade"
      >
        −
      </button>
      <motion.span
        key={qty}
        initial={{ scale: 0.75, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", duration: 0.25, bounce: 0.2 }}
        className="min-w-[28px] text-center font-mono text-[13px] font-bold"
      >
        {qty}
      </motion.span>
      <button
        onClick={onIncrement}
        className="flex h-7 w-7 items-center justify-center text-[15px] transition-colors duration-150"
        style={{ color: "var(--muted)" }}
        onMouseEnter={(e) => (e.currentTarget.style.color = "var(--ink)")}
        onMouseLeave={(e) => (e.currentTarget.style.color = "var(--muted)")}
        aria-label="Aumentar quantidade"
      >
        +
      </button>
    </div>
  );
}

function EmptyState() {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-4 text-center">
      <span className="text-[40px]">🛒</span>
      <p className="font-display text-[18px] font-bold">O carrinho está vazio.</p>
      <p className="max-w-[22ch] text-[14px]" style={{ color: "var(--muted)" }}>
        Explora os produtos e adiciona o que te convencer.
      </p>
    </div>
  );
}
