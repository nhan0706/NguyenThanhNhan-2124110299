"use client";

import { useState, useEffect } from "react";
import { getProducts } from "@/services/productService";
import { getOrders } from "@/services/orderService";
import { getCategories } from "@/services/categoryService";
import { getBrands } from "@/services/brandService";
import Link from "next/link";

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    products: 0,
    orders: 0,
    categories: 0,
    brands: 0,
  });
  const [recentProducts, setRecentProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        const [productsRes, ordersRes, categoriesRes, brandsRes] = await Promise.all([
          getProducts({ trash: 0 }),
          getOrders({ trash: 0 }).catch(() => ({ data: [] })),
          getCategories({ trash: 0 }).catch(() => ({ data: [] })),
          getBrands({ trash: 0 }).catch(() => ({ data: [] }))
        ]);

        const getCount = (res) => {
          return res?.totalItems || res?.total || (res?.data?.length || res?.length || 0);
        };

        setStats({
          products: getCount(productsRes),
          orders: getCount(ordersRes),
          categories: getCount(categoriesRes),
          brands: getCount(brandsRes),
        });

        const productsList = productsRes?.data || productsRes || [];
        setRecentProducts(Array.isArray(productsList) ? productsList.slice(0, 5) : []);

      } catch (error) {
        console.error("Lỗi khi tải dữ liệu dashboard:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const statCards = [
    {
      title: "Sản phẩm",
      value: stats.products,
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
          <path strokeLinecap="round" strokeLinejoin="round" d="m21 7.5-9-5.25L3 7.5m18 0-9 5.25m9-5.25v9l-9 5.25M3 7.5l9 5.25M3 7.5v9l9 5.25m0-9v9" />
        </svg>
      ),
      color: "from-rose-500 to-pink-600",
      link: "/admin/products",
    },
    {
      title: "Đơn hàng",
      value: stats.orders,
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007ZM8.625 10.5a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm7.5 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
        </svg>
      ),
      color: "from-emerald-500 to-teal-600",
      link: "/admin/orders",
    },
    {
      title: "Danh mục",
      value: stats.categories,
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 12h16.5m-16.5 3.75h16.5M3.75 19.5h16.5M5.625 4.5h12.75a1.875 1.875 0 0 1 0 3.75H5.625a1.875 1.875 0 0 1 0-3.75Z" />
        </svg>
      ),
      color: "from-violet-500 to-purple-600",
      link: "/admin/categories",
    },
    {
      title: "Thương hiệu",
      value: stats.brands,
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9.568 3H5.25A2.25 2.25 0 0 0 3 5.25v4.318c0 .597.237 1.17.659 1.591l9.581 9.581c.699.699 1.78.872 2.607.33a18.095 18.095 0 0 0 5.223-5.223c.542-.827.369-1.908-.33-2.607L11.16 3.66A2.25 2.25 0 0 0 9.568 3Z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 6h.008v.008H6V6Z" />
        </svg>
      ),
      color: "from-amber-500 to-orange-600",
      link: "/admin/brands",
    },
  ];

  return (
    <div className="p-6 lg:p-8 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Tổng quan</h1>
        <p className="text-sm text-gray-400 mt-0.5">Chào mừng trở lại! Đây là tổng quan hệ thống.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {statCards.map((card, idx) => (
          <Link href={card.link} key={idx} className="block group">
            <div className="bg-white rounded-2xl border border-gray-100 p-5 hover:border-gray-200 hover:shadow-sm transition-all duration-300 group-hover:-translate-y-0.5">
              <div className="flex items-center justify-between mb-4">
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${card.color} flex items-center justify-center text-white shadow-sm`}>
                  {card.icon}
                </div>
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 text-gray-300 group-hover:text-gray-400 group-hover:translate-x-0.5 transition-all">
                  <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
                </svg>
              </div>
              <div>
                {loading ? (
                  <div className="h-8 w-16 bg-gray-100 rounded-lg animate-pulse mb-1"></div>
                ) : (
                  <h2 className="text-3xl font-bold text-gray-900 mb-0.5">{card.value}</h2>
                )}
                <p className="text-xs text-gray-400 font-medium">{card.title}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Recent Products */}
      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-50 flex justify-between items-center">
          <div>
            <h2 className="text-sm font-bold text-gray-900">Sản phẩm mới thêm</h2>
            <p className="text-xs text-gray-400 mt-0.5">Danh sách 5 sản phẩm gần đây</p>
          </div>
          <Link href="/admin/products" className="text-xs font-semibold text-gray-400 hover:text-rose-500 transition-colors flex items-center gap-1">
            Xem tất cả
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-3 h-3">
              <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
            </svg>
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-gray-50">
                <th className="px-6 py-3 text-[10px] font-bold text-gray-400 uppercase tracking-[0.1em]">ID</th>
                <th className="px-6 py-3 text-[10px] font-bold text-gray-400 uppercase tracking-[0.1em]">Tên sản phẩm</th>
                <th className="px-6 py-3 text-[10px] font-bold text-gray-400 uppercase tracking-[0.1em]">Giá</th>
                <th className="px-6 py-3 text-[10px] font-bold text-gray-400 uppercase tracking-[0.1em] text-right">Hành động</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {loading ? (
                Array.from({ length: 5 }).map((_, i) => (
                  <tr key={i}>
                    <td colSpan="4" className="px-6 py-4">
                      <div className="h-4 bg-gray-50 rounded animate-pulse w-full"></div>
                    </td>
                  </tr>
                ))
              ) : recentProducts.length > 0 ? (
                recentProducts.map((product) => (
                  <tr key={product.product_id || product.id} className="hover:bg-gray-50/50 transition-colors">
                    <td className="px-6 py-3.5 text-xs text-gray-400 font-medium">#{product.product_id || product.id}</td>
                    <td className="px-6 py-3.5">
                      <span className="text-sm font-medium text-gray-700">{product.product_name || product.name}</span>
                    </td>
                    <td className="px-6 py-3.5">
                      <span className="inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-semibold bg-emerald-50 text-emerald-600">
                        {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(product.price || 0)}
                      </span>
                    </td>
                    <td className="px-6 py-3.5 text-right">
                      <Link
                        href={`/admin/products/${product.product_id || product.id}`}
                        className="text-xs font-medium text-gray-400 hover:text-rose-500 transition-colors"
                      >
                        Chi tiết →
                      </Link>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="4" className="px-6 py-12 text-center">
                    <div className="flex flex-col items-center">
                      <div className="w-12 h-12 rounded-xl bg-gray-50 flex items-center justify-center mb-3">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 text-gray-300">
                          <path strokeLinecap="round" strokeLinejoin="round" d="m21 7.5-9-5.25L3 7.5m18 0-9 5.25m9-5.25v9l-9 5.25M3 7.5l9 5.25M3 7.5v9l9 5.25m0-9v9" />
                        </svg>
                      </div>
                      <p className="text-sm text-gray-400 font-medium">Chưa có sản phẩm nào</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}