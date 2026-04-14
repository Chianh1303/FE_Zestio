import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:8080/api',
});

// Lấy tóm tắt dinh dưỡng (Dashboard)
export const getDailySummary = (userId) => api.get(`/logs/summary/${userId}`);

// Tìm kiếm món ăn
export const searchFood = (query) => api.get(`/food/search?name=${query}`);

// Thêm một bản ghi ăn uống mới
export const addDailyLog = (userId, foodId, quantity) => {
    return api.post(`/logs/add`, null, {
        params: { userId, foodId, quantity }
    });
};

export default api; // Đừng quên export default để dùng ở các file khác