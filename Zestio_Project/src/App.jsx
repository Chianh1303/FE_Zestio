import React, { useEffect, useState, useCallback } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import toast from 'react-hot-toast';

// Import instance 'api' có chứa Interceptor bảo mật
import api, { 
  getDailySummary, 
  getDailyLogs, 
  deleteLog, 
  getSuggestions, 
  addDailyLog,
  getWaterToday,
  addWater,
  getWeeklyStats
} from './api/index'; 

import FoodSearch from './components/FoodSearch';
import MacroChart from './components/MacroChart';
import FoodLogList from './components/FoodLogList';
import FoodSuggestions from './components/FoodSuggestions';
import Onboarding from './components/Onboarding';
import WeeklyChart from './components/WeeklyChart';
import AuthPage from './components/auth/AuthPage'; 

// --- 1. VỆ SĨ BẢO VỆ ĐƯỜNG DẪN ---
const PrivateRoute = ({ children }) => {
  const token = localStorage.getItem('token');
  // Nếu không có token, đá về trang login ngay lập tức
  return token ? children : <Navigate to="/login" />;
};

// --- 2. NỘI DUNG CHÍNH CỦA DASHBOARD ---
function DashboardContent() {
  const [summary, setSummary] = useState({
    targetCalories: 0, consumedCalories: 0, remainingCalories: 0,
    totalProtein: 0, totalCarbs: 0, totalFat: 0
  });
  const [logs, setLogs] = useState([]);
  const [water, setWater] = useState(0); 
  const [weeklyData, setWeeklyData] = useState([]);
  const [suggestions, setSuggestions] = useState([]);
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);
  
  const navigate = useNavigate();

  // Lấy thông tin user từ localStorage sau khi Login
  const userString = localStorage.getItem('user');
  const user = userString ? JSON.parse(userString) : null;
  const userId = user?.id;

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

const refreshData = useCallback(async (isSilent = false) => {
  if (!userId) return;
  try {
    if (!isSilent) setInitialLoading(true);
    
    const [summaryRes, logsRes, waterRes, weeklyRes] = await Promise.all([
      getDailySummary(userId).catch(() => ({ data: null })),
      getDailyLogs(userId).catch(() => ({ data: [] })),
      getWaterToday(userId).catch(() => ({ data: 0 })),
      getWeeklyStats(userId).catch(() => ({ data: [] }))
      // BỎ cái profileRes ở đây đi cho nhẹ nợ Chanh nhé
    ]);

    if (summaryRes.data) {
      // CHỈ CẦN THẾ NÀY THÔI:
      setSummary(summaryRes.data); 
      
      if (summaryRes.data.remainingCalories > 0) {
        const suggRes = await getSuggestions(summaryRes.data.remainingCalories).catch(() => ({ data: [] }));
        setSuggestions(suggRes.data || []);
      }
    }
    
    setLogs(logsRes.data || []);
    setWater(waterRes.data || 0);
    setWeeklyData(weeklyRes.data || []);
  } catch (err) {
    console.error("Lỗi tải dữ liệu:", err);
  } finally {
    setInitialLoading(false);
  }
}, [userId]);

  useEffect(() => {
    if (!userId) return;

    const checkProfile = async () => {
      try {
        // Luôn dùng 'api' để đính kèm Token
        const res = await api.get(`/profiles/${userId}`);
        if (!res.data || res.status === 204) {
          setShowOnboarding(true);
          setInitialLoading(false);
        } else {
          refreshData();
        }
      } catch (err) {
        // Nếu lỗi 401/403 thì Interceptor sẽ tự đá về login, 
        // lỗi khác thì hiện Onboarding
        if (err.response?.status !== 401 && err.response?.status !== 403) {
          setShowOnboarding(true);
        }
        setInitialLoading(false);
      }
    };
    checkProfile();
  }, [refreshData, userId]);

  if (showOnboarding) {
    return <Onboarding userId={userId} onComplete={() => { setShowOnboarding(false); refreshData(); }} />;
  }

  if (initialLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto mb-4"></div>
          <p className="font-bold text-green-600 italic text-lg tracking-widest">ZESTIO</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 md:p-8 bg-gray-50 min-h-screen relative">
      <Toaster position="top-center" />

      <div className="max-w-7xl mx-auto">
        <header className="mb-8 flex justify-between items-center">
          <div>
            <h1 className="text-4xl font-black text-green-600 tracking-tight italic">Zestio</h1>
            <p className="text-gray-500 font-medium italic">Chào mừng trở lại, {user?.username}!</p>
          </div>
          <button 
            onClick={handleLogout}
            className="px-4 py-2 text-sm font-bold text-red-500 hover:bg-red-50 rounded-xl transition-all"
          >
            Đăng xuất
          </button>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 text-center">
          <StatCard title="Mục tiêu" value={summary.targetCalories} color="gray" />
          <StatCard title="Đã nạp" value={summary.consumedCalories} color="orange" />
          <StatCard title="Còn lại" value={summary.remainingCalories} color="blue" />
        </div>

        <div className="mb-10">
          <WeeklyChart data={weeklyData || []} targetCalories={summary.targetCalories} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 xl:col-span-8 space-y-8">
            <section className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
              <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                <span className="p-2 bg-green-100 rounded-lg text-green-600">🍽️</span> 
                Hôm nay bạn ăn gì?
              </h3>
              <FoodSearch userId={userId} onLogAdded={() => refreshData(true)} />
              
              <div className="mt-10 pt-8 border-t border-dashed border-gray-200">
                <FoodSuggestions 
                  suggestions={suggestions} 
                  remaining={summary.remainingCalories} 
                  onAddSuggestion={(fid) => {
                    const tid = toast.loading("Đang thêm món...");
                    addDailyLog(userId, fid, 1)
                      .then(() => {
                        toast.success("Đã thêm thành công! 🥗", { id: tid });
                        refreshData(true);
                      })
                      .catch(() => toast.error("Lỗi khi thêm món!", { id: tid }));
                  }} 
                />
              </div>
            </section>

            <FoodLogList 
              logs={logs} 
              onDelete={(id) => {
                const tid = toast.loading("Đang xóa...");
                deleteLog(id)
                  .then(() => {
                    toast.success("Đã xóa xong! 🗑️", { id: tid });
                    refreshData(true);
                  })
                  .catch(() => toast.error("Lỗi khi xóa món!", { id: tid }));
              }} 
            />
          </div>

          <div className="lg:col-span-5 xl:col-span-4 space-y-8">
            <WaterTracker amount={water} onAdd={(vol) => addWater(userId, vol).then(() => refreshData(true))} />
            <MacroChart data={summary} />
            <MacroBreakdown summary={summary} />
          </div>
        </div>
      </div>
    </div>
  );
}

