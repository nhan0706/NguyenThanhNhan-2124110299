import axiosInstance from "@/lib/axiosInstance";
export const login = async (data) => {
    let res = await axiosInstance.post('/auth/login', data);
    let { token, user } = res.data;
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(user));
    return res.data;
}
// ===============================
// 3.1 Lấy danh sách sản phẩm
// ===============================
export const getProducts = async (params = {}) => {
    const res = await axiosInstance.get("/products", { params });
    return res.data;
};

// ===============================
// 3.2 Lấy sản phẩm theo ID
// ===============================
export const getProductById = async (id) => {
    const res = await axiosInstance.get(`/products/${id}`);
    return res.data;
};

// ===============================
// 3.3 Tạo sản phẩm mới
// ===============================
export const createProduct = async (data) => {
    const res = await axiosInstance.post("/products", data);
    return res.data;
};

// ===============================
// 3.4 Cập nhật sản phẩm
// ===============================
export const updateProduct = async (id, data) => {
    const res = await axiosInstance.put(`/products/${id}`, data);
    return res.data;
};

// ===============================
// 3.5 Xóa sản phẩm (soft-delete)
// ===============================
export const deleteProduct = async (id) => {
    const res = await axiosInstance.delete(`/products/${id}`);
    return res.data;
};

// ===============================
// 3.6 Lấy sản phẩm mới nhất
// ===============================
export const getNewProducts = async (limit = 10) => {
    const res = await axiosInstance.get("/products/new", {
        params: { limit }
    });
    return res.data;
};

// ===============================
// 3.7 Lấy sản phẩm bán chạy nhất
// ===============================
export const getBestSellerProducts = async (limit = 5) => {
    const res = await axiosInstance.get("/products/bestseller", {
        params: { limit }
    });
    return res.data;
};

// ===============================
// 3.8 Lấy sản phẩm liên quan
// ===============================
export const getRelatedProducts = async (id, limit = 4) => {
    const res = await axiosInstance.get(`/products/related/${id}`, {
        params: { limit }
    });
    return res.data;
};

// ===============================
// 3.9 Lấy sản phẩm xem nhiều nhất (top view)
// ===============================
export const getTopViewProducts = async (limit = 4) => {
    const res = await axiosInstance.get("/products", {
        params: { limit, sort: "view_desc", trash: 0 }
    });
    return res.data;
};