import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { categories as mockCategories } from "@/lib/data";
import { getCategoryBySlug, getProductsByCategory } from "@/lib/store";
import AmbientLight from "@/components/layout/AmbientLight";
import Nav from "@/components/layout/Nav";
import Footer from "@/components/layout/Footer";
import ProductCard from "@/components/product/ProductCard";
import RevealWrapper from "@/components/ui/RevealWrapper";
import CartDrawer from "@/components/cart/CartDrawer";
import { CartProvider } from "@/lib/cart-context";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return mockCategories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const cat = await getCategoryBySlug(slug);
  if (!cat) return {};
  return {
    title: `${cat.name} — Hackit`,
    description: cat.description,
  };
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;
  const category = await getCategoryBySlug(slug);
  if (!category) notFound();

  const categoryProducts = await getProductsByCategory(slug);

  return (
    <CartProvider>
      <AmbientLight />
      <CartDrawer />
      <Nav />
      <main className="flex-1">
        {/* Header */}
        <section
          className="mx-auto w-full max-w-[1180px] px-5"
          style={{ paddingTop: "clamp(34px,6vw,60px)", paddingBottom: "clamp(24px,4vw,40px)" }}
        >
          <RevealWrapper>
            <p
              className="mb-3 font-mono text-[12px] uppercase tracking-[.14em]"
              style={{ color: "var(--gold)" }}
            >
              Categoria
            </p>
            <h1
              className="font-display font-extrabold leading-none tracking-tight"
              style={{
                fontSize: "clamp(40px,7vw,72px)",
                letterSpacing: "-.03em",
                textWrap: "balance",
              }}
            >
              {category.name}
            </h1>
            {category.description && (
              <p
                className="mt-4 max-w-[42ch] text-[17px]"
                style={{ color: "var(--muted)" }}
              >
                {category.description}
              </p>
            )}
          </RevealWrapper>
        </section>

        {/* Products */}
        <section
          className="mx-auto w-full max-w-[1180px] px-5"
          style={{ paddingBottom: "clamp(60px,8vw,100px)" }}
          aria-label={`Produtos de ${category.name}`}
        >
          {categoryProducts.length === 0 ? (
            <RevealWrapper>
              <div
                className="glass flex flex-col items-center justify-center rounded-3xl py-24 text-center"
              >
                <p
                  className="font-display text-[22px] font-bold"
                >
                  Em breve.
                </p>
                <p
                  className="mt-3 text-[15px]"
                  style={{ color: "var(--muted)" }}
                >
                  Estamos a selecionar os melhores produtos para esta categoria.
                </p>
              </div>
            </RevealWrapper>
          ) : (
            <div className="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
              {categoryProducts.map((product, i) => (
                <RevealWrapper key={product.id} delay={(i % 4) * 60}>
                  <ProductCard product={product} />
                </RevealWrapper>
              ))}
            </div>
          )}
        </section>
      </main>
      <Footer />
    </CartProvider>
  );
}
