import React, { useEffect, useState } from 'react';
import { getDailySummary } from './api/index'; 
import FoodSearch from './components/FoodSearch';

function App() {
  const [summary, setSummary] = useState(null);
  const userId = 1; 

  // Hàm tải lại dữ liệu - Đưa lên trên để các phần khác có thể sử dụng
  const refreshData = () => {
    getDailySummary(userId)
      .then(res => setSummary(res.data))
      .catch(err => console.error("Lỗi cập nhật:", err));
  };

  useEffect(() => {
    refreshData(); // Gọi hàm này khi lần đầu load trang
  }, []);

  // Kiểm tra loading sau khi đã định nghĩa các hàm logic
  if (!summary) return <div className="p-10 text-center font-bold">Đang tải dữ liệu Zestio...</div>;

  return (
    <div className="p-8 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-extrabold text-green-700 mb-8">Zestio Dashboard</h1>
      
      {/* Khối hiển thị Calo chính */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-2xl shadow-md border-b-4 border-green-500">
          <p className="text-gray-500 uppercase text-xs font-bold tracking-wider">Mục tiêu ngày</p>
          <h2 className="text-2xl font-black">{summary.targetCalories.toFixed(1)} kcal</h2>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-md border-b-4 border-orange-500">
          <p className="text-gray-500 uppercase text-xs font-bold tracking-wider">Đã nạp</p>
          <h2 className="text-2xl font-black text-orange-600">{summary.consumedCalories.toFixed(1)} kcal</h2>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-md border-b-4 border-blue-500">
          <p className="text-gray-500 uppercase text-xs font-bold tracking-wider">Còn lại</p>
          <h2 className="text-2xl font-black text-blue-600">{summary.remainingCalories.toFixed(1)} kcal</h2>
        </div>
      </div>

      {/* Khối hiển thị Macro (P-C-F) */}
      <div className="grid grid-cols-3 gap-4 mb-10">
        <div className="bg-blue-50 p-4 rounded-xl text-center border border-blue-100">
          <span className="block text-blue-700 font-bold text-xl">{summary.totalProtein.toFixed(1)}g</span>
          <span className="text-xs text-blue-600 font-semibold">Đạm (Protein)</span>
        </div>
        <div className="bg-yellow-50 p-4 rounded-xl text-center border border-yellow-100">
          <span className="block text-yellow-700 font-bold text-xl">{summary.totalCarbs.toFixed(1)}g</span>
          <span className="text-xs text-yellow-600 font-semibold">Đường bột (Carbs)</span>
        </div>
        <div className="bg-red-50 p-4 rounded-xl text-center border border-red-100">
          <span className="block text-red-700 font-bold text-xl">{summary.totalFat.toFixed(1)}g</span>
          <span className="text-xs text-red-600 font-semibold">Chất béo (Fat)</span>
        </div>
      </div>

      {/* Phần chức năng Tìm kiếm và Thêm món */}
      <div className="max-w-2xl mx-auto">
        <FoodSearch userId={userId} onLogAdded={refreshData} />
      </div>
    </div>
  );
}

export default App;