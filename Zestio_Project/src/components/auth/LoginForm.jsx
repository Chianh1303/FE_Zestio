import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import api from '../../api';

const LoginForm = ({ onGoToIntro }) => {
  const [formData, setFormData] = useState({ username: '', password: '' });
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    const tid = toast.loading("Đang xác thực...");
    try {
      const { data } = await api.post('/auth/login', formData);
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      toast.success("Chào mừng quay trở lại! 🚀", { id: tid });
      navigate('/dashboard');
    } catch (err) {
      toast.error("Sai tài khoản hoặc mật khẩu rồi!", { id: tid });
    }
  };

  // Hàm xử lý Login bằng Google
  const handleGoogleLogin = () => {
    // Chuyển hướng trình duyệt đến endpoint OAuth2 của Spring Boot Backend
    window.location.href = "http://localhost:8080/oauth2/authorization/google";
  };

  return (
    <div className="max-w-md w-full bg-white rounded-[2.5rem] shadow-2xl p-10">
      <div className="text-center mb-10">
        <h2 className="text-4xl font-black text-green-600 italic mb-2">ZESTIO</h2>
        <p className="text-gray-400 font-bold uppercase text-[10px]">Health & Nutrition Portal</p>
      </div>

      <form onSubmit={handleLogin} className="space-y-6">
        <input
          type="text"
          placeholder="Your username"
          className="w-full p-4 bg-gray-50 rounded-2xl outline-none focus:ring-2 focus:ring-green-500 font-bold"
          onChange={(e) => setFormData({ ...formData, username: e.target.value })}
        />
        <input
          type="password"
          placeholder="••••••••"
          className="w-full p-4 bg-gray-50 rounded-2xl outline-none focus:ring-2 focus:ring-green-500 font-bold"
          onChange={(e) => setFormData({ ...formData, password: e.target.value })}
        />
        <button className="w-full bg-gray-900 hover:bg-green-600 text-white font-black py-5 rounded-2xl shadow-xl transition-all">
          LOGIN
        </button>
      </form>

      {/* --- PHẦN CHIA TÁCH --- */}
      <div className="relative my-8 text-center">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-gray-200"></div>
        </div>
        <span className="relative px-4 bg-white text-gray-400 text-xs font-bold uppercase">Hoặc</span>
      </div>

      {/* --- NÚT ĐĂNG NHẬP GOOGLE --- */}
      <button 
        onClick={handleGoogleLogin}
        className="w-full flex items-center justify-center gap-3 bg-white border-2 border-gray-100 hover:border-gray-200 hover:bg-gray-50 text-gray-700 font-black py-4 rounded-2xl transition-all"
      >
        <img src="https://www.svgrepo.com/show/355037/google.svg" className="w-5 h-5" alt="Google" />
        CONTINUE WITH GOOGLE
      </button>

      <div className="mt-10 text-center">
        <p className="text-gray-500 font-medium mb-2 text-sm">Bạn mới biết đến Zestio?</p>
        <button onClick={onGoToIntro} className="text-green-600 font-black hover:underline">
          Đăng ký ngay ➔
        </button>
      </div>
    </div>
  );
};

export default LoginForm;