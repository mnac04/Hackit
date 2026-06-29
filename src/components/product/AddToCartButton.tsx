"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "@/lib/cart-context";
import type { Product } from "@/lib/types";

export default function AddToCartButton({ product }: { product: Product }) {
  const { add, items, updateQty } = useCart();
  const [qty, setQty] = useState(1);

  const cartItem = items.find((i) => i.product.id === product.id);
  const inCart = !!cartItem;

  function handleAdd() {
    for (let i = 0; i < qty; i++) add(product);
  }

  if (!product.inStock) {
    return (
      <button
        disabled
        className="w-full max-w-sm cursor-not-allowed rounded-full px-8 py-4 text-[15px] font-semibold opacity-40"
        style={{ background: "rgba(255,255,255,.08)", border: "1px solid var(--edge)" }}
      >
        Esgotado
      </button>
    );
  }

  return (
    <div className="flex flex-col gap-3 max-w-sm">
      <AnimatePresence mode="wait" initial={false}>
        {inCart ? (
          <motion.div
            key="in-cart"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ type: "spring", duration: 0.35, bounce: 0 }}
            className="flex flex-col gap-3"
          >
            {/* Qty control */}
            <div className="flex items-center gap-4">
              <span className="text-[13px]" style={{ color: "var(--muted)" }}>Quantidade no carrinho:</span>
              <QtyRow
                qty={cartItem!.quantity}
                onDecrement={() => updateQty(product.id, cartItem!.quantity - 1)}
                onIncrement={() => updateQty(product.id, cartItem!.quantity + 1)}
              />
            </div>

            {/* Add more */}
            <button
              onClick={handleAdd}
              className="w-full rounded-full py-4 text-[15px] font-semibold transition-[box-shadow,transform] duration-200 active:scale-[.98]"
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
              Adicionar mais
            </button>
          </motion.div>
        ) : (
          <motion.div
            key="add"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ type: "spring", duration: 0.35, bounce: 0 }}
            className="flex flex-col gap-3"
          >
            {/* Qty selector */}
            <div className="flex items-center gap-4">
              <span className="text-[13px]" style={{ color: "var(--muted)" }}>Quantidade:</span>
              <QtyRow
                qty={qty}
                onDecrement={() => setQty((q) => Math.max(1, q - 1))}
                onIncrement={() => setQty((q) => q + 1)}
              />
            </div>

            <button
              onClick={handleAdd}
              className="w-full rounded-full py-4 text-[15px] font-semibold transition-[box-shadow,transform] duration-200 active:scale-[.98]"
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
              aria-live="polite"
            >
              Adicionar ao carrinho
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function QtyRow({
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
      className="flex items-center overflow-hidden rounded-full"
      style={{ border: "1px solid rgba(255,255,255,.2)", background: "rgba(255,255,255,.04)" }}
    >
      <button
        onClick={onDecrement}
        className="flex h-10 w-10 items-center justify-center text-[18px] font-light transition-colors duration-150"
        style={{ color: "var(--muted)" }}
        onMouseEnter={(e) => (e.currentTarget.style.color = "var(--ink)")}
        onMouseLeave={(e) => (e.currentTarget.style.color = "var(--muted)")}
        aria-label="Diminuir quantidade"
      >
        −
      </button>
      <motion.span
        key={qty}
        initial={{ scale: 0.7, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", duration: 0.25, bounce: 0.2 }}
        className="min-w-[36px] text-center font-mono text-[15px] font-bold"
      >
        {qty}
      </motion.span>
      <button
        onClick={onIncrement}
        className="flex h-10 w-10 items-center justify-center text-[18px] font-light transition-colors duration-150"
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
