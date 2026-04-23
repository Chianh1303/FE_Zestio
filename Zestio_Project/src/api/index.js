import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:8080/api',
});

// --- THÊM ĐOẠN NÀY ĐỂ TỰ ĐỘNG GỬI TOKEN ---
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token'); // Lấy token đã lưu khi login
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

// --- THÊM ĐOẠN NÀY ĐỂ XỬ LÝ KHI TOKEN HẾT HẠN ---
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response && (error.response.status === 401 || error.response.status === 403)) {
            // Nếu lỗi bảo mật, xóa sạch dữ liệu cũ và đá về trang login
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            if (window.location.pathname !== '/login') {
                window.location.href = '/login';
            }
        }
        return Promise.reject(error);
    }
);

// --- CÁC HÀM CŨ CỦA CHANH GIỮ NGUYÊN ---
export const getDailySummary = (userId) => api.get(`/logs/summary/${userId}`);
export const searchFood = (query) => api.get(`/food/search?name=${query}`);
export const addDailyLog = (userId, foodId, quantity) => {
    return api.post(`/logs/add`, null, {
        params: { userId, foodId, quantity }
    });
};
export const getDailyLogs = (userId) => api.get(`/logs/list/${userId}`);
export const deleteLog = (logId) => api.delete(`/logs/delete/${logId}`);
export const getSuggestions = (remaining) => api.get(`/food/suggestions/${remaining}`);
export const getWaterToday = (userId) => api.get(`/water/${userId}/today`);
export const addWater = (userId, amount) => api.post(`/water/${userId}/add`, { amount });
export const getWeeklyStats = (userId) => api.get(`/logs/weekly/${userId}`);

// Thêm API cho Auth để dùng bên trang Login/Register
export const login = (credentials) => api.post('/auth/login', credentials);
export const register = (userData) => api.post('/auth/register', userData);

export default api;