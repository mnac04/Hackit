"use client";

import { useState, useMemo, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ProductCard from "@/components/product/ProductCard";
import type { Product } from "@/lib/types";

function normalize(s: string) {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, ""); // remove acentos
}

export default function SearchClient({ products }: { products: Product[] }) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const results = useMemo(() => {
    const q = normalize(query.trim());
    if (!q) return products;
    return products.filter((p) => {
      const haystack = normalize(
        [p.title, p.category, p.description, ...p.tags].join(" ")
      );
      return q.split(/\s+/).every((term) => haystack.includes(term));
    });
  }, [query, products]);

  return (
    <div>
      {/* Search input */}
      <div
        className="flex items-center gap-3 rounded-2xl px-5 py-4"
        style={{ background: "rgba(255,255,255,.05)", border: "1px solid rgba(255,255,255,.12)" }}
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--muted)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
        <input
          ref={inputRef}
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Procurar por produto, categoria ou problema…"
          className="w-full bg-transparent text-[16px] outline-none placeholder:text-[var(--muted)]"
          style={{ color: "var(--ink)" }}
          aria-label="Pesquisar produtos"
        />
        {query && (
          <button
            onClick={() => setQuery("")}
            className="shrink-0 font-mono text-[11px] uppercase tracking-[.1em] transition-colors duration-150"
            style={{ color: "var(--muted)" }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "var(--ink)")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "var(--muted)")}
          >
            limpar
          </button>
        )}
      </div>

      {/* Result count */}
      <p className="mt-6 mb-6 font-mono text-[12px] uppercase tracking-[.14em]" style={{ color: "var(--muted)" }}>
        {query.trim()
          ? `${results.length} ${results.length === 1 ? "resultado" : "resultados"} para "${query.trim()}"`
          : `${products.length} produtos`}
      </p>

      {/* Results */}
      {results.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-3 py-24 text-center">
          <span className="text-[40px]">🔍</span>
          <p className="font-display text-[20px] font-bold">Nada encontrado.</p>
          <p className="max-w-[32ch] text-[14px]" style={{ color: "var(--muted)" }}>
            Tenta outra palavra — por exemplo &ldquo;gato&rdquo;, &ldquo;treino&rdquo; ou &ldquo;cozinha&rdquo;.
          </p>
        </div>
      ) : (
        <motion.div layout className="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {results.map((product) => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ type: "spring", duration: 0.3, bounce: 0 }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
}
