import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
  Cell
} from 'recharts';

const WeeklyChart = ({ data, targetCalories = 2000 }) => {
  // data mẫu nếu backend chưa trả về: [{day: 'Mon', calories: 1800}, ...]
  
  return (
    <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 w-full h-[400px]">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h3 className="text-xl font-black text-gray-800">Xu hướng hàng tuần</h3>
          <p className="text-sm text-gray-400 font-medium">So sánh năng lượng nạp vào với mục tiêu</p>
        </div>
        <div className="flex gap-4 text-xs font-bold">
          <div className="flex items-center gap-1">
            <span className="w-3 h-3 bg-green-500 rounded-full"></span> <span>Đạt mục tiêu</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="w-3 h-3 bg-orange-400 rounded-full"></span> <span>Vượt mức</span>
          </div>
        </div>
      </div>

      <ResponsiveContainer width="100%" height="80%">
        <BarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
          <XAxis 
            dataKey="day" 
            axisLine={false} 
            tickLine={false} 
            tick={{ fill: '#9ca3af', fontSize: 12, fontWeight: '600' }}
            dy={10}
          />
          <YAxis 
            axisLine={false} 
            tickLine={false} 
            tick={{ fill: '#9ca3af', fontSize: 12 }} 
          />
          <Tooltip 
            cursor={{ fill: '#f8fafc' }}
            contentStyle={{ borderRadius: '1rem', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
          />
          
          {/* Đường mục tiêu */}
          <ReferenceLine 
            y={targetCalories} 
            stroke="#10b981" 
            strokeDasharray="5 5" 
            label={{ position: 'right', value: 'Mục tiêu', fill: '#10b981', fontSize: 10, fontWeight: 'bold' }} 
          />

          <Bar dataKey="calories" radius={[10, 10, 10, 10]} barSize={40}>
            {data.map((entry, index) => (
              <Cell 
                key={`cell-${index}`} 
                // Nếu vượt mục tiêu thì hiện màu cam, ngược lại xanh lá
                fill={entry.calories > targetCalories ? '#fb923c' : '#10b981'} 
                fillOpacity={entry.calories > targetCalories ? 0.8 : 0.6}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default WeeklyChart;