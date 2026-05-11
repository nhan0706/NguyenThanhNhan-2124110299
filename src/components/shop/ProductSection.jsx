"use client";
import { useState, useEffect } from "react";
import ProductList from "./product/ProductList";
import Loading from "@/components/common/Loading";

export default function ProductSection({
  title,
  params,
  getProducts,
  fetchFunction,
  limit = 4,
}) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        let data;

        // Sử dụng fetchFunction nếu có (getNewProducts, getBestSellerProducts, etc.)
        if (fetchFunction) {
          data = await fetchFunction(limit);
          setProducts((data.data || data || []).slice(0, limit));
        } else if (getProducts) {
          // Sử dụng getProducts với params
          const queryParams = { ...params, limit, page: 1 };
          data = await getProducts(queryParams);
          setProducts((data.data || []).slice(0, limit));
        }
      } catch (err) {
        console.error("Lỗi khi tải sản phẩm:", err);
        setError("Không thể tải sản phẩm");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [params, getProducts, fetchFunction, limit]);

  if (loading) return <Loading />;

  return (
    <section className="py-16 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        {error ? (
          <div className="text-center text-red-600 font-medium">{error}</div>
        ) : products.length > 0 ? (
          <ProductList products={products} title={title} />
        ) : (
          <div className="text-center text-gray-500">Chưa có sản phẩm</div>
        )}
      </div>
    </section>
  );
}
