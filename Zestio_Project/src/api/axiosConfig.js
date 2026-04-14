import axios from 'axios';

const api = axios.create({
    // Đây là địa chỉ Backend Java của bạn
    baseURL: 'http://localhost:8080/api', 
    headers: {
        'Content-Type': 'application/json',
    }
});

export default api;