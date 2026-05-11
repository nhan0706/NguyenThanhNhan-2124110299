import axiosInstance from "@/lib/axiosInstance";

// ===============================
// 5.1 Lấy danh sách brand
// ===============================
export const getBrands = async (params = {}) => {
    const res = await axiosInstance.get("/brands", { params });
    return res.data;
};

// ===============================
// 5.2 Lấy brand theo ID
// ===============================
export const getBrandById = async (id) => {
    const res = await axiosInstance.get(`/brands/${id}`);
    return res.data;
};

// ===============================
// 5.3 Tạo brand mới
// ===============================
export const createBrand = async (data) => {
    const res = await axiosInstance.post("/brands", data);
    return res.data;
};

// ===============================
// 5.4 Cập nhật brand
// ===============================
export const updateBrand = async (id, data) => {
    const res = await axiosInstance.put(`/brands/${id}`, data);
    return res.data;
};

// ===============================
// 5.5 Xóa brand (soft delete)
// ===============================
export const deleteBrand = async (id) => {
    const res = await axiosInstance.delete(`/brands/${id}`);
    return res.data;
};
