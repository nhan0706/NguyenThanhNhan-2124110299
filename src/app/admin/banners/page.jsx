"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import AdminTable from "@/components/admin/AdminTable";
import Pagination from "@/components/common/Pagination";

export default function AdminBannersPage() {
  const router = useRouter();
  const [banners, setBanners] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");
  const [totalPages, setTotalPages] = useState(1);
  const [params, setParams] = useState({ page: 1, limit: 10 });

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        // TODO: Replace with actual API call to getBanners
        // const data = await getBanners({ ...params });
        // setBanners(data.data || data || []);
        // setTotalPages(Math.ceil((data.total || 0) / params.limit));

        // Mock setup - remove when API is ready
        const mockAllBanners = Array.from({ length: 28 }, (_, i) => ({
          id: i + 1,
          name: `Banner ${i + 1}`,
          image: `/images/banner-${i + 1}.jpg`,
        }));
        const currentPage = Number(params.page) || 1;
        const start = (currentPage - 1) * params.limit;
        const end = start + params.limit;

        setBanners(mockAllBanners.slice(start, end));
        setTotalPages(Math.ceil(mockAllBanners.length / params.limit));
        setErrors({});
      } catch (e) {
        setErrors({ message: e?.response?.data?.error || "Lỗi khi tải banner" });
        setBanners([]);
        setTotalPages(1);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [params.page, params.limit]);

  const handleCreate = () => router.push("/admin/banners/create");

  const columns = [
    { key: "id", label: "ID" },
    { key: "name", label: "Tên" },
  ];

  return (
    <div className="p-6 lg:p-8 space-y-5">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Quản lý banner</h1>
          <p className="text-xs text-gray-400 mt-0.5">Tổng số: {banners.length} banner</p>
        </div>
        <button onClick={handleCreate} className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-gray-900 hover:bg-rose-600 text-white font-semibold rounded-xl transition-all duration-200 text-xs active:scale-95">➕ Tạo banner</button>
      </div>
      {success && <div className="bg-emerald-50 border border-emerald-200 px-4 py-3 rounded-xl flex items-center gap-2"><p className="text-emerald-600 font-medium text-sm">✓ {success}</p></div>}
      {errors.message && <div className="bg-rose-50 border border-rose-200 px-4 py-3 rounded-xl flex items-center gap-2"><p className="text-rose-600 font-medium text-sm">✕ {errors.message}</p></div>}
      {loading ? (
        <div className="bg-white rounded-2xl border border-gray-100 p-12 text-center">
          <div className="flex justify-center mb-4"><div className="animate-spin rounded-full h-8 w-8 border-2 border-gray-200 border-t-gray-900"></div></div>
          <p className="text-rose-600">Đang tải dữ liệu...</p>
        </div>
      ) : (
        <>
          <div className="overflow-hidden">
            <AdminTable columns={columns} data={banners} />
          </div>
          <div className="flex justify-center">
            <Pagination totalPages={totalPages} params={params} onChangeParams={setParams} />
          </div>
        </>
      )}
    </div>
  );
}
