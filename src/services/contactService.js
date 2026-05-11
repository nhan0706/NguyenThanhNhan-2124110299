import axiosInstance from "@/lib/axiosInstance";

// ===============================
// Lấy danh sách contacts
// ===============================
export const getContacts = async (params = {}) => {
    const res = await axiosInstance.get("/contacts", { params });
    return res.data;
};

// ===============================
// Lấy contact theo ID
// ===============================
export const getContactById = async (id) => {
    const res = await axiosInstance.get(`/contacts/${id}`);
    return res.data;
};

// ===============================
// Tạo contact mới
// ===============================
export const createContact = async (data) => {
    const res = await axiosInstance.post("/contacts", data);
    return res.data;
};

// ===============================
// Cập nhật contact
// ===============================
export const updateContact = async (id, data) => {
    const res = await axiosInstance.put(`/contacts/${id}`, data);
    return res.data;
};

// ===============================
// Xóa contact
// ===============================
export const deleteContact = async (id) => {
    const res = await axiosInstance.delete(`/contacts/${id}`);
    return res.data;
};
