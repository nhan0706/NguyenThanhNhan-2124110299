"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import AdminTable from "@/components/admin/AdminTable";
import Pagination from "@/components/common/Pagination";
import { getBrands, deleteBrand } from "@/services/brandService";

export default function AdminBrandsPage() {
  const router = useRouter();
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");
  const [totalPages, setTotalPages] = useState(1);
  const [params, setParams] = useState({ page: 1, limit: 10 });
  const [reloadTrigger, setReloadTrigger] = useState(0);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const data = await getBrands({ trash: 0, ...params });
        setBrands(data.data || data);
        const apiTotalPages = data.totalPage;
        const totalItems = data.totalItems || data.total || (data.data?.length || data.length);
        const calculatedPages = Math.ceil(totalItems / params.limit);
        setTotalPages(apiTotalPages || calculatedPages);
      } catch (e) {
        setErrors({ message: e?.response?.data?.error || "Lỗi khi tải thương hiệu" });
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [params, reloadTrigger]);

  const handleEdit = (brand) => router.push(`/admin/brands/${brand.brand_id}`);
  const handleDelete = async (brand) => {
    if (!window.confirm(`Xóa "${brand.brand_name}"?`)) return;
    try {
      setErrors({});
      await deleteBrand(brand.brand_id);
      setSuccess("Xóa thành công!");
      setReloadTrigger(prev => prev + 1);
    } catch (error) {
      setErrors({ message: "Xóa thất bại!" });
    }
  };
  const handleCreate = () => router.push("/admin/brands/create");

  const columns = [
    { key: "brand_id", label: "ID" },
    { key: "brand_name", label: "Tên thương hiệu" },
    { key: "alias", label: "Alias" },
  ];

  return (
    <div className="p-6 lg:p-8 space-y-5">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Quản lý thương hiệu</h1>
          <p className="text-xs text-gray-400 mt-0.5">Tổng số: {brands.length} thương hiệu</p>
        </div>
        <button
          onClick={handleCreate}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-gray-900 hover:bg-rose-600 text-white font-semibold rounded-xl transition-all duration-200 text-xs active:scale-95"
        >
          ➕ Tạo thương hiệu
        </button>
      </div>

      {success && (
        <div className="bg-emerald-50 border border-emerald-200 px-4 py-3 rounded-xl flex items-center gap-2">
          <p className="text-emerald-600 font-medium text-sm">✓ {success}</p>
        </div>
      )}

      {errors.message && (
        <div className="bg-rose-50 border border-rose-200 px-4 py-3 rounded-xl flex items-center gap-2">
          <p className="text-rose-600 font-medium text-sm">✕ {errors.message}</p>
        </div>
      )}

      {loading ? (
        <div className="bg-white rounded-2xl border border-gray-100 p-12 text-center">
          <div className="flex justify-center mb-4">
            <div className="animate-spin rounded-full h-8 w-8 border-2 border-gray-200 border-t-gray-900"></div>
          </div>
          <p className="text-rose-600">Đang tải dữ liệu...</p>
        </div>
      ) : (
        <>
          <div className="overflow-hidden">
            <AdminTable columns={columns} data={brands} onEdit={handleEdit} onDelete={handleDelete} />
          </div>

          <div className="flex justify-center">
            <Pagination totalPages={totalPages} params={params} onChangeParams={setParams} />
          </div>
        </>
      )}
    </div>
  );
}
