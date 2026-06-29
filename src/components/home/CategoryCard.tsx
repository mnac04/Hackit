"use client";

import Link from "next/link";
import Tooltip from "@/components/ui/Tooltip";
import type { Category } from "@/lib/types";

export default function CategoryCard({ cat, index }: { cat: Category; index: number }) {
  const tooltipContent = (
    <span>
      {cat.description}
      <span
        style={{
          display: "block",
          marginTop: 4,
          color: "var(--gold)",
          fontFamily: "var(--font-space), monospace",
          fontSize: 10,
          textTransform: "uppercase",
          letterSpacing: ".12em",
        }}
      >
        {cat.productCount} produto{cat.productCount !== 1 ? "s" : ""}
      </span>
    </span>
  );

  return (
    <Tooltip content={tooltipContent} side="top">
      <Link
        href={`/categoria/${cat.slug}`}
        className="glass flex min-h-[140px] flex-col justify-between rounded-2xl p-6 transition-[transform,border-color,box-shadow] duration-300"
        onMouseEnter={(e) => {
          const el = e.currentTarget as HTMLElement;
          el.style.transform = "translateY(-4px)";
          el.style.borderColor = "var(--edge-hi)";
          el.style.boxShadow = `inset 0 1px 0 var(--edge-hi), 0 26px 50px -28px rgba(0,0,0,.85), 0 0 0 1px var(--gold-soft)`;
        }}
        onMouseLeave={(e) => {
          const el = e.currentTarget as HTMLElement;
          el.style.transform = "";
          el.style.borderColor = "";
          el.style.boxShadow = "";
        }}
      >
        <span className="font-mono text-[12px]" style={{ color: "var(--gold)" }}>
          {String(index + 1).padStart(2, "0")}
        </span>
        <span className="font-display text-[19px] font-bold leading-tight">{cat.name}</span>
      </Link>
    </Tooltip>
  );
}
