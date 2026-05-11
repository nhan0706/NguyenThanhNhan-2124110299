"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import AdminTable from "@/components/admin/AdminTable";
import Pagination from "@/components/common/Pagination";
import { getOrders, deleteOrder } from "@/services/orderService";

export default function AdminOrdersPage() {
  const router = useRouter();
  const [orders, setOrders] = useState([]);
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
        const data = await getOrders({ ...params });
        setOrders(data.data || data || []);
        const apiTotalPages = data.totalPage;
        const totalItems = data.totalItems || data.total || (data.data?.length || data.length || 0);
        const calculatedPages = Math.ceil(totalItems / params.limit);
        setTotalPages(apiTotalPages || calculatedPages);
        setErrors({});
      } catch (e) {
        setErrors({ message: e?.response?.data?.error || "Lỗi khi tải đơn hàng" });
        setOrders([]);
        setTotalPages(1);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [params, reloadTrigger]);

  const handleView = (order) => {
    router.push(`/admin/orders/${order.order_id}`);
  };

  const handleDelete = async (order) => {
    const confirmDelete = window.confirm(
      `Bạn có chắc muốn xóa đơn hàng "${order.order_code || order.order_id}" không?`
    );
    if (!confirmDelete) return;

    try {
      setErrors({});
      setSuccess("");
      await deleteOrder(order.order_id);
      setSuccess("Xóa đơn hàng thành công!");
      setReloadTrigger(prev => prev + 1);
    } catch (error) {
      setErrors({ message: "Xóa thất bại!" });
    }
  };

  const columns = [
    { key: "order_id", label: "ID" },
    { key: "customer_name", label: "Tên khách hàng" },
    { key: "phone", label: "Điện thoại" },
    { key: "total", label: "Tổng tiền" },
    { key: "status", label: "Trạng thái" },
  ];

  return (
    <div className="p-6 lg:p-8 space-y-5">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Quản lý đơn hàng</h1>
          <p className="text-xs text-gray-400 mt-0.5">Tổng số: {orders.length} đơn hàng trên trang hiện tại</p>
        </div>
        <button
          onClick={() => router.push("/admin/orders/create")}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-gray-900 hover:bg-rose-600 text-white font-semibold rounded-xl transition-all duration-200 text-xs active:scale-95"
        >
          ➕ Tạo đơn hàng
        </button>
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
            <AdminTable columns={columns} data={orders} onEdit={handleView} onDelete={handleDelete} />
          </div>
          <div className="flex justify-center">
            <Pagination totalPages={totalPages} params={params} onChangeParams={setParams} />
          </div>
        </>
      )}
    </div>
  );
}
