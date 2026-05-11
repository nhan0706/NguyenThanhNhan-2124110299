"use client";

import React, { useContext } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AuthContext } from "@/context/AuthProvider";

export default function Userinfo() {
  const { user, setUser } = useContext(AuthContext);
  const router = useRouter();

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem("token");
    router.push("/");
  };

  return (
    <div className="flex items-center gap-2 lg:gap-3">
      {!user ? (
        // CHƯA ĐĂNG NHẬP
        <div className="flex items-center gap-2">
          <Link
            href="/login"
            className="
              px-4 py-2 rounded-xl
              text-stone-600 
              hover:text-amber-800 hover:bg-amber-50
              transition-all duration-300
              font-medium text-sm
              hidden sm:inline-flex items-center gap-1.5
            "
          >
            Đăng nhập
          </Link>
          <Link
            href="/register"
            className="
              px-4 py-2 rounded-xl
              bg-gradient-to-r from-amber-700 to-stone-800
              hover:from-amber-800 hover:to-black
              text-white shadow-sm
              hover:shadow-md hover:shadow-amber-200/50
              transition-all duration-300
              font-semibold text-sm
              active:scale-95
            "
          >
            Đăng ký
          </Link>
        </div>
      ) : (
        // ĐÃ ĐĂNG NHẬP
        <div className="flex items-center gap-2 lg:gap-3">
          <Link
            href="/profile"
            className="
              group flex items-center gap-2
              px-3 py-1.5 rounded-xl
              hover:bg-amber-50
              transition-all duration-300
            "
          >
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-amber-600 to-stone-800 flex items-center justify-center shadow-sm">
              <span className="text-white text-xs font-bold">
                {(user.username || "U").charAt(0).toUpperCase()}
              </span>
            </div>
            <div className="hidden lg:block">
              <p className="text-xs font-semibold text-stone-700 leading-tight">
                {user.username || "User"}
              </p>
              <p className="text-[10px] text-amber-700 font-medium">
                Xem hồ sơ
              </p>
            </div>
          </Link>

          <button
            onClick={handleLogout}
            className="
              p-2 rounded-xl
              text-stone-400 hover:text-amber-800
              hover:bg-amber-50
              transition-all duration-300
            "
            title="Đăng xuất"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4.5 h-4.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0 0 13.5 3h-6a2.25 2.25 0 0 0-2.25 2.25v13.5A2.25 2.25 0 0 0 7.5 21h6a2.25 2.25 0 0 0 2.25-2.25V15m3 0 3-3m0 0-3-3m3 3H9" />
            </svg>
          </button>
        </div>
      )}
    </div>
  );
}
