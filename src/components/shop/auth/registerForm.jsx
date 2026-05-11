"use client";

import { useState } from "react";
import { validateRegister } from "@/utils/validators";
import { register } from "@/services/authService";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function RegisterForm() {
  const router = useRouter();

  // INPUTS
  const [username, setUsername] = useState("");
  const [fullname, setFullname] = useState("");
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [confirm_password, setConfirm_password] = useState("");

  // STATE xử lý submit
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    // --- BƯỚC 4: VALIDATION ---
    const validateErrors = validateRegister({
      username,
      fullname,
      email,
      pass,
      confirm_password,
    });

    setErrors(validateErrors);

    if (Object.keys(validateErrors).length > 0) {
      return; // Có lỗi thì không gửi API
    }

    // --- BƯỚC 5: GỌI API REGISTER ---
    try {
      setLoading(true);

      const data = {
  username,
  fullname: fullname,
  email,
  pass: pass,
};
      console.log("Sending data:", data);
      const res = await register(data);

      setSuccess("Đăng ký thành công!");

      // --- Redirect ---
      setTimeout(() => {
        router.push("/login");
      }, 1500);

    } catch (err) {
      console.error("Register error:", err);
      const errorMessage = err?.data?.error || err?.message || "Lỗi đăng ký!";
      setErrors({ message: errorMessage });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form 
      onSubmit={handleSubmit}
      className="bg-white rounded-2xl shadow-sm border border-stone-100/80 p-7 lg:p-8"
    >
      {/* Username */}
      <div className="mb-4">
        <label className="block text-xs font-bold text-stone-400 uppercase tracking-[0.15em] mb-2">Tên đăng nhập</label>
        <input
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="Chọn tên đăng nhập"
          className="input-premium"
        />
        {errors.username && <p className="text-amber-700 text-xs mt-1.5 font-medium">{errors.username}</p>}
      </div>

      {/* Full Name */}
      <div className="mb-4">
        <label className="block text-xs font-bold text-stone-400 uppercase tracking-[0.15em] mb-2">Họ tên</label>
        <input
          value={fullname}
          onChange={(e) => setFullname(e.target.value)}
          placeholder="Nhập họ và tên"
          className="input-premium"
        />
        {errors.fullname && <p className="text-amber-700 text-xs mt-1.5 font-medium">{errors.fullname}</p>}
      </div>

      {/* Email */}
      <div className="mb-4">
        <label className="block text-xs font-bold text-stone-400 uppercase tracking-[0.15em] mb-2">Email</label>
        <input
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="your@email.com"
          className="input-premium"
        />
        {errors.email && <p className="text-amber-700 text-xs mt-1.5 font-medium">{errors.email}</p>}
      </div>

      {/* Password */}
      <div className="mb-4">
        <label className="block text-xs font-bold text-stone-400 uppercase tracking-[0.15em] mb-2">Mật khẩu</label>
        <input
          type="password"
          value={pass}
          onChange={(e) => setPass(e.target.value)}
          placeholder="Tối thiểu 6 ký tự"
          className="input-premium"
        />
        {errors.pass && <p className="text-amber-700 text-xs mt-1.5 font-medium">{errors.pass}</p>}
      </div>

      {/* Confirm Password */}
      <div className="mb-5">
        <label className="block text-xs font-bold text-stone-400 uppercase tracking-[0.15em] mb-2">Xác nhận mật khẩu</label>
        <input
          type="password"
          value={confirm_password}
          onChange={(e) => setConfirm_password(e.target.value)}
          placeholder="Nhập lại mật khẩu"
          className="input-premium"
        />
        {errors.confirm_password && (
          <p className="text-amber-700 text-xs mt-1.5 font-medium">{errors.confirm_password}</p>
        )}
      </div>

      {/* Error Message */}
      {errors.message && (
        <div className="bg-amber-50 border border-amber-200 text-amber-800 px-4 py-3 rounded-xl mb-4 font-medium text-sm flex items-center gap-2">
          <svg className="w-4 h-4 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
          </svg>
          {errors.message}
        </div>
      )}

      {/* Submit Button */}
      <button 
        type="submit" 
        disabled={loading}
        className="w-full bg-stone-900 hover:bg-amber-800 disabled:bg-stone-300 text-white font-semibold py-3.5 px-4 rounded-xl transition-all duration-300 active:scale-[0.98] disabled:cursor-not-allowed text-sm"
      >
        {loading ? (
          <span className="flex items-center justify-center gap-2">
            <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
            Đang xử lý...
          </span>
        ) : "Tạo tài khoản"}
      </button>

      {/* Success Message */}
      {success && (
        <div className="bg-emerald-50 border border-emerald-200 text-emerald-600 px-4 py-3 rounded-xl mt-4 font-medium text-sm text-center">
          ✓ {success}
        </div>
      )}

      {/* Link to Login */}
      <p className="text-center text-sm text-stone-400 mt-6">
        Đã có tài khoản?{" "}
        <Link href="/login" className="text-amber-700 hover:text-amber-800 font-semibold transition-colors">
          Đăng nhập
        </Link>
      </p>
    </form>
  );
}