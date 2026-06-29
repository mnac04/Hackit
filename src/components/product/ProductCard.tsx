"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "@/lib/cart-context";
import type { Product } from "@/lib/types";
import Tooltip from "@/components/ui/Tooltip";

export default function ProductCard({ product }: { product: Product }) {
  const { add, items, updateQty } = useCart();
  const router = useRouter();
  const [imgIdx, setImgIdx] = useState(0);
  const [showArrows, setShowArrows] = useState(false);

  const cartItem = items.find((i) => i.product.id === product.id);
  const inCart = !!cartItem;
  const hasMultipleImages = product.images.length > 1;

  const prev = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    setImgIdx((i) => (i - 1 + product.images.length) % product.images.length);
  }, [product.images.length]);

  const next = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    setImgIdx((i) => (i + 1) % product.images.length);
  }, [product.images.length]);

  function handleAdd(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    add(product);
  }

  return (
    <article
      className="group flex flex-col rounded-2xl overflow-hidden transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease)]"
      style={{
        background: "rgba(255,255,255,.042)",
        border: "1px solid rgba(255,255,255,.1)",
        boxShadow: "inset 0 1px 0 rgba(255,255,255,.08), 0 1px 3px rgba(0,0,0,.4)",
        willChange: "transform",
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.transform = "translateY(-5px)";
        (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,.22)";
        (e.currentTarget as HTMLElement).style.boxShadow = "inset 0 1px 0 rgba(255,255,255,.18), 0 20px 50px -18px rgba(0,0,0,.85)";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.transform = "";
        (e.currentTarget as HTMLElement).style.borderColor = "";
        (e.currentTarget as HTMLElement).style.boxShadow = "";
      }}
    >
      {/* ── Image area ── */}
      <div
        className="relative aspect-square cursor-pointer overflow-hidden"
        style={{ background: "var(--tile)" }}
        onClick={() => router.push(`/produto/${product.handle}`)}
        onMouseEnter={() => setShowArrows(true)}
        onMouseLeave={() => setShowArrows(false)}
      >
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.div
            key={imgIdx}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="absolute inset-0"
          >
            <Image
              src={product.images[imgIdx]}
              alt={`${product.title} — imagem ${imgIdx + 1}`}
              fill
              className="object-cover transition-transform duration-500 ease-[var(--ease)] group-hover:scale-[1.04]"
              sizes="(max-width: 768px) 50vw, (max-width: 1180px) 25vw, 280px"
              loading="lazy"
            />
          </motion.div>
        </AnimatePresence>

        {/* Category pill */}
        <Tooltip content={`Ver tudo em ${product.category}`} side="bottom">
          <Link
            href={`/categoria/${product.categorySlug}`}
            className="absolute left-3 top-3 z-10 rounded-full border px-2.5 py-1 font-mono text-[10px] uppercase tracking-[.1em] transition-[border-color] duration-200"
            style={{ background: "rgba(13,14,17,.65)", backdropFilter: "blur(8px)", borderColor: "rgba(255,255,255,.18)", color: "var(--ink)" }}
            onClick={(e) => e.stopPropagation()}
          >
            {product.category}
          </Link>
        </Tooltip>

        {/* Discount badge */}
        {product.compareAtPrice && (
          <span
            className="absolute right-3 top-3 z-10 rounded-full px-2.5 py-1 font-mono text-[10px] font-bold"
            style={{ background: "var(--gold)", color: "#221a06" }}
          >
            -{Math.round(((parseFloat(product.compareAtPrice.replace(",", ".")) - parseFloat(product.price.replace(",", "."))) / parseFloat(product.compareAtPrice.replace(",", "."))) * 100)}%
          </span>
        )}

        {/* Carousel arrows */}
        {hasMultipleImages && (
          <AnimatePresence>
            {showArrows && (
              <>
                <motion.button
                  key="prev"
                  initial={{ opacity: 0, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -6 }}
                  transition={{ duration: 0.18 }}
                  onClick={prev}
                  className="absolute left-2 top-1/2 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-[14px]"
                  style={{ background: "rgba(13,14,17,.72)", backdropFilter: "blur(6px)", border: "1px solid rgba(255,255,255,.2)", color: "var(--ink)" }}
                  aria-label="Imagem anterior"
                >
                  ‹
                </motion.button>
                <motion.button
                  key="next"
                  initial={{ opacity: 0, x: 6 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 6 }}
                  transition={{ duration: 0.18 }}
                  onClick={next}
                  className="absolute right-2 top-1/2 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-[14px]"
                  style={{ background: "rgba(13,14,17,.72)", backdropFilter: "blur(6px)", border: "1px solid rgba(255,255,255,.2)", color: "var(--ink)" }}
                  aria-label="Próxima imagem"
                >
                  ›
                </motion.button>
              </>
            )}
          </AnimatePresence>
        )}

        {/* Image dots */}
        {hasMultipleImages && (
          <div className="absolute bottom-2.5 left-1/2 z-10 flex -translate-x-1/2 gap-1">
            {product.images.map((_, i) => (
              <button
                key={i}
                onClick={(e) => { e.stopPropagation(); setImgIdx(i); }}
                className="h-1.5 rounded-full transition-all duration-200"
                style={{
                  width: i === imgIdx ? 16 : 6,
                  background: i === imgIdx ? "var(--gold)" : "rgba(255,255,255,.45)",
                }}
                aria-label={`Imagem ${i + 1}`}
              />
            ))}
          </div>
        )}
      </div>

      {/* ── Body ── */}
      <div className="flex flex-1 flex-col p-5">
        <Link href={`/produto/${product.handle}`}>
          <h3
            className="font-display text-[15px] font-bold leading-snug tracking-tight hover:text-[var(--gold)] transition-colors duration-200"
            style={{ textWrap: "balance" }}
          >
            {product.title}
          </h3>
        </Link>

        <div className="mt-4 flex items-center justify-between gap-3">
          {/* Price */}
          <div className="flex flex-col leading-none">
            <span className="font-mono text-[16px] font-bold" style={{ color: "var(--gold)" }}>
              {product.price}€
            </span>
            {product.compareAtPrice && (
              <span className="mt-0.5 font-mono text-[11px] line-through" style={{ color: "var(--muted)" }}>
                {product.compareAtPrice}€
              </span>
            )}
          </div>

          {/* Add / Qty toggle */}
          <AnimatePresence mode="wait" initial={false}>
            {inCart ? (
              <motion.div
                key="qty"
                initial={{ opacity: 0, scale: 0.82 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.82 }}
                transition={{ type: "spring", duration: 0.28, bounce: 0.12 }}
              >
                <InlineQty
                  qty={cartItem!.quantity}
                  onDecrement={() => updateQty(product.id, cartItem!.quantity - 1)}
                  onIncrement={() => updateQty(product.id, cartItem!.quantity + 1)}
                />
              </motion.div>
            ) : (
              <Tooltip content="Adicionar ao carrinho" side="top">
                <motion.button
                  key="add"
                  initial={{ opacity: 0, scale: 0.82 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.82 }}
                  transition={{ type: "spring", duration: 0.28, bounce: 0.12 }}
                  whileTap={{ scale: 0.88 }}
                  onClick={handleAdd}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-[background,border-color] duration-200"
                  style={{ background: "transparent", border: "1px solid rgba(255,255,255,.22)", color: "var(--ink)" }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.background = "var(--gold)";
                    (e.currentTarget as HTMLElement).style.borderColor = "var(--gold)";
                    (e.currentTarget as HTMLElement).style.color = "#221a06";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.background = "transparent";
                    (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,.22)";
                    (e.currentTarget as HTMLElement).style.color = "var(--ink)";
                  }}
                  aria-label={`Adicionar ${product.title} ao carrinho`}
                >
                  <CartIcon />
                </motion.button>
              </Tooltip>
            )}
          </AnimatePresence>
        </div>
      </div>
    </article>
  );
}

function CartIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
      <line x1="3" y1="6" x2="21" y2="6"/>
      <path d="M16 10a4 4 0 0 1-8 0"/>
    </svg>
  );
}

function InlineQty({ qty, onDecrement, onIncrement }: { qty: number; onDecrement: () => void; onIncrement: () => void }) {
  return (
    <div className="flex items-center overflow-hidden rounded-full" style={{ border: "1px solid rgba(255,255,255,.22)" }}>
      <button
        onClick={(e) => { e.stopPropagation(); onDecrement(); }}
        className="flex h-9 w-8 items-center justify-center text-[16px] transition-colors duration-150"
        style={{ color: "var(--muted)" }}
        onMouseEnter={(e) => (e.currentTarget.style.color = "var(--ink)")}
        onMouseLeave={(e) => (e.currentTarget.style.color = "var(--muted)")}
        aria-label="Diminuir"
      >−</button>
      <motion.span
        key={qty}
        initial={{ scale: 0.65, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", duration: 0.22, bounce: 0.25 }}
        className="min-w-[26px] text-center font-mono text-[12px] font-bold select-none"
      >{qty}</motion.span>
      <button
        onClick={(e) => { e.stopPropagation(); onIncrement(); }}
        className="flex h-9 w-8 items-center justify-center text-[16px] transition-colors duration-150"
        style={{ color: "var(--muted)" }}
        onMouseEnter={(e) => (e.currentTarget.style.color = "var(--ink)")}
        onMouseLeave={(e) => (e.currentTarget.style.color = "var(--muted)")}
        aria-label="Aumentar"
      >+</button>
    </div>
  );
}
