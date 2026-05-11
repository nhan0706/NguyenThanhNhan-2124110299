"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import { getTopicById, updateTopic } from "@/services/topicService";

export default function EditTopic() {
  const { id } = useParams();
  const router = useRouter();
  
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    status: "1",
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [success, setSuccess] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await getTopicById(id);
        const data = response.data || response;
        
        setFormData({
          name: data.name || "",
          description: data.description || "",
          status: String(data.status ?? "1"),
        });
      } catch (err) {
        console.error("Error fetching topic:", err);
        setErrors({ message: "Không thể tải thông tin chủ đề" });
      } finally {
        setFetching(false);
      }
    };

    if (id) fetchData();
  }, [id]);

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
    if (!formData.name) newErrors.name = "Tên chủ đề không được để trống";
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    try {
      setLoading(true);
      setErrors({});
      setSuccess("");
      
      await updateTopic(id, formData);
      setSuccess("Cập nhật chủ đề thành công!");
      
      setTimeout(() => {
        router.push("/admin/topics");
      }, 2000);
    } catch (err) {
      setErrors({
        message: err?.response?.data?.error || err?.message || "Lỗi khi cập nhật chủ đề",
      });
    } finally {
      setLoading(false);
    }
  };

  if (fetching) {
    return (
      <div className="p-8 flex items-center justify-center min-h-screen">
        <div className="w-12 h-12 border-4 border-rose-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="p-8 ">
      <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-sm border border-rose-100 p-8">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Chỉnh sửa chủ đề</h1>
          <button 
            onClick={() => router.back()}
            className="text-rose-600 hover:text-rose-800 font-medium flex items-center gap-1"
          >
            ← Quay lại
          </button>
        </div>

        {success && (
          <div className="mb-6 bg-green-50 border-l-4 border-green-500 p-4 rounded animate-fade-in">
            <p className="text-green-700 font-medium">✓ {success}</p>
          </div>
        )}

        {errors.message && (
          <div className="mb-6 bg-red-50 border-l-4 border-red-500 p-4 rounded animate-fade-in">
            <p className="text-red-700 font-medium">✕ {errors.message}</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Name */}
          <div>
            <label className="block text-sm font-semibold text-rose-900 mb-2">
              Tên chủ đề <span className="text-rose-500">*</span>
            </label>
            <input
              className={`w-full px-4 py-3 border ${errors.name ? 'border-red-400' : 'border-rose-200'} rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-500 transition`}
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Ví dụ: Cẩm nang chăm sóc hoa"
            />
            {errors.name && (
              <p className="mt-1 text-sm text-red-500">{errors.name}</p>
            )}
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-semibold text-rose-900 mb-2">
              Mô tả ngắn
            </label>
            <textarea
              className="w-full px-4 py-3 border border-rose-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-500 transition"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Mô tả về chủ đề này..."
              rows="4"
            />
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
                <span className="text-sm text-rose-800">Ẩn</span>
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
              {loading ? "Đang lưu..." : "Lưu thay đổi"}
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
