"use client";

import { useState } from "react";
import { createContact } from "@/services/contactService";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    email: "",
    title: "",
    content: "",
    status: 1 // Gửi đi mặc định là chưa xử lý
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");

    if (!formData.email || !formData.content) {
      setError("Vui lòng điền đầy đủ Email và Nội dung.");
      setLoading(false);
      return;
    }

    try {
      await createContact(formData);
      setSuccess("Gửi yêu cầu đặt bàn thành công! Chúng tôi sẽ phản hồi bạn sớm nhất.");
      setFormData({
        email: "",
        title: "",
        content: "",
        status: 1
      });
    } catch (err) {
      setError(err?.response?.data?.error || "Gửi yêu cầu thất bại. Vui lòng thử lại sau.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[var(--color-bg-warm)] bg-pattern py-12 lg:py-20 px-4">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12 animate-fade-in-up">
          <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-3" style={{ fontFamily: 'var(--font-heading)' }}>
            Đặt bàn trực tuyến
          </h1>
          <p className="text-gray-400 text-sm max-w-md mx-auto">
            Chúng tôi luôn sẵn sàng lắng nghe và hỗ trợ bạn. Hãy gửi tin nhắn cho chúng tôi!
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 lg:gap-8">
          {/* Info Column */}
          <div className="lg:col-span-2 animate-fade-in-up animation-delay-100">
            <div className="relative overflow-hidden bg-gradient-to-br from-[#1a1a2e] via-[#2d1b3d] to-[#4a1942] rounded-2xl p-7 lg:p-8 text-white h-full flex flex-col justify-between">
              {/* Decorative */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-rose-500/10 rounded-full blur-2xl"></div>
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-pink-500/10 rounded-full blur-2xl"></div>

              <div className="relative z-10">
                <h2 className="text-xl font-bold mb-2" style={{ fontFamily: 'var(--font-heading)' }}>Kết nối</h2>
                <p className="text-white/50 text-sm mb-8 leading-relaxed">
                  Gửi cho chúng tôi câu hỏi hoặc yêu cầu đặt bàn. Chúng tôi phản hồi trong vòng 24 giờ.
                </p>
                
                <div className="space-y-5">
                  {[
                    { icon: "📍", label: "Địa chỉ", value: "123 Hoa Hồng, Q.1, TP.HCM" },
                    { icon: "📞", label: "Điện thoại", value: "0909 999 999" },
                    { icon: "📧", label: "Email", value: "hello@nhancoffee.com" },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-3.5">
                      <div className="w-10 h-10 rounded-xl bg-white/8 backdrop-blur-sm flex items-center justify-center border border-white/10 flex-shrink-0">
                        <span className="text-lg">{item.icon}</span>
                      </div>
                      <div>
                        <p className="text-[10px] font-bold text-white/30 uppercase tracking-[0.15em]">{item.label}</p>
                        <p className="text-sm text-white/80 font-medium">{item.value}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="relative z-10 mt-8 pt-5 border-t border-white/8">
                <p className="text-xs text-white/30 font-medium">⏱ Mở cửa: 7:00 – 22:00 mỗi ngày</p>
              </div>
            </div>
          </div>

          {/* Form Column */}
          <div className="lg:col-span-3 animate-fade-in-up animation-delay-200">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100/80 p-7 lg:p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-6" style={{ fontFamily: 'var(--font-heading)' }}>Thông tin đặt bàn</h3>
              
              {success && (
                <div className="bg-emerald-50 border border-emerald-200 p-4 mb-5 rounded-xl flex items-center gap-2 animate-fade-in">
                  <span className="text-emerald-500 font-bold">✓</span>
                  <p className="text-emerald-600 font-medium text-sm">{success}</p>
                </div>
              )}

              {error && (
                <div className="bg-rose-50 border border-rose-200 p-4 mb-5 rounded-xl flex items-center gap-2 animate-fade-in">
                  <svg className="w-4 h-4 text-rose-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                  </svg>
                  <p className="text-rose-600 font-medium text-sm">{error}</p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase tracking-[0.15em] mb-2">Email *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="your@email.com"
                    className="input-premium"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase tracking-[0.15em] mb-2">Tiêu đề</label>
                  <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    placeholder="Ví dụ: Đặt bàn tiệc sinh nhật 10 người"
                    className="input-premium"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase tracking-[0.15em] mb-2">Nội dung *</label>
                  <textarea
                    name="content"
                    value={formData.content}
                    onChange={handleChange}
                    rows="4"
                    placeholder="Bạn cần hỗ trợ điều gì?"
                    className="input-premium resize-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-gray-900 hover:bg-rose-600 disabled:bg-gray-300 text-white font-semibold py-3.5 rounded-xl transition-all duration-300 active:scale-[0.98] disabled:cursor-not-allowed text-sm mt-2"
                >
                  {loading ? (
                    <span className="flex items-center justify-center gap-2">
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                      Đang gửi...
                    </span>
                  ) : (
                    "Gửi yêu cầu"
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}