import type { Metadata } from "next";
import { getProducts } from "@/lib/store";
import AmbientLight from "@/components/layout/AmbientLight";
import Nav from "@/components/layout/Nav";
import Footer from "@/components/layout/Footer";
import CartDrawer from "@/components/cart/CartDrawer";
import SearchClient from "@/components/search/SearchClient";
import { CartProvider } from "@/lib/cart-context";

export const metadata: Metadata = {
  title: "Pesquisar — Hackit",
  description: "Procura entre todos os produtos virais da Hackit.",
};

export default async function SearchPage() {
  const products = await getProducts();

  return (
    <CartProvider>
      <AmbientLight />
      <CartDrawer />
      <Nav />
      <main className="flex-1">
        <section
          className="mx-auto w-full max-w-[1180px] px-5"
          style={{ paddingTop: "clamp(34px,6vw,56px)", paddingBottom: "clamp(60px,8vw,100px)" }}
        >
          <h1
            className="mb-7 font-display font-extrabold leading-none tracking-tight"
            style={{ fontSize: "clamp(32px,5vw,52px)", letterSpacing: "-.03em" }}
          >
            Procurar
          </h1>
          <SearchClient products={products} />
        </section>
      </main>
      <Footer />
    </CartProvider>
  );
}
