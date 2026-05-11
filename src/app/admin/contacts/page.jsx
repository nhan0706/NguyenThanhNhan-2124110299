"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import AdminTable from "@/components/admin/AdminTable";
import Pagination from "@/components/common/Pagination";
import { getContacts, deleteContact } from "@/services/contactService";

export default function AdminContactsPage() {
  const router = useRouter();
  const [contacts, setContacts] = useState([]);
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
  // LOAD DỮ LIỆU LIÊN HỆ
  // ===========================
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const data = await getContacts({ trash: 0, ...params });
        setContacts(data.data || data);
        
        // Lấy totalPage từ API, nếu không có thì tính từ total
        const apiTotalPages = data.totalPage;
        const totalItems = data.totalItems || data.total || (data.data?.length || data.length);
        const calculatedPages = Math.ceil(totalItems / params.limit);
        setTotalPages(apiTotalPages || calculatedPages);
        
      } catch (e) {
        setErrors({ message: e?.response?.data?.error || "Lỗi khi tải yêu cầu" });
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [params, reloadTrigger]);

  // ===========================
  // HANDLE EDIT (Xem chi tiết/Trả lời)
  // ===========================
  const handleEdit = (contact) => {
    router.push(`/admin/contacts/${contact.contact_id || contact.id}`);
  };

  // ===========================
  // HANDLE DELETE
  // ===========================
  const handleDelete = async (contact) => {
    const confirmDelete = window.confirm(
      `Bạn có chắc muốn xóa yêu cầu từ email "${contact.email}" không?`
    );
    if (!confirmDelete) return;

    try {
      setErrors({});
      setSuccess("");
      await deleteContact(contact.contact_id || contact.id);
      setSuccess("Xóa yêu cầu thành công!");
      setReloadTrigger(prev => prev + 1);
    } catch (error) {
      setErrors({
        message: "Xóa thất bại!",
      });
    }
  };

  const columns = [
    { key: "contact_id", label: "ID" },
    { key: "email", label: "Email" },
    { key: "title", label: "Tiêu đề" },
    { key: "content", label: "Nội dung" },
    { key: "status", label: "Trạng thái" }
  ];

  const mappedContacts = contacts.map(c => ({
    ...c,
    contact_id: c.contact_id || c.id,
    status: c.status === 1 ? "Chưa xử lý" : c.status === 2 ? "Đang xử lý" : c.status === 0 ? "Đã xử lý" : c.status
  }));

  return (
    <div className="p-6 lg:p-8 space-y-5">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Quản Lý Đặt Bàn</h1>
          <p className="text-xs text-gray-400 mt-0.5">Tổng số: {contacts.length} yêu cầu</p>
        </div>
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
          <p className="text-rose-600 font-medium">Đang tải danh sách đặt bàn...</p>
        </div>
      ) : (
        <>
          <div className="overflow-hidden">
            <div className="p-1 bg-gradient-to-r from-rose-100 to-pink-50">
               {/* Decorative top bar */}
            </div>
            <AdminTable
              columns={columns}
              data={mappedContacts}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          </div>

          <div className="flex justify-center mt-8">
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
