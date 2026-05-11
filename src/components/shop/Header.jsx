"use client";
import { useState } from "react";
import Link from "next/link";
import Menu from "./Menu";
import { shopMenu } from "@/data/menu";
import Userinfo from "./auth/Userinfo";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";

export default function Header() {
  const { totalItems } = useCart();
  const { totalItems: wishlistTotal } = useWishlist();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="w-full sticky top-0 z-50">
      {/* Top bar */}
      <div className="bg-gradient-to-r from-stone-800 via-stone-700 to-stone-800 text-white text-center py-1.5 text-xs font-medium tracking-wider">
        ☕ Miễn phí vận chuyển cho đơn hàng từ 200.000đ ☕
      </div>

      {/* Main header */}
      <div className="glass border-b border-stone-200/20 shadow-sm">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-3 flex items-center justify-between gap-4">

          {/* Logo */}
          <Link href="/" className="flex-shrink-0 group">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-800 to-stone-900 flex items-center justify-center shadow-md group-hover:shadow-lg transition-shadow duration-300">
                <span className="text-white text-xl">☕</span>
              </div>
              <div>
                <h1 className="text-lg lg:text-xl font-bold bg-gradient-to-r from-amber-900 to-stone-800 bg-clip-text text-transparent tracking-tight leading-tight" style={{ fontFamily: 'var(--font-heading)' }}>
                  Nhân Coffee
                </h1>
                <p className="text-[10px] text-amber-700 font-medium tracking-widest uppercase -mt-0.5 hidden lg:block">Coffee & Bakery</p>
              </div>
            </div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:block">
            <Menu items={shopMenu} />
          </div>

          {/* Right Section */}
          <div className="flex items-center gap-3 lg:gap-5">
            <Userinfo />

            <div className="flex items-center gap-1 lg:gap-3 pl-3 lg:pl-5 border-l border-stone-200">
              {/* Wishlist */}
              <Link
                href="/wishlist"
                className="group relative flex items-center justify-center w-10 h-10 rounded-xl hover:bg-stone-100 transition-all duration-300"
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-stone-400 group-hover:text-amber-800 group-hover:scale-110 transition-all duration-300">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
                </svg>
                {wishlistTotal > 0 && (
                  <span className="absolute -top-1 -right-1 w-4.5 h-4.5 min-w-[18px] bg-gradient-to-r from-amber-700 to-stone-800 text-white text-[10px] font-bold rounded-full flex items-center justify-center shadow-md">
                    {wishlistTotal}
                  </span>
                )}
              </Link>

              {/* Cart */}
              <Link
                href="/cart"
                className="group relative flex items-center gap-2 bg-gradient-to-r from-amber-800 to-stone-900 hover:from-amber-900 hover:to-black text-white px-4 py-2 rounded-xl transition-all duration-300 hover:shadow-lg hover:shadow-amber-200/50 active:scale-95"
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor" className="w-4.5 h-4.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007ZM8.625 10.5a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm7.5 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
                </svg>
                <span className="text-sm font-bold hidden lg:inline">Giỏ hàng</span>
                {totalItems > 0 && (
                  <span className="bg-white text-stone-800 text-[10px] font-extrabold min-w-[18px] h-[18px] rounded-full flex items-center justify-center">
                    {totalItems}
                  </span>
                )}
              </Link>
            </div>

            {/* Mobile menu button */}
            <button
              className="md:hidden flex items-center justify-center w-10 h-10 rounded-xl hover:bg-stone-100 transition-colors"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-stone-800">
                {mobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-stone-100 bg-white/95 backdrop-blur-lg px-4 py-4 animate-fade-in">
            <Menu items={shopMenu} mobile onItemClick={() => setMobileMenuOpen(false)} />
          </div>
        )}
      </div>
    </header>
  );
}