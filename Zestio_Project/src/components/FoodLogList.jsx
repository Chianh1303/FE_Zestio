import React from 'react';
import toast from 'react-hot-toast';

const FoodLogList = ({ logs, onDelete }) => {
  
  // Hàm xử lý khi nhấn nút xóa
  const handleDeleteClick = (logId, foodName) => {
    toast((t) => (
      <div className="flex flex-col gap-3 min-w-[250px]">
        <div className="flex items-center gap-3">
          <span className="text-2xl">🗑️</span>
          <div>
            <p className="font-bold text-gray-800">Xóa món ăn?</p>
            <p className="text-xs text-gray-500">Chanh chắc chắn muốn xóa <span className="font-bold text-red-500">{foodName}</span> chứ?</p>
          </div>
        </div>
        
        <div className="flex justify-end gap-2 mt-2">
          <button
            onClick={() => toast.dismiss(t.id)}
            className="px-4 py-2 text-xs font-bold text-gray-400 hover:text-gray-600 transition-colors uppercase tracking-widest"
          >
            Hủy
          </button>
          <button
            onClick={() => {
              toast.dismiss(t.id);
              onDelete(logId); // Gọi hàm xóa từ props
            }}
            className="px-5 py-2 text-xs font-bold bg-red-500 text-white rounded-xl shadow-lg shadow-red-100 hover:bg-red-600 active:scale-95 transition-all uppercase tracking-widest"
          >
            Xác nhận xóa
          </button>
        </div>
      </div>
    ), {
      duration: 6000,
      position: 'top-center',
      style: {
        borderRadius: '1.5rem',
        padding: '16px',
        border: '1px solid #fee2e2'
      }
    });
  };

  return (
    <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
        <span className="p-2 bg-orange-100 rounded-lg text-orange-600">📝</span> 
        Nhật ký ăn uống hôm nay
      </h3>
      
      <div className="space-y-4">
        {logs.length === 0 ? (
          <div className="text-center py-10 bg-gray-50 rounded-3xl border border-dashed border-gray-200">
             <p className="text-gray-400 italic text-sm">Chưa có dữ liệu bữa ăn hôm nay... <br/> Hãy thêm món gì đó ngon lành nhé! 🥗</p>
          </div>
        ) : (
          logs.map((log) => (
            <div 
              key={log.id} 
              className="flex justify-between items-center p-5 bg-white border border-gray-50 rounded-2xl hover:border-green-100 hover:shadow-md hover:shadow-green-50/50 transition-all group"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-green-50 rounded-full flex items-center justify-center text-lg shadow-inner">
                  🍲
                </div>
                <div>
                  <h4 className="font-black text-gray-700 group-hover:text-green-600 transition-colors">{log.food.name}</h4>
                  <p className="text-xs text-gray-400 font-bold uppercase tracking-tighter">Số lượng: {log.quantity} phần</p>
                </div>
              </div>
              
              <div className="flex items-center gap-6">
                <span className="font-black text-green-600 text-lg">+{log.food.calories} <small className="text-[10px] font-bold text-gray-300">kcal</small></span>
                <button 
                  onClick={() => handleDeleteClick(log.id, log.food.name)} 
                  className="w-10 h-10 flex items-center justify-center rounded-xl bg-red-50 text-red-400 opacity-0 group-hover:opacity-100 hover:bg-red-500 hover:text-white transition-all duration-300 shadow-sm"
                  title="Xóa món này"
                >
                  <span className="text-sm">🗑️</span>
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default FoodLogList;