"use client";

import { useState, useEffect, useContext } from "react";
import { useRouter } from "next/navigation";
import { AuthContext } from "@/context/AuthProvider";
import { me, updateProfile, changePassword } from "@/services/authService";
import { uploadSingleFile } from "@/services/uploadService";
import OrderHistory from "@/components/shop/auth/OrderHistory";

export default function ProfilePage() {
  const router = useRouter();
  const { user, setUser } = useContext(AuthContext);

  const [activeTab, setActiveTab] = useState("info");
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  const [editForm, setEditForm] = useState({ fullname: "", email: "", avatar: "" });
  const [editLoading, setEditLoading] = useState(false);
  const [editMsg, setEditMsg] = useState({ type: "", text: "" });
  const [avatarPreview, setAvatarPreview] = useState("");

  const [passForm, setPassForm] = useState({ oldPass: "", newPass: "", confirmPass: "" });
  const [passLoading, setPassLoading] = useState(false);
  const [passMsg, setPassMsg] = useState({ type: "", text: "" });
  const [showOldPass, setShowOldPass] = useState(false);
  const [showNewPass, setShowNewPass] = useState(false);
  const [showConfirmPass, setShowConfirmPass] = useState(false);

  useEffect(() => {
    if (user === undefined) return;
    if (user === null) {
      router.push("/login");
      return;
    }

    const fetchProfile = async () => {
      try {
        setLoading(true);
        const data = await me();
        setProfile(data);
        setEditForm({
          fullname: data.fullname || "",
          email: data.email || "",
          avatar: data.avatar || "",
        });
        if (data.avatar) {
          setAvatarPreview(`${process.env.NEXT_PUBLIC_IMG_URL}${encodeURIComponent(data.avatar)}`);
        }
      } catch (err) {
        console.error("Lỗi tải profile:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [user, router]);

  const handleAvatarChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setAvatarPreview(URL.createObjectURL(file));

    try {
      const res = await uploadSingleFile(file);
      const fileUrl = res.file || res.filename || res.image || res;
      const filename = typeof fileUrl === "string" && fileUrl.includes("/")
        ? fileUrl.split("/").pop()
        : (fileUrl.filename || fileUrl.image || fileUrl);
      setEditForm((prev) => ({ ...prev, avatar: filename }));
    } catch (err) {
      setEditMsg({ type: "error", text: "Tải ảnh lên thất bại" });
    }
  };

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    setEditMsg({ type: "", text: "" });

    try {
      setEditLoading(true);
      await updateProfile({
        fullname: editForm.fullname,
        email: editForm.email,
        avatar: editForm.avatar,
      });

      const updatedUser = { ...user, fullname: editForm.fullname, email: editForm.email, avatar: editForm.avatar };
      setUser(updatedUser);

      const freshData = await me();
      setProfile(freshData);
      setEditMsg({ type: "success", text: "Cập nhật thông tin thành công" });
    } catch (err) {
      setEditMsg({ type: "error", text: err.message || "Cập nhật thất bại" });
    } finally {
      setEditLoading(false);
    }
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    setPassMsg({ type: "", text: "" });

    if (passForm.newPass !== passForm.confirmPass) {
      setPassMsg({ type: "error", text: "Xác nhận mật khẩu không khớp" });
      return;
    }

    try {
      setPassLoading(true);
      await changePassword({ oldPass: passForm.oldPass, newPass: passForm.newPass });
      setPassMsg({ type: "success", text: "Đổi mật khẩu thành công" });
      setPassForm({ oldPass: "", newPass: "", confirmPass: "" });
    } catch (err) {
      setPassMsg({ type: "error", text: err.message || "Đổi mật khẩu thất bại" });
    } finally {
      setPassLoading(false);
    }
  };

  if (user === undefined || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[var(--color-bg-warm)]">
        <div className="flex flex-col items-center gap-4">
          <div className="spinner-premium"></div>
          <p className="text-sm text-gray-400 font-medium animate-pulse">Đang tải hồ sơ...</p>
        </div>
      </div>
    );
  }

  const menuItems = [
    { id: "info", label: "Thông tin" },
    { id: "edit", label: "Chỉnh sửa" },
    { id: "password", label: "Mật khẩu" },
    { id: "orders", label: "Đơn hàng" },
  ];

  return (
    <div className="min-h-screen bg-[var(--color-bg-warm)] bg-pattern">
      <div className="max-w-6xl mx-auto py-10 lg:py-14 px-4 lg:px-8">
        
        {/* Header Section */}
        <div className="mb-10 animate-fade-in-up">
          <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-2" style={{ fontFamily: 'var(--font-heading)' }}>
            Hồ sơ của bạn
          </h1>
          <p className="text-sm text-gray-400">
            Quản lý thông tin cá nhân và bảo mật tài khoản
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-6 lg:gap-8">
          
          {/* Left Sidebar */}
          <div className="lg:w-[260px] flex-shrink-0 animate-slide-in-left">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100/80 p-6 lg:sticky lg:top-28">
              {/* Avatar & Name */}
              <div className="text-center mb-6 pb-6 border-b border-gray-50">
                <div className="w-20 h-20 rounded-2xl overflow-hidden border-2 border-rose-100 bg-rose-50 mx-auto mb-3 shadow-sm">
                  {profile?.avatar ? (
                    <img
                      src={`${process.env.NEXT_PUBLIC_IMG_URL}${encodeURIComponent(profile.avatar)}`}
                      alt="Profile"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-rose-400 to-pink-500">
                      <span className="text-white text-2xl font-bold">
                        {(profile?.username || "U").charAt(0).toUpperCase()}
                      </span>
                    </div>
                  )}
                </div>
                <h2 className="text-base font-bold text-gray-800">
                  {profile?.fullname || profile?.username}
                </h2>
                <p className="text-[10px] text-rose-400 font-bold uppercase tracking-[0.15em] mt-0.5">
                  {profile?.user_type}
                </p>
              </div>

              {/* Navigation */}
              <nav className="flex flex-col gap-1">
                {menuItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`text-left px-3.5 py-2.5 rounded-xl font-medium transition-all duration-300 text-sm ${
                      activeTab === item.id
                        ? "bg-gray-900 text-white shadow-md"
                        : "text-gray-500 hover:bg-rose-50 hover:text-rose-600"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </nav>
            </div>
          </div>

          {/* Right Content */}
          <div className="flex-1 min-w-0">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100/80 p-6 lg:p-8 min-h-[500px]">
              
              {/* Tab: Info */}
              {activeTab === "info" && (
                <div className="animate-fade-in-up">
                  <h3 className="text-xl font-bold text-gray-900 mb-8" style={{ fontFamily: 'var(--font-heading)' }}>
                    Thông tin chi tiết
                  </h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {[
                      { label: "Mã thành viên", value: `#${profile?.user_id}` },
                      { label: "Tên đăng nhập", value: profile?.username },
                      { label: "Họ và tên", value: profile?.fullname || "Chưa thiết lập" },
                      { label: "Email", value: profile?.email || "Chưa thiết lập" },
                    ].map((field, i) => (
                      <div key={i} className="bg-gray-50/50 rounded-xl p-4 border border-gray-100/50">
                        <label className="block text-[10px] font-bold text-gray-300 uppercase tracking-[0.15em] mb-1.5">{field.label}</label>
                        <span className="text-sm font-medium text-gray-700">{field.value}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-8 pt-6 border-t border-gray-50 flex gap-3">
                    <button 
                      onClick={() => setActiveTab("edit")} 
                      className="bg-gray-900 hover:bg-rose-600 text-white font-semibold px-6 py-2.5 rounded-xl transition-all duration-300 text-sm active:scale-95"
                    >
                      Chỉnh sửa hồ sơ
                    </button>
                    <button 
                      onClick={() => setActiveTab("password")} 
                      className="border border-gray-200 hover:border-rose-200 text-gray-600 hover:text-rose-600 font-semibold px-6 py-2.5 rounded-xl transition-all duration-300 text-sm"
                    >
                      Đổi mật khẩu
                    </button>
                  </div>
                </div>
              )}

              {/* Tab: Edit */}
              {activeTab === "edit" && (
                <div className="animate-fade-in-up">
                  <h3 className="text-xl font-bold text-gray-900 mb-8" style={{ fontFamily: 'var(--font-heading)' }}>
                    Cập nhật hồ sơ
                  </h3>
                  
                  <form onSubmit={handleUpdateProfile} className="space-y-5 max-w-lg">
                    {/* Avatar Upload */}
                    <div className="flex items-center gap-5 mb-6">
                      <div className="w-20 h-20 rounded-2xl overflow-hidden border-2 border-gray-100 bg-gray-50 flex-shrink-0">
                        {avatarPreview ? (
                          <img src={avatarPreview} className="w-full h-full object-cover" />
                        ) : (
                          <div className="w-full h-full bg-gradient-to-br from-rose-400 to-pink-500 flex items-center justify-center">
                            <span className="text-white text-2xl font-bold">
                              {(profile?.username || "U").charAt(0).toUpperCase()}
                            </span>
                          </div>
                        )}
                      </div>
                      <label className="cursor-pointer">
                        <span className="inline-flex items-center gap-1.5 px-4 py-2 border border-gray-200 hover:border-rose-200 text-gray-600 hover:text-rose-600 rounded-xl text-xs font-semibold transition-all duration-300">
                          Thay đổi ảnh
                        </span>
                        <input type="file" className="hidden" onChange={handleAvatarChange} accept="image/*" />
                      </label>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-gray-400 uppercase tracking-[0.15em] mb-2">Họ và tên</label>
                      <input 
                        type="text" 
                        value={editForm.fullname}
                        onChange={(e) => setEditForm({...editForm, fullname: e.target.value})}
                        className="input-premium"
                        placeholder="Họ và tên đầy đủ"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-400 uppercase tracking-[0.15em] mb-2">Email</label>
                      <input 
                        type="email" 
                        value={editForm.email}
                        onChange={(e) => setEditForm({...editForm, email: e.target.value})}
                        className="input-premium"
                        placeholder="Email đặt bàn/liên hệ"
                      />
                    </div>

                    {editMsg.text && (
                      <div className={`p-4 rounded-xl text-sm font-medium flex items-center gap-2 ${
                        editMsg.type === "success" 
                          ? "bg-emerald-50 border border-emerald-200 text-emerald-600" 
                          : "bg-rose-50 border border-rose-200 text-rose-600"
                      }`}>
                        {editMsg.type === "success" ? "✓" : "✕"} {editMsg.text}
                      </div>
                    )}

                    <button 
                      type="submit" 
                      disabled={editLoading}
                      className="w-full py-3.5 bg-gray-900 hover:bg-rose-600 disabled:bg-gray-300 text-white font-semibold rounded-xl transition-all duration-300 active:scale-[0.98] disabled:cursor-not-allowed text-sm"
                    >
                      {editLoading ? (
                        <span className="flex items-center justify-center gap-2">
                          <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                          Đang lưu...
                        </span>
                      ) : "Lưu thông tin"}
                    </button>
                  </form>
                </div>
              )}

              {/* Tab: Password */}
              {activeTab === "password" && (
                <div className="animate-fade-in-up">
                  <h3 className="text-xl font-bold text-gray-900 mb-8" style={{ fontFamily: 'var(--font-heading)' }}>
                    Bảo mật tài khoản
                  </h3>
                  
                  <form onSubmit={handleChangePassword} className="space-y-5 max-w-lg">
                    {[
                      { label: "Mật khẩu hiện tại", key: "oldPass", show: showOldPass, setShow: setShowOldPass },
                      { label: "Mật khẩu mới", key: "newPass", show: showNewPass, setShow: setShowNewPass },
                      { label: "Xác nhận mật khẩu mới", key: "confirmPass", show: showConfirmPass, setShow: setShowConfirmPass },
                    ].map((field) => (
                      <div key={field.key}>
                        <label className="block text-xs font-bold text-gray-400 uppercase tracking-[0.15em] mb-2">{field.label}</label>
                        <div className="relative">
                          <input 
                            type={field.show ? "text" : "password"}
                            value={passForm[field.key]}
                            onChange={(e) => setPassForm({...passForm, [field.key]: e.target.value})}
                            className="input-premium pr-12"
                          />
                          <button 
                            type="button" 
                            onClick={() => field.setShow(!field.show)} 
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors text-[10px] font-bold uppercase tracking-wider"
                          >
                            {field.show ? "Ẩn" : "Hiện"}
                          </button>
                        </div>
                      </div>
                    ))}

                    {passMsg.text && (
                      <div className={`p-4 rounded-xl text-sm font-medium flex items-center gap-2 ${
                        passMsg.type === "success" 
                          ? "bg-emerald-50 border border-emerald-200 text-emerald-600" 
                          : "bg-rose-50 border border-rose-200 text-rose-600"
                      }`}>
                        {passMsg.type === "success" ? "✓" : "✕"} {passMsg.text}
                      </div>
                    )}

                    <button 
                      type="submit" 
                      disabled={passLoading}
                      className="w-full py-3.5 bg-gray-900 hover:bg-rose-600 disabled:bg-gray-300 text-white font-semibold rounded-xl transition-all duration-300 active:scale-[0.98] disabled:cursor-not-allowed text-sm"
                    >
                      {passLoading ? (
                        <span className="flex items-center justify-center gap-2">
                          <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                          Đang cập nhật...
                        </span>
                      ) : "Cập nhật mật khẩu"}
                    </button>
                  </form>
                </div>
              )}

              {/* Tab: Orders */}
              {activeTab === "orders" && (
                <div className="animate-fade-in-up">
                  <h3 className="text-xl font-bold text-gray-900 mb-8" style={{ fontFamily: 'var(--font-heading)' }}>
                    Lịch sử đơn hàng
                  </h3>
                  <OrderHistory userId={profile?.user_id} />
                </div>
              )}

            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
