"use client";
import { useState, useEffect } from "react";
import { getProducts } from "@/services/productService";
import { getCategories } from "@/services/categoryService";
import { normalizeVietnamText } from "@/utils/normalizeSearch";
import ProductList from "@/components/shop/product/ProductList";
import CategoryMenu from "@/components/shop/CategoryMenu";
import Search from "@/components/shop/Search";
import ResetFilter from "@/components/shop/ResetFilter";
import PriceFilter from "@/components/shop/PriceFilter";
import Loading from "@/components/common/Loading";
import Pagination from "@/components/common/Pagination";

export default function ProductsPage() {
  // ===========================
  // STATE MANAGEMENT
  // ===========================
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [totalPages, setTotalPages] = useState(1);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [searchKey, setSearchKey] = useState("");
  const [priceFilter, setPriceFilter] = useState({ min: null, max: null });
  const [params, setParams] = useState({ page: 1, limit: 12 });

  // ===========================
  // LOAD CATEGORIES
  // ===========================
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const data = await getCategories();
        const filteredCategories = (data.data || data || []).filter(c => Number(c.trash) !== 1);
        setCategories(filteredCategories);
      } catch (err) {
        console.error("Lỗi khi tải categories:", err);
        setCategories([]);
      }
    };

    fetchCategories();
  }, []);

  // ===========================
  // LOAD PRODUCTS
  // ===========================
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const queryParams = { ...params };


        if (selectedCategory) {
          queryParams.category = selectedCategory;
        }

        if (searchKey?.trim() || (priceFilter.min !== null || priceFilter.max !== null)) {
          queryParams.limit = 1000;
          queryParams.page = 1;
        }

        const data = await getProducts(queryParams);
        let products = (data.data || []).filter(p => Number(p.trash) !== 1);

        if (searchKey?.trim() || (priceFilter.min !== null || priceFilter.max !== null)) {

          if (searchKey?.trim()) {
            const searchNormalized = normalizeVietnamText(searchKey).trim();
            products = products.filter((product) => {
              const productName = normalizeVietnamText(product.product_name || product.name || "");
              return productName.includes(searchNormalized);
            });
          }

          if (priceFilter.min !== null || priceFilter.max !== null) {
            products = products.filter((product) => {
              const price = product.sale_price || product.price || 0;
              const minOk = priceFilter.min === null || price >= priceFilter.min;
              const maxOk = priceFilter.max === null || price <= priceFilter.max;
              return minOk && maxOk;
            });
          }

          const startIdx = (params.page - 1) * params.limit;
          const paginatedProducts = products.slice(startIdx, startIdx + params.limit);
          const totalPages = Math.ceil(products.length / params.limit);

          setProducts(paginatedProducts);
          setTotalPages(totalPages);
        } else {
          setProducts(products);
          const total = data.totalItems || data.total || products.length;
          const apiTotalPages = data.totalPage;
          const calculatedPages = Math.ceil(total / params.limit);
          setTotalPages(apiTotalPages || calculatedPages);
        }

        setError(null);
      } catch (err) {
        console.error("Lỗi fetch products:", err);
        setError("Không thể tải thực đơn. Vui lòng thử lại.");
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [params, selectedCategory, searchKey, priceFilter]);

  // ===========================
  // HANDLE SELECT CATEGORY
  // ===========================
  const handleSelectCategory = (categoryName) => {
    setSelectedCategory(categoryName);
    setParams((prev) => ({ ...prev, page: 1 })); // Reset to page 1
  };

  // ===========================
  // HANDLE SEARCH
  // ===========================
  const handleSearch = (searchValue) => {
    setSearchKey(searchValue);
    setParams((prev) => ({ ...prev, page: 1 })); // Reset to page 1
  };

  // ===========================
  // HANDLE RESET FILTER
  // ===========================
  const handleResetFilter = () => {
    setSelectedCategory(null);
    setSearchKey("");
    setPriceFilter({ min: null, max: null });
    setParams({ page: 1, limit: 12 });
  };

  const hasActiveFilters = selectedCategory || searchKey || priceFilter.min !== null || priceFilter.max !== null;

  return (
    <div className="min-h-screen bg-[var(--color-bg-warm)] bg-pattern">
      <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-8 lg:py-14">

        {/* Header */}
        <div className="mb-8 lg:mb-12 animate-fade-in-up">
          <h1 className="text-3xl lg:text-4xl font-bold text-stone-900 mb-2" style={{ fontFamily: 'var(--font-heading)' }}>
            Thực đơn của quán
          </h1>
          <p className="text-sm text-stone-400">
            Khám phá hương vị cà phê và bánh ngọt đặc trưng của Nhân Coffee
          </p>
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-amber-50 border border-amber-200 p-4 rounded-2xl mb-6 animate-fade-in flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0">
              <svg className="w-4 h-4 text-amber-500" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
              </svg>
            </div>
            <p className="text-amber-600 font-medium text-sm">{error}</p>
          </div>
        )}

        {/* Main Content - Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 lg:gap-8">

          {/* Left Column - Filter Panel */}
          <div className="lg:col-span-1 animate-slide-in-left">
            <div className="bg-white rounded-2xl shadow-sm border border-stone-100/80 p-5 lg:p-6 lg:sticky lg:top-28">
              {/* Search Section */}
              <Search onSearch={handleSearch} />

              {/* Category Section */}
              <CategoryMenu
                categories={categories}
                onSelectCategory={handleSelectCategory}
                selectedCategory={selectedCategory}
              />

              {/* Price Filter Section */}
              <PriceFilter
                onApply={(filters) => {
                  setPriceFilter(filters);
                  setParams((prev) => ({ ...prev, page: 1 }));
                }}
              />

              {/* Reset Filter Button */}
              {hasActiveFilters && (
                <ResetFilter onReset={handleResetFilter} />
              )}
            </div>
          </div>

          {/* Right Column - Products Section */}
          <div className="lg:col-span-4">
            {/* Loading State */}
            {loading ? (
              <Loading />
            ) : products.length > 0 ? (
              <>
                {/* Products Count */}
                <div className="mb-5 flex items-center justify-between">
                  <p className="text-sm text-stone-400">
                    Tìm thấy <span className="text-stone-700 font-semibold">{products.length}</span> món
                  </p>
                  {hasActiveFilters && (
                    <div className="flex items-center gap-2">
                      {selectedCategory && (
                        <span className="badge-primary text-[10px]">{selectedCategory}</span>
                      )}
                      {searchKey && (
                        <span className="badge-primary text-[10px]">"{searchKey}"</span>
                      )}
                    </div>
                  )}
                </div>

                {/* Products Grid */}
                <div className="mb-8">
                  <ProductList products={products} />
                </div>

                {/* Pagination */}
                <div className="flex justify-center">
                  <Pagination
                    totalPages={totalPages}
                    params={params}
                    onChangeParams={setParams}
                  />
                </div>
              </>
            ) : (
              /* Empty State */
              <div className="flex flex-col items-center justify-center py-20 bg-white rounded-2xl border border-stone-100 animate-fade-in-up">
                <div className="w-20 h-20 rounded-2xl bg-amber-50 flex items-center justify-center mb-5">
                  <svg className="w-10 h-10 text-amber-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                  </svg>
                </div>
                <p className="text-stone-700 text-lg font-semibold mb-1">Không tìm thấy món ăn/uống</p>
                <p className="text-stone-400 text-sm">Hãy thử thay đổi điều kiện tìm kiếm</p>
                {hasActiveFilters && (
                  <button
                    onClick={handleResetFilter}
                    className="mt-5 text-sm text-amber-700 hover:text-amber-800 font-medium transition-colors"
                  >
                    ↻ Đặt lại bộ lọc
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}