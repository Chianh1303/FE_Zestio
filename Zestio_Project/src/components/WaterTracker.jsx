import React from 'react';

const WaterTracker = ({ amount, onAdd }) => {
  const goal = 2000; // Mục tiêu 2L mỗi ngày
  const percentage = Math.min((amount / goal) * 100, 100);

  return (
    <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 h-full flex flex-col justify-between">
      <div>
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-bold text-gray-700 uppercase text-xs tracking-widest">Nước uống</h3>
          <span className="text-blue-600 font-black">{amount} / {goal} ml</span>
        </div>

        {/* Cốc nước hiệu ứng Progress */}
        <div className="relative w-full bg-blue-50 h-24 rounded-2xl overflow-hidden mb-4 border border-blue-100">
           <div 
             className="absolute bottom-0 left-0 w-full bg-blue-400 transition-all duration-1000 ease-out flex items-center justify-center text-white font-bold text-xs"
             style={{ height: `${percentage}%` }}
           >
             {percentage > 15 && `${percentage.toFixed(0)}%`}
           </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <button 
          onClick={() => onAdd(250)}
          className="py-2 bg-blue-50 text-blue-600 rounded-xl font-bold hover:bg-blue-100 transition-all active:scale-95"
        >
          + 250ml 🥛
        </button>
        <button 
          onClick={() => onAdd(500)}
          className="py-2 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-all active:scale-95 shadow-md shadow-blue-200"
        >
          + 500ml 💧
        </button>
      </div>
    </div>
  );
};

export default WaterTracker;