"use client";

import { useState } from "react";
import { validateProduct } from "@/utils/validators";
import { createProduct } from "@/services/productService";
import CategorySelect from "@/components/common/CategorySelect";
import BrandSelect from "@/components/common/BrandSelect";
import UploadSingleFile from "@/components/admin/UploadSingleFile";

export default function CreateProduct() {
  const [formData, setFormData] = useState({
    product_name: "",
    alias: "",
    cat_id: "",
    brand_id: "",
    detail: "",
    price: "",
    sale_price: "",
    image: null,
    launch_date: "",
    tag: "",
    summary: "",
    status: "1",
    trash: 0,
    view: 50,
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");

  const handleUploadSuccess = (fileName) => {
    setFormData((prev) => ({
      ...prev,
      image: fileName
    }));
  };

  // ===========================
  // HANDLE CHANGE
  // ===========================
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

  // ===========================
  // HANDLE SUBMIT
  // ===========================
  const handleSubmit = async (e) => {
    e.preventDefault();


    const validateErrors = validateProduct(formData);
    setErrors(validateErrors);


    if (Object.keys(validateErrors).length > 0) return;

    // 2. Gọi API
    try {
      setLoading(true);
      setSuccess("");

      const res = await createProduct(formData);

      setSuccess("Tạo sản phẩm thành công!");
      console.log(res);
    } catch (err) {
      // Theo hướng dẫn: setErrors({ message: e.data.error })
      setErrors({
        message: err?.response?.data?.error || err?.message || "Lỗi khi tạo sản phẩm",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 lg:p-8">
      <div className="max-w-4xl mx-auto bg-white rounded-2xl border border-gray-100 p-6 lg:p-8">
        <h1 className="text-2xl font-bold text-gray-900 tracking-tight mb-6">Tạo sản phẩm mới</h1>

        {/* SUCCESS MESSAGE */}
        {success && (
          <p style={{ color: "green" }} className="mb-4">
            {success}
          </p>
        )}

        {/* ERROR MESSAGE */}
        {errors.message && (
          <p style={{ color: "red" }} className="mb-4">
            {errors.message}
          </p>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* ROW 1: Product Name + Alias */}
          <div className="grid grid-cols-2 gap-4">
            {/* PRODUCT NAME */}
            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase tracking-[0.1em] mb-2">
                Tên sản phẩm *
              </label>
              <input
                className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-700 placeholder:text-gray-300 focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-rose-300 transition-all duration-200"
                name="product_name"
                value={formData.product_name}
                onChange={handleChange}
                placeholder="Nhập tên sản phẩm"
              />
              {errors.product_name && (
                <p style={{ color: "red" }}>{errors.product_name}</p>
              )}
            </div>

            {/* ALIAS */}
            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase tracking-[0.1em] mb-2">
                Alias *
              </label>
              <input
                className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-700 placeholder:text-gray-300 focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-rose-300 transition-all duration-200"
                name="alias"
                value={formData.alias}
                onChange={handleChange}
                placeholder="Nhập alias (slug)"
              />
              {errors.alias && (
                <p style={{ color: "red" }}>{errors.alias}</p>
              )}
            </div>
          </div>

          {/* ROW 2: Category + Brand */}
          <div className="grid grid-cols-2 gap-4">
            {/* CAT ID */}
            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase tracking-[0.1em] mb-2">
                Danh mục *
              </label>
              <CategorySelect
                name="cat_id"
                value={formData.cat_id}
                onChange={handleChange}
              />
              {errors.cat_id && (
                <p style={{ color: "red" }}>{errors.cat_id}</p>
              )}
            </div>

            {/* BRAND ID */}
            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase tracking-[0.1em] mb-2">
                Thương hiệu *
              </label>
              <BrandSelect
                name="brand_id"
                value={formData.brand_id}
                onChange={handleChange}
              />
              {errors.brand_id && (
                <p style={{ color: "red" }}>{errors.brand_id}</p>
              )}
            </div>
          </div>

          {/* ROW 3: Price + Sale Price */}
          <div className="grid grid-cols-2 gap-4">
            {/* PRICE */}
            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase tracking-[0.1em] mb-2">
                Giá *
              </label>
              <input
                className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-700 placeholder:text-gray-300 focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-rose-300 transition-all duration-200"
                type="number"
                name="price"
                value={formData.price}
                onChange={handleChange}
                placeholder="0"
              />
              {errors.price && (
                <p style={{ color: "red" }}>{errors.price}</p>
              )}
            </div>

            {/* SALE PRICE */}
            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase tracking-[0.1em] mb-2">
                Giá khuyến mãi
              </label>
              <input
                className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-700 placeholder:text-gray-300 focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-rose-300 transition-all duration-200"
                type="number"
                name="sale_price"
                value={formData.sale_price}
                onChange={handleChange}
                placeholder="0"
              />
            </div>
          </div>

          {/* IMAGE */}
          <div>
            <label className="block text-xs font-bold text-gray-400 uppercase tracking-[0.1em] mb-2">
              Ảnh sản phẩm
            </label>
            <UploadSingleFile onUploadSuccess={handleUploadSuccess} />
            {formData.image && (
              <p className="mt-2 text-sm text-green-600">
                File đã chọn: {formData.image}
              </p>
            )}
          </div>

          {/* SUMMARY */}
          <div>
            <label className="block text-xs font-bold text-gray-400 uppercase tracking-[0.1em] mb-2">
              Tóm tắt
            </label>
            <textarea
              className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-700 placeholder:text-gray-300 focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-rose-300 transition-all duration-200"
              name="summary"
              value={formData.summary}
              onChange={handleChange}
              placeholder="Nhập tóm tắt sản phẩm"
              rows="3"
            />
          </div>

          {/* DETAIL */}
          <div>
            <label className="block text-xs font-bold text-gray-400 uppercase tracking-[0.1em] mb-2">
              Chi tiết
            </label>
            <textarea
              className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-700 placeholder:text-gray-300 focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-rose-300 transition-all duration-200"
              name="detail"
              value={formData.detail}
              onChange={handleChange}
              placeholder="Nhập chi tiết sản phẩm"
              rows="4"
            />
          </div>

          {/* ROW 4: Launch Date + Tag */}
          <div className="grid grid-cols-2 gap-4">
            {/* LAUNCH DATE */}
            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase tracking-[0.1em] mb-2">
                Ngày ra mắt *
              </label>
              <input
                className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-700 placeholder:text-gray-300 focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-rose-300 transition-all duration-200"
                type="datetime-local"
                name="launch_date"
                value={formData.launch_date}
                onChange={handleChange}
              />
              {errors.launch_date && (
                <p style={{ color: "red" }}>{errors.launch_date}</p>
              )}
            </div>

            {/* TAG */}
            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase tracking-[0.1em] mb-2">
                Tag *
              </label>
              <input
                className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-700 placeholder:text-gray-300 focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-rose-300 transition-all duration-200"
                name="tag"
                value={formData.tag}
                onChange={handleChange}
                placeholder="tag1, tag2, tag3"
              />
              {errors.tag && (
                <p style={{ color: "red" }}>{errors.tag}</p>
              )}
            </div>
          </div>

          {/* STATUS */}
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

          {/* SUBMIT */}
          <div className="flex gap-4">
            <button
              type="submit"
              disabled={loading}
              className="px-6 py-2.5 bg-gray-900 hover:bg-rose-600 text-white font-semibold rounded-xl disabled:bg-gray-200 disabled:text-gray-400 disabled:cursor-not-allowed transition-all duration-200 text-sm active:scale-95"
            >
              {loading ? "Đang xử lý..." : "Tạo sản phẩm"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}