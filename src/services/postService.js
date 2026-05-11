import axiosInstance from "@/lib/axiosInstance";

// ===============================
// Lấy danh sách bài viết
// ===============================
export const getPosts = async (params = {}) => {
    const res = await axiosInstance.get("/posts", { params });
    return res.data;
};

// ===============================
// Lấy bài viết theo ID
// ===============================
export const getPostById = async (id) => {
    const res = await axiosInstance.get(`/posts/${id}`);
    return res.data;
};

// ===============================
// Lấy bài viết theo topic
// ===============================
export const getPostsByTopic = async (topicId, params = {}) => {
    const fullParams = { ...params, topic_id: topicId };
    console.log("🔍 getPostsByTopic called with topicId:", topicId, "fullParams:", fullParams);
    const res = await axiosInstance.get(`/posts`, {
        params: fullParams
    });
    return res.data;
};

// ===============================
// Tạo bài viết mới (admin)
// ===============================
export const createPost = async (data) => {
    const res = await axiosInstance.post("/posts", data);
    return res.data;
};

// ===============================
// Cập nhật bài viết (admin)
// ===============================
export const updatePost = async (id, data) => {
    const res = await axiosInstance.put(`/posts/${id}`, data);
    return res.data;
};

// ===============================
// Xóa bài viết (admin - soft delete)
// ===============================
export const deletePost = async (id) => {
    const res = await axiosInstance.delete(`/posts/${id}`);
    return res.data;
};
