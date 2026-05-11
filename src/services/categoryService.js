// services/categoryService.js
import axiosInstance from "@/lib/axiosInstance";

// ===============================
// 4.1 Lấy danh sách category
// ===============================
export const getCategories = async (params = {}) => {
    const res = await axiosInstance.get("/categories", { params });
    return res.data;
};

// ===============================
// 4.2 Lấy category theo ID
// ===============================
export const getCategoryById = async (id) => {
    const res = await axiosInstance.get(`/categories/${id}`);
    return res.data;
};

// ===============================
// 4.3 Tạo category mới
// ===============================
export const createCategory = async (data) => {
    const res = await axiosInstance.post("/categories", data);
    return res.data;
};

// ===============================
// 4.4 Cập nhật category
// ===============================
export const updateCategory = async (id, data) => {
    const res = await axiosInstance.put(`/categories/${id}`, data);
    return res.data;
};

// ===============================
// 4.5 Xóa category (soft delete)
// ===============================
export const deleteCategory = async (id) => {
    const res = await axiosInstance.delete(`/categories/${id}`);
    return res.data;
};