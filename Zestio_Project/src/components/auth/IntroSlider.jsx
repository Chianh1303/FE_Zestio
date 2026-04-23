import React, { useState } from 'react';

const IntroSlider = ({ onStartSurvey, onBack }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      title: "Chào mừng bạn đến với Zestio",
      desc: "Đây không chỉ là một ứng dụng, mà là cuốn nhật ký hành trình giúp bạn chinh phục phiên bản tốt nhất của chính mình.",
      icon: "📖",
      color: "bg-green-100"
    },
    {
      title: "Lắng nghe cơ thể bạn",
      desc: "Bằng cách phân tích các chỉ số cá nhân, Zestio sẽ thiết kế một lộ trình dinh dưỡng 'đo ni đóng giày' cho riêng bạn.",
      icon: "🎯",
      color: "bg-blue-100"
    },
    {
      title: "Xây dựng thói quen bền vững",
      desc: "Không cần ăn kiêng kham khổ. Chúng mình tập trung vào sự cân bằng và niềm vui trong mỗi bữa ăn hàng ngày.",
      icon: "🍎",
      color: "bg-orange-100"
    }
  ];

  const handleNext = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    } else {
      onStartSurvey(); // Hết slide thì dẫn vào bài khảo sát
    }
  };

  return (
    <div className="max-w-md w-full bg-white rounded-[2.5rem] shadow-2xl p-10 overflow-hidden relative animate-in fade-in zoom-in duration-500">
      {/* Nút quay lại login */}
      <button 
        onClick={onBack}
        className="absolute top-6 left-8 text-gray-400 hover:text-green-600 font-bold text-sm transition-colors"
      >
        ← Thoát
      </button>

      {/* Nội dung Slide */}
      <div className="mt-8 text-center min-h-[350px] flex flex-col items-center justify-center">
        <div className={`w-24 h-24 ${slides[currentSlide].color} rounded-full flex items-center justify-center text-5xl mb-8 animate-bounce`}>
          {slides[currentSlide].icon}
        </div>
        
        <h2 className="text-2xl font-black text-gray-800 mb-4 leading-tight transition-all duration-500">
          {slides[currentSlide].title}
        </h2>
        
        <p className="text-gray-500 font-medium leading-relaxed italic">
          "{slides[currentSlide].desc}"
        </p>
      </div>

      {/* Chỉ báo trang (Dots) */}
      <div className="flex justify-center gap-2 mb-10">
        {slides.map((_, index) => (
          <div 
            key={index}
            className={`h-2 rounded-full transition-all duration-300 ${index === currentSlide ? 'w-8 bg-green-500' : 'w-2 bg-gray-200'}`}
          />
        ))}
      </div>

      {/* Nút điều hướng */}
      <button 
        onClick={handleNext}
        className="w-full bg-gray-900 hover:bg-green-600 text-white font-black py-5 rounded-2xl shadow-xl transition-all active:scale-95"
      >
        {currentSlide === slides.length - 1 ? "BẮT ĐẦU KHẢO SÁT 🚀" : "TIẾP THEO"}
      </button>
    </div>
  );
};

export default IntroSlider;