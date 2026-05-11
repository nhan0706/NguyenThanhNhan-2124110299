"use client";
import CartItem from "@/components/shop/cart/CartItem";
import { useCart } from "@/context/CartContext";
import Link from "next/link";

export default function CartPage() {
  const { cart, total } = useCart();

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-900 mb-10">🛒 Giỏ Hàng</h1>

        {cart.length === 0 ? (
          /* Giỏ trống */
          <div className="text-center py-12 bg-white rounded-lg border border-gray-200">
            <p className="text-gray-500 text-lg mb-4">Giỏ hàng của bạn trống 🌸</p>
            <Link
              href="/products"
              className="inline-block px-6 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition"
            >
              Tiếp tục mua sắm
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Danh sách sản phẩm */}
            <div className="lg:col-span-2">
              <div className="space-y-4">
                {cart.map((item) => (
                  <CartItem key={item.product_id} item={item} />
                ))}
              </div>
            </div>

            {/* Tóm tắt đơn hàng */}
            <div className="lg:col-span-1">
              <div className="bg-white p-6 rounded-lg border border-gray-200 sticky top-20 shadow-md">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                  Chi tiết đơn hàng
                </h2>

                <div className="space-y-3 mb-4 pb-4 border-b border-gray-200">
                  <div className="flex justify-between text-gray-700">
                    <span>Tạm tính:</span>
                    <span className="font-semibold">
                      {total.toLocaleString("vi-VN")} đ
                    </span>
                  </div>
                  <div className="flex justify-between text-gray-700">
                    <span>Phí vận chuyển:</span>
                    <span className="text-green-500 font-semibold">Miễn phí</span>
                  </div>
                </div>

                <div className="flex justify-between text-2xl font-bold text-pink-600 mb-6">
                  <span>Tổng cộng:</span>
                  <span>{total.toLocaleString("vi-VN")} đ</span>
                </div>

                <Link
                  href="/checkout"
                  className="w-full block text-center px-4 py-3 bg-pink-600 text-white font-semibold rounded hover:bg-pink-700 transition mb-3"
                >
                  Tiến hành thanh toán 💳
                </Link>

                <Link
                  href="/products"
                  className="w-full block text-center px-4 py-2 border-2 border-pink-600 text-pink-600 rounded hover:bg-pink-50 transition font-semibold"
                >
                  Tiếp tục mua sắm
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}