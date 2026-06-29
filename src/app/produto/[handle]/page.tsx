import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { getProductByHandle, getRelatedProducts, getAllProductHandles } from "@/lib/store";
import AmbientLight from "@/components/layout/AmbientLight";
import Nav from "@/components/layout/Nav";
import Footer from "@/components/layout/Footer";
import ProductCard from "@/components/product/ProductCard";
import RevealWrapper from "@/components/ui/RevealWrapper";
import AddToCartButton from "@/components/product/AddToCartButton";
import ImageGallery from "@/components/product/ImageGallery";
import CartDrawer from "@/components/cart/CartDrawer";
import { CartProvider } from "@/lib/cart-context";

interface Props {
  params: Promise<{ handle: string }>;
}

export async function generateStaticParams() {
  const handles = await getAllProductHandles();
  return handles.map((handle) => ({ handle }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { handle } = await params;
  const product = await getProductByHandle(handle);
  if (!product) return {};
  return {
    title: `${product.title} — Hackit`,
    description: product.hook,
  };
}

export default async function ProductPage({ params }: Props) {
  const { handle } = await params;
  const product = await getProductByHandle(handle);
  if (!product) notFound();

  const related = await getRelatedProducts(product);

  return (
    <CartProvider>
      <AmbientLight />
      <CartDrawer />
      <Nav />
      <main className="flex-1">
        {/* Product detail */}
        <section
          className="mx-auto w-full max-w-[1180px] px-5"
          style={{ paddingTop: "clamp(34px,6vw,60px)", paddingBottom: "clamp(40px,6vw,70px)" }}
        >
          {/* Breadcrumb */}
          <nav
            className="mb-8 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[.12em]"
            style={{ color: "var(--muted)" }}
            aria-label="Breadcrumb"
          >
            <Link href="/" className="transition-colors hover:text-[var(--ink)]">Início</Link>
            <span aria-hidden>/</span>
            <Link
              href={`/categoria/${product.categorySlug}`}
              className="transition-colors hover:text-[var(--ink)]"
            >
              {product.category}
            </Link>
            <span aria-hidden>/</span>
            <span style={{ color: "var(--ink)" }}>{product.title}</span>
          </nav>

          <div className="grid gap-10 md:grid-cols-[1.1fr_.9fr]">
            {/* Image gallery */}
            <RevealWrapper>
              <ImageGallery images={product.images} title={product.title} />
            </RevealWrapper>

            {/* Info */}
            <RevealWrapper delay={80}>
              <div className="flex flex-col gap-6">
                {/* Category tag */}
                <Link
                  href={`/categoria/${product.categorySlug}`}
                  className="product-cat-tag inline-block self-start rounded-full border px-3 py-1 font-mono text-[11px] uppercase tracking-[.1em] transition-[border-color] duration-200"
                >
                  {product.category}
                </Link>

                {/* Hook */}
                <p className="text-[17px]" style={{ color: "var(--muted)" }}>
                  {product.hook}
                </p>

                {/* Title */}
                <h1
                  className="font-display font-extrabold leading-tight tracking-tight"
                  style={{
                    fontSize: "clamp(28px,4vw,44px)",
                    letterSpacing: "-.025em",
                    textWrap: "balance",
                  }}
                >
                  {product.title}
                </h1>

                {/* Price */}
                <div className="flex items-baseline gap-3">
                  <span
                    className="font-mono text-[28px] font-bold"
                    style={{ color: "var(--gold)" }}
                  >
                    {product.price}€
                  </span>
                  {product.compareAtPrice && (
                    <span
                      className="font-mono text-[18px] line-through"
                      style={{ color: "var(--muted)" }}
                    >
                      {product.compareAtPrice}€
                    </span>
                  )}
                </div>

                {/* Description */}
                <p
                  className="max-w-[50ch] text-[15px] leading-relaxed"
                  style={{ color: "var(--muted)" }}
                >
                  {product.description}
                </p>

                {/* CTA */}
                <AddToCartButton product={product} />

                {/* Trust micro-copy */}
                <div
                  className="flex flex-wrap gap-4 font-mono text-[11px] uppercase tracking-[.1em]"
                  style={{ color: "var(--muted)" }}
                >
                  <span>✓ Envio com seguimento</span>
                  <span>✓ Pagamento seguro</span>
                  <span>✓ Apoio no mesmo dia</span>
                </div>
              </div>
            </RevealWrapper>
          </div>
        </section>

        {/* Related products */}
        {related.length > 0 && (
          <section
            className="mx-auto w-full max-w-[1180px] px-5"
            style={{ paddingBottom: "clamp(60px,8vw,100px)" }}
            aria-label="Produtos relacionados"
          >
            <RevealWrapper className="mb-8">
              <h2
                className="font-display font-extrabold leading-none tracking-tight"
                style={{ fontSize: "clamp(22px,2.8vw,32px)", letterSpacing: "-.02em" }}
              >
                Outros em {product.category}.
              </h2>
            </RevealWrapper>

            <div className="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
              {related.map((p, i) => (
                <RevealWrapper key={p.id} delay={i * 60}>
                  <ProductCard product={p} />
                </RevealWrapper>
              ))}
            </div>
          </section>
        )}
      </main>
      <Footer />
    </CartProvider>
  );
}
