import React, { useEffect, useState } from 'react';
import { getSuggestions } from '../api/index';

const FoodSuggestions = ({ remaining, onAddSuggestion }) => {
  const [suggestions, setSuggestions] = useState([]);

  useEffect(() => {
    if (remaining > 50) { // Chỉ gợi ý khi còn lại kha khá calo
      getSuggestions(remaining).then(res => setSuggestions(res.data));
    }
  }, [remaining]);

  if (suggestions.length === 0 || remaining <= 0) return null;

  return (
    <div className="mt-6 p-4 bg-green-50 rounded-2xl border border-green-100">
      <p className="text-sm font-bold text-green-700 mb-3 flex items-center gap-2">
        💡 Bạn còn {remaining.toFixed(0)} kcal, thử món này nhé:
      </p>
      <div className="flex flex-wrap gap-2">
        {suggestions.map(food => (
          <button
            key={food.id}
            onClick={() => onAddSuggestion(food.id)}
            className="px-3 py-1 bg-white border border-green-200 rounded-full text-xs font-medium text-green-600 hover:bg-green-600 hover:text-white transition-all shadow-sm"
          >
            + {food.name} ({food.calories} kcal)
          </button>
        ))}
      </div>
    </div>
  );
};

export default FoodSuggestions;