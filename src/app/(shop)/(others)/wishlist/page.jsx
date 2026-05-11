"use client";
import Link from "next/link";
import { useWishlist } from "@/context/WishlistContext";
import ProductCard from "@/components/shop/product/ProductCard";

export default function WishlistPage() {
  const { wishlist, clearWishlist } = useWishlist();

  return (
    <div className="min-h-[60vh] bg-gray-50 py-10 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Danh sách Yêu thích</h1>
          {wishlist.length > 0 && (
            <button
              onClick={clearWishlist}
              className="text-rose-500 hover:text-rose-700 text-sm font-medium underline"
            >
              Xóa tất cả
            </button>
          )}
        </div>

        {wishlist.length === 0 ? (
          <div className="bg-white rounded-lg shadow-sm p-12 text-center">
            <div className="text-6xl mb-4">❤️</div>
            <h2 className="text-xl font-medium text-gray-700 mb-2">Bạn chưa có sản phẩm yêu thích nào</h2>
            <p className="text-gray-500 mb-6">Hãy thêm những sản phẩm bạn yêu thích vào danh sách này nhé!</p>
            <Link
              href="/products"
              className="inline-block px-6 py-3 bg-rose-500 text-white rounded-lg hover:bg-rose-600 transition shadow-sm font-medium"
            >
              Tiếp tục mua sắm
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {wishlist.map((product) => (
              <ProductCard key={product.product_id || product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
