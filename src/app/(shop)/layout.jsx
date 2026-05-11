import Header from "@/components/shop/Header";
import Footer from "@/components/shop/Footer";
import { CartProvider } from "@/context/CartContext";
import { WishlistProvider } from "@/context/WishlistContext";

export default function ShopLayout({ children }) {
  return (
    <WishlistProvider>
      <CartProvider>
        <div className="min-h-screen flex flex-col">
          {/* Header */}
          <Header />

          {/* Nội dung trang */}
          <main className="flex-1">
            {children}
          </main>

          {/* Footer luôn nằm dưới */}
          <Footer />
        </div>
      </CartProvider>
    </WishlistProvider>
  );
}