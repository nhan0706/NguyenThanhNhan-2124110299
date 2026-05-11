"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import AdminTable from "@/components/admin/AdminTable";
import Pagination from "@/components/common/Pagination";
import { getPosts, deletePost } from "@/services/postService";

// Columns cấu hình cho bài viết
const columns = [
  { key: "post_id", label: "ID" },
  { key: "title", label: "Tiêu đề" },
  { key: "topic_id", label: "Chủ đề ID" },
  { key: "status", label: "Trạng thái" },
];

export default function AdminPostsPage() {
  const router = useRouter();
  const [posts, setPosts] = useState([]);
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
  // LOAD DỮ LIỆU BÀI VIẾT
  // ===========================
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const data = await getPosts({ trash: 0, ...params });
        // Cấu trúc trả về có thể khác nhau tùy API
        setPosts(data.data || data);
        const apiTotalPages = data.totalPage || data.last_page;
        const totalItems = data.totalItems || data.total || (data.data?.length || data.length);
        const calculatedPages = Math.ceil(totalItems / params.limit);
        setTotalPages(apiTotalPages || calculatedPages || 1);
      } catch (e) {
        setErrors({ message: e?.response?.data?.error || "Lỗi khi tải bài viết" });
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [params, reloadTrigger]);

  // ===========================
  // HANDLE EDIT
  // ===========================
  const handleEdit = (post) => {
    router.push(`/admin/posts/${post.post_id}`);
  };

  // ===========================
  // HANDLE DELETE
  // ===========================
  const handleDelete = async (post) => {
    const confirmDelete = window.confirm(
      `Bạn có chắc muốn xóa bài viết "${post.title}" không?`
    );
    if (!confirmDelete) return;

    try {
      setErrors({});
      setSuccess("");
      await deletePost(post.post_id);
      setSuccess("Xóa bài viết thành công!");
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
    router.push("/admin/posts/create");
  };

  return (
    <div className="p-6 lg:p-8 space-y-5">
      {/* Header Section */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Quản lý bài viết</h1>
          <p className="text-xs text-gray-400 mt-0.5">Quản lý các tin tức và bài viết của cửa hàng</p>
        </div>
        <button
          onClick={handleCreate}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-gray-900 hover:bg-rose-600 text-white font-semibold rounded-xl transition-all duration-200 text-xs active:scale-95"
        >
          <span>➕</span> Tạo bài viết mới
        </button>
      </div>

      {/* Alert Messages */}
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

      {/* Table Section */}
      {loading ? (
        <div className="bg-white rounded-2xl border border-gray-100 p-12 text-center">
          <div className="flex justify-center mb-4">
            <div className="animate-spin rounded-full h-8 w-8 border-2 border-gray-200 border-t-gray-900"></div>
          </div>
          <p className="text-rose-600 font-medium">Đang tải dữ liệu bài viết...</p>
        </div>
      ) : (
        <>
          <div className="overflow-hidden">
            <AdminTable
              columns={columns}
              data={posts}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          </div>

          {/* Pagination */}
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
