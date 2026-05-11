"use client";
import { useCart } from "@/context/CartContext";

export default function ProductDetail({ product }) {
  const { addToCart } = useCart();
  if (!product) return <p>Không tìm thấy sản phẩm</p>;

  // Hàm tạo URL hình ảnh
  const buildImageUrl = (imageName) => {
    if (!imageName) return "/images/placeholder.png";

    if (imageName.startsWith("http")) return imageName;

    // Encode tên file (xử lý dấu cách và ký tự đặc biệt)
    const encodedName = encodeURIComponent(imageName);
    
    // Xây dựng URL từ NEXT_PUBLIC_IMG_URL
    return `${process.env.NEXT_PUBLIC_IMG_URL}${encodedName}`;
  };

  const imageUrl = buildImageUrl(product.image || product.product_image);
  const hasDiscount = product.sale_price && product.sale_price < product.price;
  const discountPercent = hasDiscount
    ? Math.round(((product.price - product.sale_price) / product.price) * 100)
    : 0;

  return (
    <div className="max-w-6xl mx-auto animate-fade-in-up">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-start">

        {/* Hình ảnh sản phẩm */}
        <div className="relative group">
          <div className="absolute -inset-4 bg-gradient-to-br from-amber-100/50 to-stone-100/50 rounded-[32px] blur-xl opacity-60"></div>
          <div className="relative bg-white rounded-2xl overflow-hidden border border-amber-100/50 shadow-lg" style={{ minHeight: "480px" }}>
            <img
              src={imageUrl}
              alt={product.product_name}
              className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700"
              style={{ minHeight: "480px" }}
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = "/images/placeholder.png";
              }}
            />
            {hasDiscount && (
              <div className="absolute top-4 left-4">
                <span className="badge-sale text-sm">-{discountPercent}%</span>
              </div>
            )}
          </div>
        </div>

        {/* Thông tin sản phẩm */}
        <div className="flex flex-col space-y-6 lg:py-4">
          {/* Breadcrumb hint */}
          <div className="flex items-center gap-2 text-xs text-stone-400">
            <a href="/products" className="hover:text-amber-800 transition-colors">Thực đơn</a>
            <span>/</span>
            <span className="text-stone-600">{product.product_name}</span>
          </div>

          <div>
            <h1 className="text-3xl lg:text-4xl font-bold text-stone-900 mb-3 leading-tight" style={{ fontFamily: 'var(--font-heading)' }}>
              {product.product_name}
            </h1>
            {product.sku && (
              <p className="text-xs text-stone-400 font-medium">SKU: {product.sku}</p>
            )}
          </div>

          {/* Price Section */}
          <div className="bg-gradient-to-r from-amber-50/80 to-stone-50/50 rounded-2xl p-5 border border-amber-100/50">
            <div className="flex items-baseline gap-3">
              {hasDiscount ? (
                <>
                  <p className="text-3xl font-bold text-amber-800">
                    {product.sale_price?.toLocaleString("vi-VN")}đ
                  </p>
                  <p className="text-lg text-stone-300 line-through">
                    {product.price?.toLocaleString("vi-VN")}đ
                  </p>
                  <span className="badge-sale text-xs">
                    Tiết kiệm {(product.price - product.sale_price)?.toLocaleString("vi-VN")}đ
                  </span>
                </>
              ) : (
                <p className="text-3xl font-bold text-amber-800">
                  {product.price?.toLocaleString("vi-VN")}đ
                </p>
              )}
            </div>
          </div>

          {/* Summary */}
          {product.summary && (
            <div>
              <h2 className="text-xs font-bold text-stone-400 uppercase tracking-[0.15em] mb-3">Mô tả món ăn/uống</h2>
              <p className="text-stone-600 text-sm leading-relaxed">
                {product.summary}
              </p>
            </div>
          )}

          {/* Add to Cart Button */}
          <button 
            onClick={() => addToCart(product)}
            className="w-full bg-stone-900 hover:bg-amber-800 text-white font-semibold py-4 px-6 rounded-2xl transition-all duration-300 hover:shadow-xl hover:shadow-amber-200/40 active:scale-[0.98] text-base flex items-center justify-center gap-2.5 group"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor" className="w-5 h-5 group-hover:scale-110 transition-transform">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007ZM8.625 10.5a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm7.5 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
            </svg>
            Thêm vào đơn hàng
          </button>

          {/* Features */}
          <div className="grid grid-cols-3 gap-3 pt-2">
            <div className="bg-white rounded-xl p-3.5 border border-gray-100 text-center hover:border-amber-200 transition-colors">
              <div className="text-xl mb-1.5">🛵</div>
              <p className="text-[10px] font-semibold text-gray-500 uppercase tracking-wider">Giao nhanh</p>
              <p className="text-xs font-bold text-gray-700 mt-0.5">15-30 phút</p>
            </div>
            <div className="bg-white rounded-xl p-3.5 border border-gray-100 text-center hover:border-amber-200 transition-colors">
              <div className="text-xl mb-1.5">☕</div>
              <p className="text-[10px] font-semibold text-gray-500 uppercase tracking-wider">Nguyên chất</p>
              <p className="text-xs font-bold text-gray-700 mt-0.5">100%</p>
            </div>
            <div className="bg-white rounded-xl p-3.5 border border-gray-100 text-center hover:border-amber-200 transition-colors">
              <div className="text-xl mb-1.5">✨</div>
              <p className="text-[10px] font-semibold text-gray-500 uppercase tracking-wider">Vệ sinh</p>
              <p className="text-xs font-bold text-gray-700 mt-0.5">ATTP</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}