import axiosInstance from "@/lib/axiosInstance";

// ===============================
// Lấy danh sách topics
// ===============================
export const getTopics = async (params = {}) => {
    const res = await axiosInstance.get("/topics", { params });
    return res.data;
};

// ===============================
// Lấy topic theo ID
// ===============================
export const getTopicById = async (id) => {
    const res = await axiosInstance.get(`/topics/${id}`);
    return res.data;
};

// ===============================
// Tạo topic mới (admin)
// ===============================
export const createTopic = async (data) => {
    const res = await axiosInstance.post("/topics", data);
    return res.data;
};

// ===============================
// Cập nhật topic (admin)
// ===============================
export const updateTopic = async (id, data) => {
    const res = await axiosInstance.put(`/topics/${id}`, data);
    return res.data;
};

// ===============================
// Xóa topic (admin)
// ===============================
export const deleteTopic = async (id) => {
    const res = await axiosInstance.delete(`/topics/${id}`);
    return res.data;
};
