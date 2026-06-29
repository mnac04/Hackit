import { getFeaturedProducts } from "@/lib/store";
import ProductCard from "@/components/product/ProductCard";
import RevealWrapper from "@/components/ui/RevealWrapper";

interface ProductGridProps {
  limit?: number;
  title?: string;
  subtitle?: string;
}

export default async function ProductGrid({
  limit = 8,
  title = "Os mais virais.",
  subtitle = "Atualizado esta semana",
}: ProductGridProps) {
  const displayed = await getFeaturedProducts(limit);

  return (
    <section
      id="virais"
      className="mx-auto w-full max-w-[1180px] px-5"
      style={{ paddingBottom: "clamp(40px,6vw,70px)" }}
      aria-label="Produtos em destaque"
    >
      <RevealWrapper className="mb-8 flex items-end justify-between gap-5">
        <h2
          className="font-display font-extrabold leading-none tracking-tight"
          style={{ fontSize: "clamp(26px,3.4vw,40px)", letterSpacing: "-.025em" }}
        >
          {title.includes("virais") ? (
            <>
              Os mais <span style={{ color: "var(--gold)" }}>virais</span>.
            </>
          ) : (
            title
          )}
        </h2>
        <span
          className="font-mono text-[12px] uppercase tracking-[.14em]"
          style={{ color: "var(--muted)" }}
        >
          {subtitle}
        </span>
      </RevealWrapper>

      <div className="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
        {displayed.map((product, i) => (
          <RevealWrapper key={product.id} delay={(i % 4) * 60}>
            <ProductCard product={product} />
          </RevealWrapper>
        ))}
      </div>
    </section>
  );
}
