import Link from "next/link";

export default function Footer() {
  return (
    <footer className="relative bg-gradient-to-br from-[#2C1B10] via-[#3D2B1F] to-[#5C4033] text-white overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-amber-500/40 to-transparent"></div>
      <div className="absolute top-20 right-10 w-64 h-64 bg-amber-500/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-10 left-10 w-48 h-48 bg-stone-500/5 rounded-full blur-3xl"></div>

      <div className="max-w-[1400px] mx-auto px-4 lg:px-8 pt-16 pb-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">

          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-700 to-amber-900 flex items-center justify-center">
                <span className="text-white text-xl">☕</span>
              </div>
              <div>
                <h3 className="text-lg font-bold tracking-tight" style={{ fontFamily: 'var(--font-heading)' }}>Nhân Coffee</h3>
                <p className="text-[10px] text-amber-300/70 tracking-widest uppercase">Coffee & Bakery</p>
              </div>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed mt-3">
              Mang đến những tách cà phê thơm ngon, đánh thức mọi giác quan của bạn mỗi ngày.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs font-bold text-amber-300 uppercase tracking-[0.2em] mb-5">Liên kết</h4>
            <div className="flex flex-col gap-3">
              {[
                { label: "Trang chủ", href: "/" },
                { label: "Thực đơn", href: "/products" },
                { label: "Tin tức", href: "/posts" },
                { label: "Đặt bàn", href: "/contact" },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-gray-400 hover:text-amber-300 transition-colors duration-300 hover:translate-x-1 transform inline-block"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Policies */}
          <div>
            <h4 className="text-xs font-bold text-amber-300 uppercase tracking-[0.2em] mb-5">Chính sách</h4>
            <div className="flex flex-col gap-3">
              {["Chính sách giao hàng", "Đổi trả hoàn tiền", "Bảo mật thông tin", "Điều khoản dịch vụ"].map((item) => (
                <span
                  key={item}
                  className="text-sm text-gray-400 hover:text-amber-300 transition-colors duration-300 cursor-pointer hover:translate-x-1 transform inline-block"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-xs font-bold text-amber-300 uppercase tracking-[0.2em] mb-5">Thông tin liên hệ</h4>
            <div className="flex flex-col gap-3.5">
              <div className="flex items-center gap-3 text-sm text-gray-400">
                <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center flex-shrink-0">
                  <span className="text-base">📍</span>
                </div>
                <span>456 Đường Cà Phê, Q.1, TP.HCM</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-400">
                <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center flex-shrink-0">
                  <span className="text-base">📞</span>
                </div>
                <span>0909 123 456</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-400">
                <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center flex-shrink-0">
                  <span className="text-base">📧</span>
                </div>
                <span>hello@nhancoffee.com</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/8 pt-6 flex flex-col md:flex-row justify-between items-center gap-3">
          <p className="text-xs text-gray-500">
            © 2026 Nguyễn Thành Nhân Coffee — All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <span className="text-xs text-gray-500">Thiết kế với</span>
            <span className="text-amber-400 animate-pulse">☕</span>
          </div>
        </div>
      </div>
    </footer>
  );
}