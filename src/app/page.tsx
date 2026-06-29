import AmbientLight from "@/components/layout/AmbientLight";
import Nav from "@/components/layout/Nav";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/home/Hero";
import Categories from "@/components/home/Categories";
import ProductGrid from "@/components/home/ProductGrid";
import Reviews from "@/components/home/Reviews";
import Trust from "@/components/home/Trust";
import CartDrawer from "@/components/cart/CartDrawer";
import { CartProvider } from "@/lib/cart-context";

export default function HomePage() {
  return (
    <CartProvider>
      <AmbientLight />
      <CartDrawer />
      <Nav />
      <main className="flex-1">
        <Hero />
        <Categories />
        <ProductGrid />
        <Reviews />
        <Trust />
      </main>
      <Footer />
    </CartProvider>
  );
}
