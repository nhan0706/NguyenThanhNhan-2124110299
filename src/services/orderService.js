import axiosInstance from "@/lib/axiosInstance";

// Lấy orders
export const getOrders = async (params = {}) => {
    const res = await axiosInstance.get("/orders", { params });
    return res.data;
};

// Lấy theo ID
export const getOrderById = async (id) => {
    const res = await axiosInstance.get(`/orders/${id}`);
    return res.data;
};

// Tạo order
export const createOrder = async (data) => {
    const res = await axiosInstance.post("/orders", data);
    return res.data;
};

// Update order
export const updateOrder = async (id, data) => {
    const res = await axiosInstance.put(`/orders/${id}`, data);
    return res.data;
};

// Update order status
export const updateOrderStatus = async (id, status) => {
    const res = await axiosInstance.patch(`/orders/${id}/status`, { status });
    return res.data;
};

// Delete order
export const deleteOrder = async (id) => {
    try {
        const res = await axiosInstance.delete(`/orders/${id}`);
        return res.data;
    } catch (err) {
        console.error("Delete error:", err.response?.data || err.message);
    }
};
