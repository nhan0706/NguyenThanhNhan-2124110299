"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  getProducts,
  getNewProducts,
  getBestSellerProducts,
  getTopViewProducts,
} from "@/services/productService";
import ProductList from "@/components/shop/product/ProductList";
import Loading from "@/components/common/Loading";

export default function HomePage() {
  const [newProducts, setNewProducts] = useState([]);
  const [bestSellerProducts, setBestSellerProducts] = useState([]);
  const [topViewProducts, setTopViewProducts] = useState([]);
  const [hotProducts, setHotProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAllProducts = async () => {
      try {
        setLoading(true);

        const newRes = await getNewProducts(4);
        const newData = (Array.isArray(newRes) ? newRes : []).filter(p => Number(p.trash) !== 1);
        setNewProducts(newData.slice(0, 4));

        const bestRes = await getBestSellerProducts(4);
        const bestData = (bestRes?.data ? bestRes.data : (Array.isArray(bestRes) ? bestRes : [])).filter(p => Number(p.trash) !== 1);
        setBestSellerProducts(bestData.slice(0, 4));

        const viewRes = await getTopViewProducts(4);
        const viewData = (viewRes?.data ? viewRes.data : (Array.isArray(viewRes) ? viewRes : [])).filter(p => Number(p.trash) !== 1);
        setTopViewProducts(viewData.slice(0, 4));

        const hotRes = await getProducts({ tag: "hot", trash: 0, limit: 4 });
        const hotData = (hotRes?.data ? hotRes.data : (Array.isArray(hotRes) ? hotRes : [])).filter(p => Number(p.trash) !== 1);
        setHotProducts(hotData.slice(0, 4));
      } catch (err) {
        console.error("Lỗi khi tải sản phẩm:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchAllProducts();
  }, []);

  if (loading) return <Loading />;

  return (
    <div className="bg-[var(--color-bg-warm)]">
      {/* ====== HERO SECTION ====== */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#2C1B10] via-[#3D2B1F] to-[#5C4033] text-white">
        {/* Decorative elements */}
        <div className="absolute top-10 left-10 w-72 h-72 bg-amber-900/20 rounded-full blur-3xl animate-blob"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-stone-800/20 rounded-full blur-3xl animate-blob animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-amber-700/5 rounded-full blur-3xl"></div>
        
        {/* Dot pattern */}
        <div className="absolute inset-0 opacity-20" style={{
          backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.08) 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}></div>

        <div className="relative max-w-[1400px] mx-auto px-4 lg:px-8 py-20 lg:py-32">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-1.5 mb-6 border border-white/10 animate-fade-in-up">
              <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse"></span>
              <span className="text-xs text-white/80 font-medium">Cà phê rang xay nguyên chất</span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-5 leading-tight animate-fade-in-up animation-delay-100" style={{ fontFamily: 'var(--font-heading)' }}>
              Đánh thức
              <br />
              <span className="bg-gradient-to-r from-amber-400 via-amber-200 to-stone-300 bg-clip-text text-transparent">
                mọi giác quan
              </span>
            </h1>
            
            <p className="text-base lg:text-lg text-white/60 leading-relaxed mb-8 max-w-lg animate-fade-in-up animation-delay-200">
              Mỗi tách cà phê là một hành trình hương vị. Khám phá những hạt cà phê hảo hạng được rang xay tâm huyết.
            </p>
            
            <div className="flex flex-wrap gap-3 animate-fade-in-up animation-delay-300">
              <Link 
                href="/products" 
                className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-700 to-amber-900 hover:from-amber-800 hover:to-stone-950 text-white font-semibold py-3.5 px-7 rounded-2xl transition-all duration-300 hover:shadow-lg hover:shadow-amber-900/25 active:scale-95"
              >
                Thưởng thức ngay
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                </svg>
              </Link>
              <Link 
                href="/contact" 
                className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 text-white font-semibold py-3.5 px-7 rounded-2xl transition-all duration-300 hover:bg-white/20"
              >
                Đặt bàn
              </Link>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 mt-16 max-w-md animate-fade-in-up animation-delay-400">
            <div className="text-center">
              <p className="text-2xl lg:text-3xl font-bold text-white">50+</p>
              <p className="text-[10px] text-white/40 uppercase tracking-wider mt-1">Loại cà phê</p>
            </div>
            <div className="text-center border-x border-white/10">
              <p className="text-2xl lg:text-3xl font-bold text-white">10K+</p>
              <p className="text-[10px] text-white/40 uppercase tracking-wider mt-1">Ly cà phê/Tháng</p>
            </div>
            <div className="text-center">
              <p className="text-2xl lg:text-3xl font-bold text-white">4.9</p>
              <p className="text-[10px] text-white/40 uppercase tracking-wider mt-1">Đánh giá ⭐</p>
            </div>
          </div>
        </div>
      </section>

      {/* ====== FEATURES BAR ====== */}
      <section className="bg-white border-b border-gray-100">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { icon: "☕", title: "Cà phê sạch", desc: "100% nguyên chất" },
              { icon: "🥐", title: "Bánh tươi", desc: "Nướng trong ngày" },
              { icon: "🛵", title: "Giao hàng nhanh", desc: "Chỉ từ 15-30 phút" },
              { icon: "✨", title: "Không gian đẹp", desc: "Yên tĩnh & Sáng tạo" },
            ].map((feature, index) => (
              <div key={index} className="flex items-center gap-3 px-3 py-2">
                <span className="text-2xl">{feature.icon}</span>
                <div>
                  <p className="text-sm font-semibold text-gray-800">{feature.title}</p>
                  <p className="text-xs text-gray-400">{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ====== PRODUCT SECTIONS ====== */}
      {newProducts.length > 0 && (
        <section className="py-16 lg:py-20 px-4 bg-[var(--color-bg-warm)] bg-pattern">
          <div className="max-w-[1400px] mx-auto">
            <ProductList products={newProducts} title="☕ Món mới tại quán" />
            <div className="text-center mt-10">
              <Link href="/products" className="btn-outline inline-flex items-center gap-2 text-sm">
                Xem toàn bộ thực đơn
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                </svg>
              </Link>
            </div>
          </div>
        </section>
      )}

      {bestSellerProducts.length > 0 && (
        <section className="py-16 lg:py-20 px-4 bg-white">
          <div className="max-w-[1400px] mx-auto">
            <ProductList products={bestSellerProducts} title="🏆 Best Seller" />
          </div>
        </section>
      )}

      {topViewProducts.length > 0 && (
        <section className="py-16 lg:py-20 px-4 bg-[var(--color-bg-warm)] bg-pattern">
          <div className="max-w-[1400px] mx-auto">
            <ProductList products={topViewProducts} title="👀 Được yêu thích nhất" />
          </div>
        </section>
      )}

      {hotProducts.length > 0 && (
        <section className="py-16 lg:py-20 px-4 bg-white">
          <div className="max-w-[1400px] mx-auto">
            <ProductList products={hotProducts} title="🔥 Ưu đãi cực Hot" />
          </div>
        </section>
      )}

      {/* ====== CTA SECTION ====== */}
      <section className="relative overflow-hidden bg-gradient-to-br from-amber-800 via-stone-800 to-stone-900 py-20 px-4">
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}></div>
        <div className="max-w-2xl mx-auto text-center relative z-10">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4" style={{ fontFamily: 'var(--font-heading)' }}>
            Muốn đặt hàng số lượng lớn?
          </h2>
          <p className="text-white/80 mb-8 text-base">
            Đặt bàn ngay với Nhân Coffee để được hỗ trợ giá tốt nhất cho sự kiện hoặc văn phòng của bạn
          </p>
          <Link 
            href="/contact"
            className="inline-flex items-center gap-2 bg-white text-stone-900 font-bold py-3.5 px-8 rounded-2xl hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5 active:scale-95"
          >
            Đặt bàn ngay
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
            </svg>
          </Link>
        </div>
      </section>
    </div>
  );
}