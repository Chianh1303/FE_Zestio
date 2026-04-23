import React, { useState } from 'react';

const RegisterForm = ({ onSubmit, onBack }) => {
  const [accountData, setAccountData] = useState({
    username: '',
    email: '',
    password: '',
    fullName: ''
  });
  const [isShaking, setIsShaking] = useState(false);

  const triggerShake = () => {
    setIsShaking(true);
    setTimeout(() => setIsShaking(false), 500);
  };

  const handleLocalSubmit = (e) => {
    e.preventDefault();
    
    // Validation nhanh tại Client
    if (accountData.username.length < 3 || accountData.password.length < 6) {
      triggerShake();
      return;
    }
    
    // Gửi dữ liệu về AuthPage để thực hiện gọi API tổng
    onSubmit(accountData);
  };

  return (
    <div className={`max-w-md w-full bg-white rounded-[2.5rem] shadow-2xl p-10 transition-all ${isShaking ? 'animate-shake' : ''}`}>
      <style>{`
        .animate-shake { animation: shake 0.5s cubic-bezier(.36,.07,.19,.97) both; }
        @keyframes shake {
          10%, 90% { transform: translate3d(-1px, 0, 0); }
          20%, 80% { transform: translate3d(2px, 0, 0); }
          30%, 50%, 70% { transform: translate3d(-4px, 0, 0); }
          40%, 60% { transform: translate3d(4px, 0, 0); }
        }
      `}</style>

      <button onClick={onBack} className="mb-6 text-gray-400 hover:text-green-600 font-bold text-sm transition-colors">
        ← Chỉnh sửa khảo sát
      </button>

      <div className="mb-8">
        <h2 className="text-3xl font-black text-gray-800 leading-tight">Chốt đơn thôi!</h2>
        <p className="text-green-600 font-bold text-sm mt-2">🌟 Lộ trình của bạn đã sẵn sàng được kích hoạt.</p>
      </div>

      <form onSubmit={handleLocalSubmit} className="space-y-4">
        <div>
          <label className="block text-[10px] font-black text-gray-400 uppercase mb-1 ml-1">Họ và tên</label>
          <input
            type="text"
            required
            placeholder="Chanh đẹp trai"
            className="w-full p-4 bg-gray-50 rounded-2xl outline-none focus:ring-2 focus:ring-green-500 font-bold"
            onChange={(e) => setAccountData({ ...accountData, fullName: e.target.value })}
          />
        </div>

        <div>
          <label className="block text-[10px] font-black text-gray-400 uppercase mb-1 ml-1">Username</label>
          <input
            type="text"
            required
            className="w-full p-4 bg-gray-50 rounded-2xl outline-none focus:ring-2 focus:ring-green-500 font-bold"
            onChange={(e) => setAccountData({ ...accountData, username: e.target.value })}
          />
        </div>

        <div>
          <label className="block text-[10px] font-black text-gray-400 uppercase mb-1 ml-1">Email</label>
          <input
            type="email"
            required
            className="w-full p-4 bg-gray-50 rounded-2xl outline-none focus:ring-2 focus:ring-green-500 font-bold"
            onChange={(e) => setAccountData({ ...accountData, email: e.target.value })}
          />
        </div>

        <div>
          <label className="block text-[10px] font-black text-gray-400 uppercase mb-1 ml-1">Mật khẩu</label>
          <input
            type="password"
            required
            placeholder="••••••••"
            className="w-full p-4 bg-gray-50 rounded-2xl outline-none focus:ring-2 focus:ring-green-500 font-bold"
            onChange={(e) => setAccountData({ ...accountData, password: e.target.value })}
          />
        </div>

        <button className="w-full bg-gray-900 hover:bg-green-600 text-white font-black py-5 rounded-2xl shadow-xl transition-all active:scale-95 mt-4">
          XÁC NHẬN ĐĂNG KÝ 🏁
        </button>
      </form>
    </div>
  );
};

export default RegisterForm;