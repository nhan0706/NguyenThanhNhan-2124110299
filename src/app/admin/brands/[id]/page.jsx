"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import { validateBrand } from "@/utils/validators";
import { getBrandById, updateBrand } from "@/services/brandService";

export default function EditBrand() {
  const router = useRouter();
  const params = useParams();
  const id = params.id;

  const [formData, setFormData] = useState({
    brand_name: "",
    alias: "",
    status: "1",
    trash: 0,
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);
  const [success, setSuccess] = useState("");

  useEffect(() => {
    if (id) {
      const fetchBrand = async () => {
        try {
          const res = await getBrandById(id);
          const data = res.data || res;
          setFormData({
            brand_name: data.brand_name || "",
            alias: data.alias || "",
            status: data.status !== undefined ? String(data.status) : "1",
            trash: data.trash || 0,
          });
        } catch (err) {
          setErrors({
            message: "Không thể tải thông tin thương hiệu",
          });
        } finally {
          setInitialLoading(false);
        }
      };
      fetchBrand();
    }
  }, [id]);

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

      await updateBrand(id, payload);
      setSuccess("Cập nhật thương hiệu thành công!");
      
      setTimeout(() => {
        router.push("/admin/brands");
      }, 1500);
    } catch (err) {
      setErrors({
        message: err?.response?.data?.error || err?.message || "Lỗi khi cập nhật thương hiệu",
      });
    } finally {
      setLoading(false);
    }
  };

  if (initialLoading) {
    return (
      <div className="p-8 flex justify-center">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-rose-600"></div>
      </div>
    );
  }

  return (
    <div className="p-8 ">
      <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-md p-6">
        <h1 className="text-2xl font-bold text-gray-900 tracking-tight mb-6">Sửa thương hiệu</h1>

        {success && (
          <div className="bg-green-50 border-l-4 border-green-500 p-4 mb-6 rounded">
            <p className="text-green-700 font-medium">✓ {success}</p>
          </div>
        )}

        {errors.message && (
          <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-6 rounded">
            <p className="text-red-700 font-medium">✕ {errors.message}</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-xs font-bold text-gray-400 uppercase tracking-[0.1em] mb-2">
              Tên thương hiệu *
            </label>
            <input
              className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-700 placeholder:text-gray-300 focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-rose-300 transition-all duration-200"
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
              className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-700 placeholder:text-gray-300 focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-rose-300 transition-all duration-200"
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
              className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-700 placeholder:text-gray-300 focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-rose-300 transition-all duration-200"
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
              {loading ? "Đang xử lý..." : "Cập nhật thương hiệu"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
