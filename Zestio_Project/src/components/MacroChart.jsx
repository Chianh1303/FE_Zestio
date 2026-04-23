import React from 'react';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Doughnut } from 'react-chartjs-2';

// Đăng ký các thành phần của Chart.js
ChartJS.register(ArcElement, Tooltip, Legend);

const MacroChart = ({ data }) => {
  if (!data) return <div className="text-center p-10">Đang tải biểu đồ...</div>;

  const chartData = {
    labels: ['Đạm (Protein)', 'Đường (Carbs)', 'Béo (Fat)'],
    datasets: [
      {
        data: [data.totalProtein || 0, data.totalCarbs || 0, data.totalFat || 0],
        backgroundColor: [
          'rgba(59, 130, 246, 0.8)', // Blue
          'rgba(234, 179, 8, 0.8)',  // Yellow
          'rgba(239, 68, 68, 0.8)',  // Red
        ],
        borderColor: [
          'rgba(59, 130, 246, 1)',
          'rgba(234, 179, 8, 1)',
          'rgba(239, 68, 68, 1)',
        ],
        borderWidth: 1,
      },
    ],
  };

  const options = {
    plugins: {
      legend: {
        position: 'bottom',
      },
    },
    cutout: '70%', // Tạo lỗ hổng ở giữa cho đẹp (Donut chart)
    maintainAspectRatio: false,
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-md h-[350px] flex flex-col items-center">
      <h3 className="font-bold text-gray-700 mb-4">Tỷ lệ dinh dưỡng (g)</h3>
      <div className="w-full h-full">
        <Doughnut data={chartData} options={options} />
      </div>
    </div>
  );
};

export default MacroChart;