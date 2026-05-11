"use client";

import { useState, useContext } from "react";
import { validateLogin } from "@/utils/validators";
import { login } from "@/services/authService";
import { useRouter } from "next/navigation";
import { AuthContext } from "@/context/AuthProvider";
import Link from "next/link";

export default function LoginForm() {
  const router = useRouter();
  const { setUser } = useContext(AuthContext);

  const [username, setUsername] = useState("");
  const [pass, setPass] = useState("");
  const [showPass, setShowPass] = useState(false);

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    setErrors({});
    setSuccess("");

    // ---- Validate đúng theo CSDL (username + pass) ----
    const validateErrors = validateLogin({
      username,
      pass, // đúng tên pass
    });

    if (Object.keys(validateErrors).length > 0) {
      setErrors(validateErrors);
      return;
    }

    try {
      setLoading(true);

      // ---- Gọi API ----
      // database là "pass" → ta gửi pass
      const res = await login({ username, pass });

      // ---- Lưu user vào Context ----
      const userData = res.user || res;
      setUser(userData);

      // ---- Lưu token nếu cần ----
      if (res.token) {
        localStorage.setItem("token", res.token);
      }

      setSuccess("Đăng nhập thành công!");

      // ---- Chuyển trang ----
      // Nếu là admin → vào /admin
      if (userData.user_type === "admin") {
        router.push("/admin/products");
      }
      // Nếu là user → vào /shop
      else {
        router.push("/");
      }
    } catch (err) {
      setErrors({
        message:
          err.response?.data?.error ||
          "Lỗi đăng nhập! Vui lòng kiểm tra lại tài khoản hoặc mật khẩu.",
      });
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
          placeholder="Nhập tên đăng nhập"
          className="input-premium"
        />
        {errors.username && (
          <p className="text-amber-700 text-xs mt-1.5 font-medium">{errors.username}</p>
        )}
      </div>

      {/* Password */}
      <div className="mb-5">
        <label className="block text-xs font-bold text-stone-400 uppercase tracking-[0.15em] mb-2">Mật khẩu</label>
        <div className="relative">
          <input
            type={showPass ? "text" : "password"}
            value={pass}
            onChange={(e) => setPass(e.target.value)}
            placeholder="Nhập mật khẩu"
            className="input-premium pr-12"
          />
          <button 
            type="button" 
            onClick={() => setShowPass(!showPass)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600 transition-colors"
          >
            {showPass ? (
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4.5 h-4.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223A10.477 10.477 0 0 0 1.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.451 10.451 0 0 1 12 4.5c4.756 0 8.773 3.162 10.065 7.498a10.522 10.522 0 0 1-4.293 5.774M6.228 6.228 3 3m3.228 3.228 3.65 3.65m7.894 7.894L21 21m-3.228-3.228-3.65-3.65m0 0a3 3 0 1 0-4.243-4.243m4.242 4.242L9.88 9.88" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4.5 h-4.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
              </svg>
            )}
          </button>
        </div>
        {errors.pass && (
          <p className="text-amber-700 text-xs mt-1.5 font-medium">{errors.pass}</p>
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
        ) : "Đăng nhập"}
      </button>

      {/* Success Message */}
      {success && (
        <div className="bg-emerald-50 border border-emerald-200 text-emerald-600 px-4 py-3 rounded-xl mt-4 font-medium text-sm text-center">
          ✓ {success}
        </div>
      )}

      {/* Link to Register */}
      <p className="text-center text-sm text-stone-400 mt-6">
        Chưa có tài khoản?{" "}
        <Link href="/register" className="text-amber-700 hover:text-amber-800 font-semibold transition-colors">
          Đăng ký ngay
        </Link>
      </p>
    </form>
  );
}