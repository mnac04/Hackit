import { getCategories } from "@/lib/store";
import RevealWrapper from "@/components/ui/RevealWrapper";
import CategoryCard from "./CategoryCard";

export default async function Categories() {
  const categories = await getCategories();
  return (
    <section
      id="categorias"
      className="mx-auto w-full max-w-[1180px] px-5"
      style={{ paddingTop: "clamp(10px,2vw,24px)", paddingBottom: "clamp(40px,6vw,70px)" }}
      aria-label="Categorias"
    >
      <RevealWrapper className="mb-8 flex items-end justify-between gap-5">
        <h2
          className="font-display font-extrabold leading-none tracking-tight"
          style={{ fontSize: "clamp(26px,3.4vw,40px)", letterSpacing: "-.025em", textWrap: "balance" }}
        >
          Escolhe o teu canto.
        </h2>
        <span className="font-mono text-[12px] uppercase tracking-[.14em]" style={{ color: "var(--muted)" }}>
          {categories.length} categorias
        </span>
      </RevealWrapper>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
        {categories.map((cat, i) => (
          <RevealWrapper key={cat.id} delay={i * 60}>
            <CategoryCard cat={cat} index={i} />
          </RevealWrapper>
        ))}
      </div>
    </section>
  );
}
