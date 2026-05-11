"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import AdminTable from "@/components/admin/AdminTable";
import Pagination from "@/components/common/Pagination";
import { getProducts, deleteProduct } from "@/services/productService";

// Columns cấu hình
const columns = [
  { key: "product_id", label: "ID" },
  { key: "product_name", label: "Tên sản phẩm" },
  { key: "price", label: "Giá" },
  { key: "status", label: "Trạng thái" },
];
export default function AdminProductsPage() {
  const router = useRouter();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");
  const [totalPages, setTotalPages] = useState(1);
  const [params, setParams] = useState({
    page: 1,
    limit: 10,
  });
  const [reloadTrigger, setReloadTrigger] = useState(0);

  // ===========================
  // LOAD DỮ LIỆU SẢN PHẨM
  // ===========================
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const data = await getProducts({ trash: 0, ...params });
        setProducts(data.data || data);
        const apiTotalPages = data.totalPage;
        const totalItems = data.totalItems || data.total || (data.data?.length || data.length);
        const calculatedPages = Math.ceil(totalItems / params.limit);
        setTotalPages(apiTotalPages || calculatedPages);
      } catch (e) {
        setErrors({ message: e?.response?.data?.error || "Lỗi khi tải sản phẩm" });
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [params, reloadTrigger]);

  // ===========================
  // HANDLE EDIT
  // ===========================
  const handleEdit = (product) => {
    router.push(`/admin/products/${product.product_id}`);
  };

  // ===========================
  // HANDLE DELETE
  // ===========================
  const handleDelete = async (product) => {
    const confirmDelete = window.confirm(
      `Bạn có chắc muốn xóa "${product.product_name}" không?`
    );
    if (!confirmDelete) return;

    try {
      setErrors({});
      setSuccess("");
      await deleteProduct(product.product_id);
      setSuccess("Xóa sản phẩm thành công!");

      setReloadTrigger(prev => prev + 1);
    } catch (error) {
      setErrors({
        message: "Xóa thất bại!",
      });
    }
  };

  // ===========================
  // HANDLE CREATE
  // ===========================
  const handleCreate = () => {
    router.push("/admin/products/create");
  };



  return (
    <div className="p-6 lg:p-8 space-y-5">
      {/* Header Section */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Quản lý sản phẩm</h1>
          <p className="text-xs text-gray-400 mt-0.5">Tổng số: {products.length} sản phẩm</p>
        </div>
        <button
          onClick={handleCreate}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-gray-900 hover:bg-rose-600 text-white font-semibold rounded-xl transition-all duration-200 text-xs active:scale-95"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-3.5 h-3.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
          </svg>
          Tạo sản phẩm mới
        </button>
      </div>

      {/* Alert Messages */}
      {success && (
        <div className="bg-emerald-50 border border-emerald-200 px-4 py-3 rounded-xl flex items-center gap-2 animate-fade-in">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 text-emerald-500">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
          </svg>
          <p className="text-emerald-600 font-medium text-sm">{success}</p>
        </div>
      )}

      {errors.message && (
        <div className="bg-rose-50 border border-rose-200 px-4 py-3 rounded-xl flex items-center gap-2 animate-fade-in">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 text-rose-500">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z" />
          </svg>
          <p className="text-rose-600 font-medium text-sm">{errors.message}</p>
        </div>
      )}

      {/* Table Section */}
      {loading ? (
        <div className="bg-white rounded-2xl border border-gray-100 p-12 text-center">
          <div className="flex justify-center items-center">
            <img src={`${process.env.NEXT_PUBLIC_IMG_URL}loading.gif`} alt="Loading" className="w-12 h-12" />
          </div>
        </div>
      ) : (
        <>
          <AdminTable
            columns={columns}
            data={products}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />

          {/* Pagination */}
          <div className="flex justify-center">
            <Pagination
              totalPages={totalPages}
              params={params}
              onChangeParams={setParams}
            />
          </div>
        </>
      )}
    </div>
  );
}