// --- 3. CẤU TRÚC ROUTER CHÍNH CỦA APP ---
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<AuthPage />} />
        <Route 
          path="/dashboard" 
          element={
            <PrivateRoute>
              <DashboardContent />
            </PrivateRoute>
          } 
        />
        {/* Mặc định đưa về dashboard, nếu chưa login PrivateRoute sẽ tự đá về login */}
        <Route path="*" element={<Navigate to="/dashboard" />} />
      </Routes>
    </BrowserRouter>
  );
}

// --- CÁC COMPONENT PHỤ ---
const StatCard = ({ title, value, color }) => {
  const colors = {
    gray: "border-gray-500 text-gray-600",
    orange: "border-orange-500 text-orange-600",
    blue: "border-blue-500 text-blue-600"
  };
  return (
    <div className={`bg-white p-6 rounded-3xl shadow-sm border-l-4 ${colors[color]}`}>
      <p className="text-gray-400 text-xs font-bold uppercase mb-1">{title}</p>
      <h2 className="text-3xl font-black">
        {value?.toFixed(0) || 0} <span className="text-sm font-normal text-gray-400">kcal</span>
      </h2>
    </div>
  );
};

const WaterTracker = ({ amount, onAdd }) => {
  const goal = 2000;
  const percentage = Math.min((amount / goal) * 100, 100);
  return (
    <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
      <div className="flex justify-between items-center mb-4">
        <h3 className="font-bold text-gray-700 uppercase text-xs tracking-widest">Nước uống</h3>
        <span className="text-blue-600 font-black">{amount}/{goal} ml</span>
      </div>
      <div className="w-full bg-blue-50 h-4 rounded-full overflow-hidden mb-6">
        <div className="bg-blue-400 h-full transition-all duration-1000" style={{ width: `${percentage}%` }}></div>
      </div>
      <div className="flex gap-3">
        <button onClick={() => onAdd(250)} className="flex-1 py-2 bg-blue-50 text-blue-600 rounded-xl font-bold hover:bg-blue-100 transition-all active:scale-95 text-sm">+ 250ml 🥛</button>
        <button onClick={() => onAdd(500)} className="flex-1 py-2 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-all active:scale-95 text-sm shadow-md">+ 500ml 💧</button>
      </div>
    </div>
  );
};

const MacroBreakdown = ({ summary }) => (
  <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
    <h3 className="font-bold text-gray-700 mb-6 uppercase text-xs tracking-widest">Phân tích dinh dưỡng</h3>
    <div className="space-y-4">
      <MacroRow label="Protein (Đạm)" color="blue" value={summary.totalProtein} />
      <MacroRow label="Carbs (Đường)" color="yellow" value={summary.totalCarbs} />
      <MacroRow label="Fat (Béo)" color="red" value={summary.totalFat} />
    </div>
  </div>
);

const MacroRow = ({ label, color, value }) => {
  const colors = {
    blue: "bg-blue-50 text-blue-800",
    yellow: "bg-yellow-50 text-yellow-800",
    red: "bg-red-50 text-red-800"
  };
  return (
    <div className={`flex justify-between items-center p-3 ${colors[color]} rounded-2xl`}>
      <span className="font-bold">{label}</span>
      <span className="font-black">{value?.toFixed(1) || 0}g</span>
    </div>
  );
};

export default App;