"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { validateBrand } from "@/utils/validators";
import { createBrand } from "@/services/brandService";

export default function CreateBrand() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    brand_name: "",
    alias: "",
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

    const validateErrors = validateBrand(formData);
    setErrors(validateErrors);

    if (Object.keys(validateErrors).length > 0) return;

    try {
      setLoading(true);
      setSuccess("");
      
      const payload = { ...formData };

      await createBrand(payload);
      setSuccess("Tạo thương hiệu thành công!");
      
      setTimeout(() => {
        router.push("/admin/brands");
      }, 1500);
    } catch (err) {
      setErrors({
        message: err?.response?.data?.error || err?.message || "Lỗi khi tạo thương hiệu",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 lg:p-8">
      <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-md p-6">
        <h1 className="text-2xl font-bold text-gray-900 tracking-tight mb-6">Tạo thương hiệu mới</h1>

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
          <div>
            <label className="block text-xs font-bold text-gray-400 uppercase tracking-[0.1em] mb-2">
              Tên thương hiệu *
            </label>
            <input
              className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-700 placeholder:text-gray-300 focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-rose-300 transition-all duration-200"
              name="brand_name"
              value={formData.brand_name}
              onChange={handleChange}
              placeholder="Nhập tên thương hiệu"
            />
            {errors.brand_name && (
              <p className="text-red-500 text-sm mt-1">{errors.brand_name}</p>
            )}
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-400 uppercase tracking-[0.1em] mb-2">
              Alias *
            </label>
            <input
              className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-700 placeholder:text-gray-300 focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-rose-300 transition-all duration-200"
              name="alias"
              value={formData.alias}
              onChange={handleChange}
              placeholder="Nhập alias"
            />
            {errors.alias && (
              <p className="text-red-500 text-sm mt-1">{errors.alias}</p>
            )}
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
              <option value="1">Hiển thị</option>
              <option value="0">Ẩn</option>
            </select>
          </div>

          <div className="flex gap-4 pt-4 border-t">
            <button
              type="button"
              onClick={() => router.push("/admin/brands")}
              className="px-6 py-2 bg-rose-100 text-rose-800 font-medium rounded-md hover:bg-rose-200 transition"
            >
              Hủy
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-6 py-2.5 bg-gray-900 hover:bg-rose-600 text-white font-semibold rounded-xl disabled:bg-rose-400 transition"
            >
              {loading ? "Đang xử lý..." : "Tạo thương hiệu"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
