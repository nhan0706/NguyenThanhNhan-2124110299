"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import { getContactById, updateContact } from "@/services/contactService";

export default function ViewContact() {
  const router = useRouter();
  const params = useParams();
  const id = params.id;

  const [contact, setContact] = useState(null);
  const [formData, setFormData] = useState({
    status: "1", // Giả sử 1 là mới, 2 là đã xử lý
    reply_content: ""
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);
  const [success, setSuccess] = useState("");

  useEffect(() => {
    if (id) {
      const fetchContact = async () => {
        try {
          const res = await getContactById(id);
          const data = res.data || res;
          setContact(data);
          setFormData({
            status: data.status !== undefined ? String(data.status) : "1",
            reply_content: data.reply_content || ""
          });
        } catch (err) {
          setErrors({
            message: "Không thể tải thông tin đặt bàn",
          });
        } finally {
          setInitialLoading(false);
        }
      };
      fetchContact();
    }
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

    try {
      setLoading(true);
      setSuccess("");

      const payload = {
        email: contact.email,
        title: contact.title,
        content: contact.content,
        ...formData 
      };
      await updateContact(id, payload);
      setSuccess("Cập nhật trạng thái đặt bàn thành công!");

    } catch (err) {
      setErrors({
        message: err?.response?.data?.error || err?.message || "Lỗi khi cập nhật yêu cầu",
      });
    } finally {
      setLoading(false);
    }
  };

  if (initialLoading) {
    return (
      <div className="p-8 flex justify-center">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-rose-500"></div>
      </div>
    );
  }

  return (
    <div className="p-8 ">
      <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-sm shadow-rose-100/50 border border-rose-100 p-8 relative overflow-hidden">
        {/* Trang trí góc */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-rose-100/50 rounded-bl-full -z-10"></div>

        <div className="flex justify-between items-center mb-8 border-b border-rose-50 pb-4">
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Chi tiết đặt bàn</h1>
          <button
            type="button"
            onClick={() => router.push("/admin/contacts")}
            className="px-4 py-2 bg-rose-50 text-rose-700 font-bold rounded-lg hover:bg-rose-100 transition shadow-sm shadow-rose-100/50"
          >
            ← Quay lại
          </button>
        </div>

        {success && (
          <div className="bg-emerald-50 border-l-4 border-emerald-500 p-4 mb-6 rounded-lg shadow-sm shadow-rose-100/50">
            <p className="text-emerald-700 font-bold">✓ {success}</p>
          </div>
        )}

        {errors.message && (
          <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-6 rounded-lg shadow-sm shadow-rose-100/50">
            <p className="text-red-700 font-bold">✕ {errors.message}</p>
          </div>
        )}

        {contact ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            <div className="space-y-6">
              <div>
                <h3 className="text-sm font-bold text-rose-400 uppercase tracking-wider mb-1">Email người gửi</h3>
                <a href={`mailto:${contact.email}`} className="text-lg font-semibold text-rose-600 hover:text-rose-800 transition">
                  {contact.email || "Không có email"}
                </a>
              </div>
              
              <div>
                <h3 className="text-sm font-bold text-rose-400 uppercase tracking-wider mb-1">Ngày gửi</h3>
                <p className="text-sm font-semibold text-gray-700">
                  {contact.created_at ? new Date(contact.created_at).toLocaleString('vi-VN') : "Không có thông tin"}
                </p>
              </div>
            </div>

            <div className="space-y-6 bg-rose-50/50 p-6 rounded-2xl border border-rose-100/50">
              <div>
                <h3 className="text-sm font-bold text-rose-400 uppercase tracking-wider mb-2">Tiêu đề</h3>
                <p className="text-lg font-bold text-gray-900">{contact.title || "Không có tiêu đề"}</p>
              </div>

              <div>
                <h3 className="text-sm font-bold text-rose-400 uppercase tracking-wider mb-2">Nội dung tin nhắn</h3>
                <div className="bg-white p-4 rounded-xl shadow-sm shadow-rose-100/50 border border-gray-100 min-h-[100px] whitespace-pre-wrap text-rose-800">
                  {contact.content || contact.message || "Không có nội dung"}
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="text-center py-10 text-rose-500">Không tìm thấy dữ liệu đặt bàn.</div>
        )}

        <hr className="border-rose-100 my-8" />

        <form onSubmit={handleSubmit} className="space-y-6 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm shadow-rose-100/50">
          <h2 className="text-lg font-bold text-gray-900 mb-4">Xử lý đặt bàn</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-bold text-rose-800 mb-2">
                Trạng thái xử lý
              </label>
              <select
                className="w-full px-4 py-3 border border-rose-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-500 font-medium text-rose-800 bg-rose-50/30"
                name="status"
                value={formData.status}
                onChange={handleChange}
              >
                <option value="1">Chưa xử lý (Mới)</option>
                <option value="2">Đang xử lý</option>
                <option value="0">Đã xử lý xong</option>
              </select>
            </div>

            <div className="flex items-end">
              <button
                type="submit"
                disabled={loading}
                className="w-full px-6 py-3 bg-gradient-to-r from-rose-500 to-pink-600 text-white font-bold rounded-xl hover:from-rose-600 hover:to-pink-700 disabled:opacity-50 transition shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
              >
                {loading ? "Đang lưu..." : "Cập nhật trạng thái"}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
