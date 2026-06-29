"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

export default function ImageGallery({ images, title }: { images: string[]; title: string }) {
  const [active, setActive] = useState(0);
  const [direction, setDirection] = useState(0); // -1 left, 1 right

  function go(idx: number) {
    setDirection(idx > active ? 1 : -1);
    setActive(idx);
  }
  function prev() { go((active - 1 + images.length) % images.length); }
  function next() { go((active + 1) % images.length); }

  const variants = {
    enter: (d: number) => ({ x: d > 0 ? 60 : -60, opacity: 0, filter: "blur(4px)" }),
    center: { x: 0, opacity: 1, filter: "blur(0px)" },
    exit: (d: number) => ({ x: d > 0 ? -60 : 60, opacity: 0, filter: "blur(4px)" }),
  };

  return (
    <div className="flex flex-col gap-3">
      {/* Main image */}
      <div
        className="relative aspect-square overflow-hidden rounded-2xl"
        style={{ background: "var(--tile)" }}
      >
        <AnimatePresence custom={direction} mode="popLayout" initial={false}>
          <motion.div
            key={active}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ type: "spring", duration: 0.45, bounce: 0 }}
            className="absolute inset-0"
          >
            <Image
              src={images[active]}
              alt={`${title} — ${active + 1}`}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 55vw"
              priority={active === 0}
            />
          </motion.div>
        </AnimatePresence>

        {/* Arrows */}
        {images.length > 1 && (
          <>
            <button
              onClick={prev}
              className="absolute left-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full text-[20px] transition-[background] duration-150"
              style={{ background: "rgba(13,14,17,.65)", backdropFilter: "blur(8px)", border: "1px solid rgba(255,255,255,.18)", color: "var(--ink)" }}
              onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(13,14,17,.9)")}
              onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(13,14,17,.65)")}
              aria-label="Imagem anterior"
            >‹</button>
            <button
              onClick={next}
              className="absolute right-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full text-[20px] transition-[background] duration-150"
              style={{ background: "rgba(13,14,17,.65)", backdropFilter: "blur(8px)", border: "1px solid rgba(255,255,255,.18)", color: "var(--ink)" }}
              onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(13,14,17,.9)")}
              onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(13,14,17,.65)")}
              aria-label="Próxima imagem"
            >›</button>
          </>
        )}

        {/* Counter */}
        {images.length > 1 && (
          <span
            className="absolute bottom-3 right-3 rounded-full px-2.5 py-1 font-mono text-[10px] font-bold"
            style={{ background: "rgba(13,14,17,.65)", backdropFilter: "blur(6px)", border: "1px solid rgba(255,255,255,.15)", color: "var(--muted)" }}
          >
            {active + 1} / {images.length}
          </span>
        )}
      </div>

      {/* Thumbnails */}
      {images.length > 1 && (
        <div className="flex gap-2">
          {images.map((src, i) => (
            <button
              key={i}
              onClick={() => go(i)}
              className="relative aspect-square w-[72px] shrink-0 overflow-hidden rounded-xl transition-[border-color,box-shadow] duration-200"
              style={{
                border: i === active
                  ? "2px solid var(--gold)"
                  : "2px solid rgba(255,255,255,.1)",
                background: "var(--tile)",
                boxShadow: i === active ? "0 0 0 1px var(--gold-soft)" : "none",
              }}
              aria-label={`Ver imagem ${i + 1}`}
              aria-pressed={i === active}
            >
              <Image
                src={src}
                alt={`${title} miniatura ${i + 1}`}
                fill
                className="object-cover"
                sizes="72px"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
