"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createPost } from "@/services/postService";
import TopicSelect from "@/components/common/TopicSelect";

export default function CreatePost() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    title: "",
    topic_id: "",
    content: "",
    status: "1",
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Simple validation
    const newErrors = {};
    if (!formData.title) newErrors.title = "Tiêu đề không được để trống";
    if (!formData.topic_id) newErrors.topic_id = "Vui lòng chọn chủ đề";
    if (!formData.content) newErrors.content = "Nội dung không được để trống";
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    try {
      setLoading(true);
      setErrors({});
      setSuccess("");
      
      await createPost(formData);
      setSuccess("Tạo bài viết thành công!");
      
      setTimeout(() => {
        router.push("/admin/posts");
      }, 2000);
    } catch (err) {
      setErrors({
        message: err?.response?.data?.error || err?.message || "Lỗi khi tạo bài viết",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 lg:p-8">
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-sm border border-rose-100 p-8">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Tạo bài viết mới</h1>
          <button 
            onClick={() => router.back()}
            className="text-rose-600 hover:text-rose-800 font-medium flex items-center gap-1"
          >
            ← Quay lại
          </button>
        </div>

        {success && (
          <div className="mb-6 bg-emerald-50 border border-emerald-200 px-4 py-3 rounded-xl flex items-center gap-2">
            <p className="text-emerald-600 font-medium text-sm">✓ {success}</p>
          </div>
        )}

        {errors.message && (
          <div className="mb-6 bg-rose-50 border border-rose-200 px-4 py-3 rounded-xl flex items-center gap-2">
            <p className="text-rose-600 font-medium text-sm">✕ {errors.message}</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Title */}
          <div>
            <label className="block text-sm font-semibold text-rose-900 mb-2">
              Tiêu đề bài viết <span className="text-rose-500">*</span>
            </label>
            <input
              className={`w-full px-4 py-3 border ${errors.title ? 'border-red-400' : 'border-rose-200'} rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-500 transition`}
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Nhập tiêu đề hấp dẫn..."
            />
            {errors.title && (
              <p className="mt-1 text-sm text-red-500">{errors.title}</p>
            )}
          </div>

          {/* Topic */}
          <div>
            <label className="block text-sm font-semibold text-rose-900 mb-2">
              Chủ đề <span className="text-rose-500">*</span>
            </label>
            <TopicSelect
              name="topic_id"
              value={formData.topic_id}
              onChange={handleChange}
            />
            {errors.topic_id && (
              <p className="mt-1 text-sm text-red-500">{errors.topic_id}</p>
            )}
          </div>

          {/* Content */}
          <div>
            <label className="block text-sm font-semibold text-rose-900 mb-2">
              Nội dung chi tiết <span className="text-rose-500">*</span>
            </label>
            <textarea
              className={`w-full px-4 py-3 border ${errors.content ? 'border-red-400' : 'border-rose-200'} rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-500 transition min-h-[400px]`}
              name="content"
              value={formData.content}
              onChange={handleChange}
              placeholder="Viết nội dung bài viết ở đây..."
              rows="12"
            />
            {errors.content && (
              <p className="mt-1 text-sm text-red-500">{errors.content}</p>
            )}
          </div>

          {/* Status */}
          <div className="flex items-center gap-4 p-4 bg-rose-50 rounded-xl border border-rose-100">
            <label className="text-sm font-semibold text-rose-900">Trạng thái:</label>
            <div className="flex gap-4">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="status"
                  value="1"
                  checked={formData.status === "1"}
                  onChange={handleChange}
                  className="w-4 h-4 text-rose-600 focus:ring-rose-500 border-rose-300"
                />
                <span className="text-sm text-rose-800">Hiển thị</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="status"
                  value="0"
                  checked={formData.status === "0"}
                  onChange={handleChange}
                  className="w-4 h-4 text-rose-600 focus:ring-rose-500 border-rose-300"
                />
                <span className="text-sm text-rose-800">Ẩn (Nháp)</span>
              </label>
            </div>
          </div>

          {/* Submit */}
          <div className="flex gap-4 pt-4">
            <button
              type="submit"
              disabled={loading}
              className="flex-1 px-8 py-4 bg-rose-600 text-white font-bold rounded-xl hover:bg-rose-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition shadow-lg shadow-rose-200"
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  Đang xử lý...
                </span>
              ) : (
                "Xuất bản bài viết"
              )}
            </button>
            <button
              type="button"
              onClick={() => router.back()}
              className="px-8 py-4 bg-white text-rose-600 font-bold rounded-xl border-2 border-rose-200 hover:bg-rose-50 transition"
            >
              Hủy bỏ
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
