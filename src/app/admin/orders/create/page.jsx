"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { validateOrder } from "@/utils/validators";
import { createOrder } from "@/services/orderService";

export default function CreateOrder() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    customer_name: "",
    phone: "",
    address: "",
    email: "",
    note: "",
    total: "",
    status: "1",
    trash: 0,
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    let newValue = value;

    if (type === "checkbox") {
      newValue = checked ? 1 : 0;
    } else if (type === "number") {
      newValue = value === "" ? "" : Number(value);
    }

    setFormData((prev) => ({
      ...prev,
      [name]: newValue,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validateErrors = validateOrder(formData);
    setErrors(validateErrors);

    if (Object.keys(validateErrors).length > 0) return;

    try {
      setLoading(true);
      setSuccess("");
      
      const payload = { ...formData };

      await createOrder(payload);
      setSuccess("Tạo đơn hàng thành công!");
      
      setTimeout(() => {
        router.push("/admin/orders");
      }, 1500);
    } catch (err) {
      setErrors({
        message: err?.response?.data?.error || err?.message || "Lỗi khi tạo đơn hàng",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 lg:p-8">
      <div className="max-w-4xl mx-auto bg-white rounded-2xl border border-gray-100 p-6 lg:p-8">
        <h1 className="text-2xl font-bold text-gray-900 tracking-tight mb-6">Tạo đơn hàng mới</h1>

        {success && (
          <div className="bg-green-50 border-l-4 border-green-500 p-4 mb-6 rounded">
            <p className="text-emerald-600 font-medium text-sm">✓ {success}</p>
          </div>
        )}

        {errors.message && (
          <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-6 rounded">
            <p className="text-rose-600 font-medium text-sm">✕ {errors.message}</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase tracking-[0.1em] mb-2">
                Tên khách hàng *
              </label>
              <input
                className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-700 placeholder:text-gray-300 focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-rose-300 transition-all duration-200"
                name="customer_name"
                value={formData.customer_name}
                onChange={handleChange}
                placeholder="Nhập tên khách hàng"
              />
              {errors.customer_name && (
                <p className="text-red-500 text-sm mt-1">{errors.customer_name}</p>
              )}
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase tracking-[0.1em] mb-2">
                Số điện thoại *
              </label>
              <input
                className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-700 placeholder:text-gray-300 focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-rose-300 transition-all duration-200"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Nhập số điện thoại"
              />
              {errors.phone && (
                <p className="text-red-500 text-sm mt-1">{errors.phone}</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase tracking-[0.1em] mb-2">
                Email *
              </label>
              <input
                className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-700 placeholder:text-gray-300 focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-rose-300 transition-all duration-200"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Nhập email"
              />
              {errors.email && (
                <p className="text-red-500 text-sm mt-1">{errors.email}</p>
              )}
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase tracking-[0.1em] mb-2">
                Tổng tiền *
              </label>
              <input
                className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-700 placeholder:text-gray-300 focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-rose-300 transition-all duration-200"
                name="total"
                type="number"
                value={formData.total}
                onChange={handleChange}
                placeholder="0"
              />
              {errors.total && (
                <p className="text-red-500 text-sm mt-1">{errors.total}</p>
              )}
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-400 uppercase tracking-[0.1em] mb-2">
              Địa chỉ *
            </label>
            <input
              className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-700 placeholder:text-gray-300 focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-rose-300 transition-all duration-200"
              name="address"
              value={formData.address}
              onChange={handleChange}
              placeholder="Nhập địa chỉ giao hàng"
            />
            {errors.address && (
              <p className="text-red-500 text-sm mt-1">{errors.address}</p>
            )}
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-400 uppercase tracking-[0.1em] mb-2">
              Ghi chú
            </label>
            <textarea
              className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-700 placeholder:text-gray-300 focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-rose-300 transition-all duration-200"
              name="note"
              value={formData.note}
              onChange={handleChange}
              placeholder="Nhập ghi chú đơn hàng"
              rows="3"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-400 uppercase tracking-[0.1em] mb-2">
              Trạng thái
            </label>
            <select
              className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-700 placeholder:text-gray-300 focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-rose-300 transition-all duration-200"
              name="status"
              value={formData.status}
              onChange={handleChange}
            >
              <option value="0">Chờ xử lý</option>
              <option value="1">Đang giao</option>
              <option value="2">Hoàn thành</option>
              <option value="3">Đã hủy</option>
            </select>
          </div>

          <div className="flex gap-4 pt-4 border-t">
            <button
              type="button"
              onClick={() => router.push("/admin/orders")}
              className="px-6 py-2 bg-rose-100 text-rose-800 font-medium rounded-md hover:bg-rose-200 transition"
            >
              Hủy
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-6 py-2.5 bg-gray-900 hover:bg-rose-600 text-white font-semibold rounded-xl disabled:bg-rose-400 transition"
            >
              {loading ? "Đang xử lý..." : "Tạo đơn hàng"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
