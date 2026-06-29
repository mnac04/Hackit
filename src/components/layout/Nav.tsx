"use client";

import Link from "next/link";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "@/lib/cart-context";
import Tooltip from "@/components/ui/Tooltip";

const NAV_LINKS = [
  { label: "Pets", href: "/categoria/pets" },
  { label: "Fitness", href: "/categoria/fitness" },
  { label: "Saúde", href: "/categoria/saude" },
  { label: "Cozinha", href: "/categoria/cozinha" },
  { label: "Beleza", href: "/categoria/beleza" },
];

export default function Nav() {
  const { count, openCart } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header
      className="rise sticky top-3.5 z-[var(--z-sticky)] mx-auto max-w-[1180px] px-3 sm:px-5"
      style={{ animationDelay: "0.05s" }}
    >
      <div
        className="glass-nav flex h-[60px] items-center justify-between gap-5 rounded-[18px] px-4 sm:px-[18px]"
        role="navigation"
        aria-label="Navegação principal"
      >
        {/* Logo */}
        <Link
          href="/"
          className="shrink-0 font-display text-[22px] font-extrabold tracking-tight leading-none"
          aria-label="Hackit — ir para a página principal"
        >
          Hack<span style={{ color: "var(--gold)" }}>it</span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-6" aria-label="Categorias">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="footer-link text-[15px] font-medium"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Tools */}
        <div className="flex items-center gap-3">
          {/* Search */}
          <Tooltip content="Procurar produtos" side="bottom">
            <Link
              href="/pesquisa"
              className="flex h-10 w-10 items-center justify-center rounded-full transition-[background] duration-200"
              style={{ background: "rgba(255,255,255,.07)", border: "1px solid var(--edge)" }}
              onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(255,255,255,.12)")}
              onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(255,255,255,.07)")}
              aria-label="Procurar produtos"
            >
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
            </Link>
          </Tooltip>

          <Tooltip
            content={count === 0 ? "Carrinho vazio" : `${count} ${count === 1 ? "item" : "itens"} no carrinho`}
            side="bottom"
          >
            <button
              onClick={openCart}
              className="relative flex h-10 w-10 items-center justify-center rounded-full transition-[background,transform] duration-200 active:scale-90"
              style={{
                background: "rgba(255,255,255,.07)",
                border: "1px solid var(--edge)",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(255,255,255,.12)")}
              onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(255,255,255,.07)")}
              aria-label={`Abrir carrinho — ${count} ${count === 1 ? "item" : "itens"}`}
            >
              {/* Cart icon */}
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
                <line x1="3" y1="6" x2="21" y2="6"/>
                <path d="M16 10a4 4 0 0 1-8 0"/>
              </svg>

              {/* Animated count badge */}
              <AnimatePresence>
                {count > 0 && (
                  <motion.span
                    key={count}
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0, opacity: 0 }}
                    transition={{ type: "spring", duration: 0.35, bounce: 0.4 }}
                    className="absolute -right-1 -top-1 grid min-w-[18px] h-[18px] place-items-center rounded-full font-mono text-[10px] font-bold"
                    style={{ background: "var(--gold)", color: "#221a06" }}
                  >
                    {count}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </Tooltip>

          {/* Mobile menu toggle */}
          <button
            className="md:hidden flex h-9 w-9 items-center justify-center rounded-full transition-colors"
            style={{ background: "rgba(255,255,255,.07)", border: "1px solid var(--edge)" }}
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Abrir menu"
            aria-expanded={menuOpen}
          >
            <span className="text-[18px]" style={{ color: "var(--muted)" }}>
              {menuOpen ? "✕" : "≡"}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ type: "spring", duration: 0.3, bounce: 0 }}
            className="glass-nav mt-2 rounded-[16px] px-4 py-4 md:hidden"
            role="menu"
          >
            <nav className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="footer-link block rounded-lg px-3 py-2.5 text-[15px] font-medium"
                  onClick={() => setMenuOpen(false)}
                  role="menuitem"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
