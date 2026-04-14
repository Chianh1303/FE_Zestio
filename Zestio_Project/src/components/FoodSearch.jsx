import React, { useState } from 'react';
import { searchFood, addDailyLog } from '../api/index';

function FoodSearch({ userId, onLogAdded }) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);

  const handleSearch = async (e) => {
    const value = e.target.value;
    setQuery(value);
    if (value.length > 1) {
      const res = await searchFood(value);
      setResults(res.data);
    } else {
      setResults([]);
    }
  };

  const handleAdd = async (foodId) => {
    await addDailyLog(userId, foodId, 1); // Mặc định thêm 1 suất
    setQuery('');
    setResults([]);
    onLogAdded(); // Gọi hàm này để Dashboard tải lại số liệu mới
  };

  return (
    <div className="mt-10 bg-white p-6 rounded-xl shadow-sm">
      <h3 className="text-lg font-bold mb-4">Hôm nay bạn ăn gì?</h3>
      <input
        type="text"
        className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
        placeholder="Nhập tên món ăn (vd: Phở, Cơm...)"
        value={query}
        onChange={handleSearch}
      />
      
      {results.length > 0 && (
        <ul className="mt-2 border rounded-lg divide-y">
          {results.map(food => (
            <li key={food.id} className="p-3 flex justify-between items-center hover:bg-gray-50">
              <div>
                <span className="font-medium">{food.name}</span>
                <span className="text-gray-400 text-sm ml-2">({food.calories} kcal)</span>
              </div>
              <button 
                onClick={() => handleAdd(food.id)}
                className="bg-green-500 text-white px-4 py-1 rounded-md text-sm hover:bg-green-600"
              >
                + Thêm
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default FoodSearch;