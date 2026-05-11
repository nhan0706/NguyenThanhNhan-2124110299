"use client";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";

export default function ProductCard({ product }) {
  const router = useRouter();
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  
  const isFavorite = isInWishlist(product.product_id || product.id);
  // Xây dựng URL hình ảnh từ tên file hinhsp (1), hinhsp (2)...
  const buildImageUrl = (imageName) => {
    if (!imageName) return "/images/placeholder.png";
    
    // Nếu đã là URL đầy đủ thì dùng trực tiếp
    if (imageName.startsWith("http")) return imageName;
    
    // Encode tên file (xử lý dấu cách và ký tự đặc biệt)
    const encodedName = encodeURIComponent(imageName);
    
    // Xây dựng URL từ NEXT_PUBLIC_IMG_URL
    return `${process.env.NEXT_PUBLIC_IMG_URL}${encodedName}`;
  };

  const imageUrl = buildImageUrl(product.product_image || product.image);
  const hasDiscount = product.sale_price && product.sale_price < product.price;

  const discountPercent = hasDiscount 
    ? Math.round(((product.price - product.sale_price) / product.price) * 100) 
    : 0;

  return (
    <div className="group relative bg-white rounded-2xl overflow-hidden border border-gray-100/80 hover:border-amber-200 transition-all duration-500 hover:shadow-[0_12px_40px_-8px_rgba(111,78,55,0.12)] hover:-translate-y-1">
      {/* Image Container */}
      <div 
        className="relative w-full overflow-hidden bg-gradient-to-br from-stone-50 to-amber-50 cursor-pointer" 
        style={{ paddingTop: '100%' }}
        onClick={() => router.push(`/products/${product.product_id || product.id}`)}
      >
        <img
          className="absolute inset-0 h-full w-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
          src={imageUrl}
          alt={product.product_name || product.name || "Product"}
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = "/images/placeholder.png";
          }}
        />

        {/* Gradient overlay on hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
        
        {/* Discount Badge */}
        {hasDiscount && (
          <div className="absolute top-3 left-3 z-10">
            <span className="badge-sale">
              -{discountPercent}%
            </span>
          </div>
        )}
        
        {/* Wishlist Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleWishlist(product);
          }}
          className={`absolute top-3 right-3 p-2.5 rounded-full z-10 transition-all duration-300 hover:scale-110 active:scale-90 ${
            isFavorite 
              ? "bg-white text-amber-700 shadow-lg shadow-amber-100" 
              : "bg-white/80 backdrop-blur-sm text-gray-400 hover:text-amber-700 shadow-md opacity-0 group-hover:opacity-100"
          }`}
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill={isFavorite ? "currentColor" : "none"} viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
          </svg>
        </button>

        {/* Quick View */}
        <div 
          className="absolute bottom-0 left-0 right-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out"
        >
          <button 
            onClick={(e) => {
              e.stopPropagation();
              router.push(`/products/${product.product_id || product.id}`);
            }}
            className="w-full bg-white/90 backdrop-blur-sm text-stone-800 text-xs font-semibold py-2.5 rounded-xl hover:bg-white transition-colors"
          >
            Thưởng thức ngay →
          </button>
        </div>
      </div>
      
      {/* Content Container */}
      <div className="p-3.5 lg:p-4">
        <h3 
          className="text-xs lg:text-sm font-semibold text-stone-800 line-clamp-2 group-hover:text-amber-800 transition-colors duration-300 mb-2 lg:mb-2.5 leading-snug cursor-pointer"
          onClick={() => router.push(`/products/${product.product_id || product.id}`)}
        >
          {product.product_name || product.name}
        </h3>
        
        {/* Price Section */}
        <div className="flex items-baseline gap-2 mb-3">
          {hasDiscount ? (
            <>
              <p className="text-amber-800 font-bold text-sm lg:text-base">{product.sale_price?.toLocaleString("vi-VN")}đ</p>
              <p className="text-stone-300 line-through text-xs">{product.price?.toLocaleString("vi-VN")}đ</p>
            </>
          ) : (
            <p className="text-amber-800 font-bold text-sm lg:text-base">{product.price?.toLocaleString("vi-VN")}đ</p>
          )}
        </div>
        
        {/* Add to Cart Button */}
        <button 
          onClick={() => addToCart(product)}
          className="w-full bg-stone-900 hover:bg-amber-800 text-white font-semibold py-2 lg:py-2.5 px-3 rounded-xl transition-all duration-300 active:scale-[0.97] text-xs lg:text-sm flex items-center justify-center gap-1.5"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-3.5 h-3.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
          </svg>
          Chọn mua
        </button>
      </div>
    </div>
  );
}