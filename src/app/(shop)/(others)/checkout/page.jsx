"use client";
import { useState, useContext, useEffect } from "react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { AuthContext } from "@/context/AuthProvider";
import { createOrder } from "@/services/orderService";
import { validateCheckout } from "@/utils/validators";

export default function CheckoutPage() {
  const { cart, total } = useCart();
  const { user } = useContext(AuthContext);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const [formData, setFormData] = useState({
    user_id: "",
    customer_name: "",
    address: "",
    phone: "",
    email: "",
    total: 0,
    note: "",
    status: 1,
  });

  // Load user + total
  useEffect(() => {
    if (user) {
      setFormData((prev) => ({
        ...prev,
        user_id: Number(user.id || user.user_id || 0),
        customer_name: user.username || "",
        email: user.email || "",
        phone: user.phone || "",
        total: total,
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        total: total,
      }));
    }
  }, [user, total]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const validationError = validateCheckout({
      user,
      formData,
      cart,
    });

    if (validationError) {
      setError(validationError);
      setLoading(false);
      return;
    }

    try {
      const orderData = {
        order: formData,
        detail: cart,
      };

      const res = await createOrder(orderData);
      console.log("Đặt hàng thành công:", res);

      setSuccess(true);

      localStorage.removeItem("cart");

      setTimeout(() => {
        window.location.href = "/";
      }, 2000);

    } catch (err) {
      console.error(err);
      setError(
        err.response?.data?.message ||
        "Lỗi khi tạo đơn hàng. Vui lòng thử lại!"
      );
    } finally {
      setLoading(false);
    }
  };

  // Loading

  if (user === undefined) {
    return (
      <div className="min-h-screen flex items-center justify-center text-lg">
        Đang tải...
      </div>
    );
  }

  if (cart.length === 0 && !success) {
    return (
      <div className="min-h-screen bg-gray-50 py-10 px-4">
        <div className="max-w-4xl mx-auto text-center py-12 bg-white rounded-lg border border-gray-200">
          <p className="text-gray-500 text-lg mb-4">
            Giỏ hàng trống, không thể thanh toán
          </p>

          <Link
            href="/products"
            className="inline-block px-6 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition"
          >
            Quay lại mua sắm
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-900 mb-10">
          Thanh Toán
        </h1>

        {success && (
          <div className="mb-6 p-4 bg-green-100 border border-green-400 text-green-700 rounded">
            ✓ Đơn hàng đã được tạo thành công! Đang chuyển hướng...
          </div>
        )}

        {error && (
          <div className="mb-6 p-4 bg-red-100 border border-red-400 text-red-700 rounded">
            ✗ {error}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* FORM */}
          <div className="lg:col-span-2">
            <form
              onSubmit={handleSubmit}
              className="bg-white p-6 rounded-lg shadow-md"
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                Thông tin giao hàng
              </h2>

              <div className="space-y-4">
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">
                    Họ và tên *
                  </label>
                  <input
                    type="text"
                    name="customer_name"
                    value={formData.customer_name}
                    onChange={handleChange}
                    placeholder="Nhập họ và tên"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Nhập email"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-2">
                    Số điện thoại *
                  </label>
                  <input
                    type="text"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Nhập số điện thoại"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-2">
                    Địa chỉ giao hàng *
                  </label>
                  <textarea
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    rows="3"
                    placeholder="Nhập địa chỉ giao hàng"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-2">
                    Ghi chú
                  </label>
                  <textarea
                    name="note"
                    value={formData.note}
                    onChange={handleChange}
                    rows="3"
                    placeholder="Thêm ghi chú"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full mt-6 px-4 py-3 bg-pink-600 hover:bg-pink-700 text-white font-semibold rounded-lg transition disabled:opacity-50"
              >
                {loading ? "Đang xử lý..." : "Xác nhận đơn hàng ✓"}
              </button>
            </form>
          </div>

          {/* SUMMARY */}
          <div>
            <div className="bg-white p-6 rounded-lg shadow-md sticky top-20">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                Tóm tắt đơn hàng
              </h2>

              <div className="space-y-3 mb-4 pb-4 border-b border-gray-200 max-h-64 overflow-y-auto">
                {cart.map((item) => (
                  <div
                    key={item.product_id}
                    className="flex justify-between text-gray-700"
                  >
                    <div>
                      <p className="font-medium text-sm">
                        {item.product_name}
                      </p>
                      <p className="text-xs text-gray-500">
                        x{item.quantity}
                      </p>
                    </div>

                    <span className="font-semibold">
                      {(item.price * item.quantity).toLocaleString("vi-VN")} đ
                    </span>
                  </div>
                ))}
              </div>

              <div className="space-y-2 pb-4 border-b border-gray-200">
                <div className="flex justify-between text-gray-700">
                  <span>Tạm tính:</span>
                  <span>{total.toLocaleString("vi-VN")} đ</span>
                </div>

                <div className="flex justify-between text-gray-700">
                  <span>Phí vận chuyển:</span>
                  <span className="text-green-500 font-semibold">
                    Miễn phí
                  </span>
                </div>
              </div>

              <div className="flex justify-between text-2xl font-bold text-pink-600 mt-4">
                <span>Tổng cộng:</span>
                <span>{total.toLocaleString("vi-VN")} đ</span>
              </div>

              <Link
                href="/cart"
                className="text-pink-600 hover:underline text-center block mt-4"
              >
                ← Quay lại giỏ hàng
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}