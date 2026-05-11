"use client";
import { useCart } from "@/context/CartContext";

export default function CartItem({ item }) {
  const { updateQuantity, removeFromCart } = useCart();

  const handleQuantityChange = (e) => {
    const quantity = parseInt(e.target.value);
    if (quantity > 0) {
      updateQuantity(item.product_id, quantity);
    }
  };

  const handleDecrement = () => {
    if (item.quantity > 1) {
      updateQuantity(item.product_id, item.quantity - 1);
    }
  };

  const handleIncrement = () => {
    updateQuantity(item.product_id, item.quantity + 1);
  };

  return (
    <div className="flex items-center gap-4 p-4 bg-white rounded-lg border border-gray-200 hover:shadow-md transition">
      {/* Hình ảnh sản phẩm */}
      {item.product_image && (
        <img
          src={item.product_image}
          alt={item.product_name}
          className="w-20 h-20 object-cover rounded"
        />
      )}

      {/* Thông tin sản phẩm */}
      <div className="flex-1">
        <h3 className="font-semibold text-gray-800">{item.product_name}</h3>
        <p className="text-sm text-gray-500">
          Giá: {item.price.toLocaleString("vi-VN")} đ
        </p>
      </div>

      {/* Số lượng - với nút tăng/giảm */}
      <div className="flex items-center gap-2">
        <label className="text-sm text-gray-600">Số lượng:</label>
        <div className="flex items-center border border-gray-300 rounded">
          <button
            onClick={handleDecrement}
            className="px-2 py-1 text-gray-600 hover:bg-gray-100 transition"
          >
            −
          </button>
          <input
            type="number"
            value={item.quantity}
            onChange={handleQuantityChange}
            min="1"
            className="w-12 px-2 py-1 text-center border-l border-r border-gray-300"
          />
          <button
            onClick={handleIncrement}
            className="px-2 py-1 text-gray-600 hover:bg-gray-100 transition"
          >
            +
          </button>
        </div>
      </div>

      {/* Tổng tiền mục này */}
      <div className="text-right min-w-[100px]">
        <p className="font-semibold text-blue-600">
          {(item.price * item.quantity).toLocaleString("vi-VN")} đ
        </p>
      </div>

      {/* Nút xóa */}
      <button
        onClick={() => removeFromCart(item.product_id)}
        className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600 transition font-semibold"
      >
        Xóa
      </button>
    </div>
  );
}
