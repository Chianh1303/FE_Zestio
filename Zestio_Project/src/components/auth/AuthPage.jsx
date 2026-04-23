import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import api from '../../api';

// Import các mảnh ghép chúng ta đã làm
import IntroSlider from "./IntroSlider";
import SurveySteps from "./SurveySteps";
import RegisterForm from "./RegisterForm";
import LoginForm from "./LoginForm";

const AuthPage = () => {
  // Quản lý các giai đoạn: 'login' -> 'intro' -> 'survey' -> 'register'
  const [stage, setStage] = useState('login'); 
  const [surveyData, setSurveyData] = useState({});
  const navigate = useNavigate();

  // Hàm này nhận data từ bài khảo sát và chuyển sang bước đăng ký
  const handleSurveyComplete = (data) => {
    setSurveyData(data);
    setStage('register');
  };

  // Hàm cuối cùng: Gộp mọi thứ và gửi lên Spring Boot
  const handleFinalSubmit = async (accountData) => {
    const tid = toast.loading("Zestio đang chuẩn bị hành trình cho bạn...");
    try {
      // Gộp Survey + Account
      const finalPayload = { ...surveyData, ...accountData };
      
      // Gọi API mới ở Backend (Register-full)
      await api.post('/auth/register-full', finalPayload);
      
      toast.success("Đăng ký thành công! Đăng nhập để bắt đầu nhé.", { id: tid });
      setStage('login'); // Quay lại màn hình đăng nhập
    } catch (err) {
      const msg = err.response?.data || "Có lỗi rồi, Chanh kiểm tra lại nhé!";
      toast.error(msg, { id: tid });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-green-50 p-4 font-sans">
      {/* 1. MÀN HÌNH ĐĂNG NHẬP */}
      {stage === 'login' && (
        <LoginForm 
          onGoToIntro={() => setStage('intro')} 
        />
      )}

      {/* 2. MÀN HÌNH LỜI NÓI ĐẦU */}
      {stage === 'intro' && (
        <IntroSlider 
          onStartSurvey={() => setStage('survey')} 
          onBack={() => setStage('login')}
        />
      )}

      {/* 3. MÀN HÌNH KHẢO SÁT */}
      {stage === 'survey' && (
        <SurveySteps 
          onComplete={handleSurveyComplete} 
          onBack={() => setStage('intro')}
        />
      )}

      {/* 4. MÀN HÌNH TẠO TÀI KHOẢN */}
      {stage === 'register' && (
        <RegisterForm 
          onSubmit={handleFinalSubmit} 
          onBack={() => setStage('survey')}
        />
      )}
    </div>
  );
};

export default AuthPage;