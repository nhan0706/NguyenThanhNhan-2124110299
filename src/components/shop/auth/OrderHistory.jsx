"use client";

import { useState, useEffect } from "react";
import { getOrders } from "@/services/orderService";
import Link from "next/link";

export default function OrderHistory({ userId }) {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!userId) return;

    const fetchOrders = async () => {
      try {
        setLoading(true);
        // Assuming the API accepts user_id to filter orders
        const data = await getOrders({ user_id: userId, limit: 100 });
        setOrders(data.data || data || []);
      } catch (err) {
        console.error("Lỗi khi tải lịch sử đơn hàng:", err);
        setError("Không thể tải lịch sử đơn hàng. Vui lòng thử lại sau.");
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [userId]);

  const getStatusBadge = (status) => {
    const styles = {
      0: { bg: "bg-gray-100", text: "text-gray-500", label: "Đã hủy" },
      1: { bg: "bg-blue-50", text: "text-blue-600", label: "Chờ xử lý" },
      2: { bg: "bg-amber-50", text: "text-amber-600", label: "Đang giao" },
      3: { bg: "bg-emerald-50", text: "text-emerald-600", label: "Đã giao" },
    };
    const style = styles[Number(status)] || styles[0];
    return (
      <span className={`px-3 py-1 ${style.bg} ${style.text} rounded-lg text-[10px] font-bold uppercase tracking-wider`}>
        {style.label}
      </span>
    );
  };

  if (loading) {
    return (
      <div className="flex justify-center py-12">
        <div className="spinner-premium"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-rose-50 border border-rose-200 rounded-xl p-4 flex items-center gap-2">
        <p className="text-rose-600 text-sm font-medium">{error}</p>
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="text-center py-16">
        <p className="text-gray-700 font-semibold mb-1">Chưa có đơn hàng nào</p>
        <p className="text-gray-400 text-sm mb-5">Bắt đầu mua sắm để có đơn hàng đầu tiên</p>
        <Link href="/products" className="inline-flex items-center gap-2 bg-gray-900 hover:bg-rose-600 text-white font-semibold px-6 py-2.5 rounded-xl transition-all duration-300 text-sm active:scale-95">
          Mua sắm ngay
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {orders.map((order, index) => (
        <div 
          key={order.order_id || order.id} 
          className="bg-white border border-gray-100 rounded-xl p-5 hover:border-rose-200 hover:shadow-sm transition-all duration-300 animate-fade-in-up"
          style={{ animationDelay: `${index * 60}ms` }}
        >
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-4 pb-4 border-b border-gray-50">
            <div>
              <p className="text-xs text-gray-400 font-medium">
                Mã đơn: <span className="text-gray-700 font-bold">#{order.order_code || order.order_id || order.id}</span>
              </p>
              <p className="text-[10px] text-gray-300 mt-0.5">
                {new Date(order.created_at || new Date()).toLocaleDateString('vi-VN')}
              </p>
            </div>
            <div className="flex items-center gap-3">
              {getStatusBadge(order.status)}
              <span className="font-bold text-gray-900 text-base">
                {Number(order.total || 0).toLocaleString("vi-VN")}đ
              </span>
            </div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
            <div>
              <span className="text-gray-400 font-medium">Người nhận:</span>
              <span className="text-gray-700 font-medium ml-1">{order.customer_name}</span>
            </div>
            <div>
              <span className="text-gray-400 font-medium">Điện thoại:</span>
              <span className="text-gray-700 font-medium ml-1">{order.phone}</span>
            </div>
            <div>
              <span className="text-gray-400 font-medium">Địa chỉ:</span>
              <span className="text-gray-700 font-medium ml-1">{order.address}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
