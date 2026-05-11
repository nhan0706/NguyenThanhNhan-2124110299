"use client";

import { useContext } from "react";
import { AuthContext } from "@/context/AuthProvider";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function AdminHeader() {
  const { user, setUser } = useContext(AuthContext);
  const router = useRouter();

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem("token");
    router.push("/login");
  };

  return (
    <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-lg border-b border-stone-100">
      <div className="flex items-center justify-between px-6 lg:px-8 py-3">

        {/* Left - Breadcrumb hint */}
        <div className="flex items-center gap-3">
          <Link href="/" className="text-stone-400 hover:text-amber-800 transition-colors text-xs font-medium flex items-center gap-1">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-3.5 h-3.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 0 0 3 8.25v10.5A2.25 2.25 0 0 0 5.25 21h10.5A2.25 2.25 0 0 0 18 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
            </svg>
            Xem Shop
          </Link>
        </div>

        {/* Right */}
        <div className="flex items-center gap-3">
          {/* User info */}
          <div className="flex items-center gap-2.5">
            <div className="text-right hidden sm:block">
              <p className="text-xs font-semibold text-stone-700 leading-tight">
                {user?.username || "Admin"}
              </p>
              <p className="text-[10px] text-stone-400">
                {user?.email || "admin@system.local"}
              </p>
            </div>
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-stone-700 to-stone-900 text-white flex items-center justify-center text-xs font-bold shadow-sm">
              {user?.username
                ? user.username.charAt(0).toUpperCase()
                : "A"}
            </div>
          </div>

          {/* Divider */}
          <div className="w-px h-6 bg-stone-100"></div>

          {/* Logout */}
          <button
            onClick={handleLogout}
            className="flex items-center gap-1.5 px-3 py-1.5 text-stone-400 hover:text-amber-800 hover:bg-amber-50 rounded-lg transition-all duration-200 text-xs font-medium"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0 0 13.5 3h-6a2.25 2.25 0 0 0-2.25 2.25v13.5A2.25 2.25 0 0 0 7.5 21h6a2.25 2.25 0 0 0 2.25-2.25V15m3 0 3-3m0 0-3-3m3 3H9" />
            </svg>
            <span className="hidden sm:inline">Đăng xuất</span>
          </button>
        </div>
      </div>
    </header>
  );
}